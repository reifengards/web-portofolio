(() => {
  const config = window.PORTFOLIO_SUPABASE_CONFIG;
  const sdk = window.supabase;
  const bucketName = "portfolio-images";
  const configured =
    config &&
    typeof config.url === "string" &&
    /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url) &&
    typeof config.publishableKey === "string" &&
    config.publishableKey.startsWith("sb_publishable_") &&
    sdk &&
    typeof sdk.createClient === "function";
  const client = configured
    ? sdk.createClient(config.url, config.publishableKey)
    : null;

  function requireClient() {
    if (!client) {
      throw new Error(
        "Konfigurasi Supabase belum lengkap. Isi Project URL dan Publishable key di assets/js/supabase-config.js.",
      );
    }
    return client;
  }

  async function getImagePaths(data) {
    const images = [
      data.profileImage,
      ...(Array.isArray(data.projects) ? data.projects.map((project) => project.image) : []),
      ...(Array.isArray(data.certificates) ? data.certificates.map((cert) => cert.file) : []),
    ];
    const prefix = `${config.url}/storage/v1/object/public/${bucketName}/`;
    return images
      .filter((image) => typeof image === "string" && image.startsWith(prefix))
      .map((image) => decodeURIComponent(image.slice(prefix.length)));
  }

  async function uploadImage(dataUrl, folder) {
    const activeClient = requireClient();
    const blob = await fetch(dataUrl).then((response) => response.blob());
    const isPdf = blob.type === "application/pdf" || dataUrl.startsWith("data:application/pdf");
    const ext = isPdf ? "pdf" : "webp";
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await activeClient.storage
      .from(bucketName)
      .upload(path, blob, {
        cacheControl: "3600",
        contentType: isPdf ? "application/pdf" : blob.type || "image/webp",
        upsert: false,
      });
    if (error) throw error;
    const { data } = activeClient.storage.from(bucketName).getPublicUrl(path);
    return { path, url: data.publicUrl };
  }

  async function saveContent(value, previousValue) {
    const activeClient = requireClient();
    const content = window.PortfolioStore.normalize(value);
    const uploadedPaths = [];
    let savedContent;
    try {
      if (content.profileImage.startsWith("data:image/")) {
        const uploaded = await uploadImage(content.profileImage, "profile");
        content.profileImage = uploaded.url;
        uploadedPaths.push(uploaded.path);
      }

      for (const project of content.projects) {
        if (project.image.startsWith("data:image/")) {
          const uploaded = await uploadImage(project.image, "projects");
          project.image = uploaded.url;
          uploadedPaths.push(uploaded.path);
        }
      }

      for (const cert of content.certificates) {
        if (cert.file.startsWith("data:image/") || cert.file.startsWith("data:application/pdf")) {
          const uploaded = await uploadImage(cert.file, "certificates");
          cert.file = uploaded.url;
          uploadedPaths.push(uploaded.path);
        }
      }

      const { data, error } = await activeClient
        .from("portfolio_content")
        .upsert(
          {
            id: "main",
            content,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" },
        )
        .select("content")
        .single();
      if (error) throw error;

      savedContent = window.PortfolioStore.normalize(data.content);
    } catch (error) {
      if (uploadedPaths.length > 0) {
        try {
          const { error: cleanupError } = await activeClient.storage
            .from(bucketName)
            .remove(uploadedPaths);
          if (cleanupError) {
            console.error("Gambar unggahan yang gagal disimpan tidak dapat dibersihkan:", cleanupError);
          }
        } catch (cleanupError) {
          console.error("Gambar unggahan yang gagal disimpan tidak dapat dibersihkan:", cleanupError);
        }
      }
      throw error;
    }

    let cleanupWarning = "";
    try {
      const [oldPaths, savedPaths] = await Promise.all([
        getImagePaths(previousValue || {}),
        getImagePaths(savedContent),
      ]);
      const savedPathSet = new Set(savedPaths);
      const removedPaths = oldPaths.filter((path) => !savedPathSet.has(path));
      if (removedPaths.length > 0) {
        const { error: cleanupError } = await activeClient.storage
          .from(bucketName)
          .remove(removedPaths);
        if (cleanupError) {
          console.error("Gambar lama tidak dapat dibersihkan:", cleanupError);
          cleanupWarning = " Konten tersimpan, tetapi sebagian gambar lama gagal dihapus.";
        }
      }
    } catch (error) {
      console.error("Gambar lama tidak dapat dibersihkan:", error);
      cleanupWarning = " Konten tersimpan, tetapi sebagian gambar lama gagal dihapus.";
    }

    return { content: savedContent, cleanupWarning };
  }

  window.PortfolioBackend = {
    configured: Boolean(client),
    auth: {
      getSession: async () => {
        const { data, error } = await requireClient().auth.getSession();
        if (error) throw error;
        return data.session;
      },
      signIn: async (email, password) => {
        const { data, error } = await requireClient().auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        return data.user;
      },
      signOut: async () => {
        const { error } = await requireClient().auth.signOut();
        if (error) throw error;
      },
    },
    loadContent: async () => {
      const { data, error } = await requireClient()
        .from("portfolio_content")
        .select("content")
        .eq("id", "main")
        .maybeSingle();
      if (error) throw error;
      return data ? data.content : null;
    },
    isAdmin: async (userId) => {
      const { data, error } = await requireClient()
        .from("portfolio_admins")
        .select("user_id")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return Boolean(data);
    },
    saveContent,
  };
})();
