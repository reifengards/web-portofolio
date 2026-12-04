(() => {
  const storageKey = "reifan-portfolio-content-v1";
  const defaults = {
    name: "Reifan Ardissa Rachmanto",
    role: "Frontend Developer",
    email: "reifanrachmanto7@gmail.com",
    bioFirst:
      "Saya seorang Frontend Developer yang senang membangun pengalaman web. Sebelum menekuni dunia digital, saya pernah berkompetisi sebagai pro player Call of Duty: Mobile.",
    bioSecond:
      "Pengalaman itu mengajarkan saya tentang fokus, konsistensi, dan kerja sama — hal yang saya bawa dalam setiap tantangan baru.",
    profileImage: "",
    profileImageAlt: "",
    experiences: [
      {
        title: "Frontend Developer",
        description: "Membangun antarmuka web yang responsif dan nyaman digunakan.",
      },
      {
        title: "Mantan Pro Player",
        description: "Call of Duty: Mobile — pengalaman di dunia kompetitif esports.",
      },
    ],
    projects: [
      {
        title: "GTA 6 Lite",
        category: "Proyek pilihan",
        description: "Detail proyek ini bisa segera ditambahkan.",
        image: "",
        imageAlt: "",
        url: "",
      },
    ],
  };

  function copyDefaults() {
    return JSON.parse(JSON.stringify(defaults));
  }

  function normalize(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("Format data portofolio tidak valid.");
    }

    const data = { ...copyDefaults(), ...value };
    const textFields = ["name", "role", "email", "bioFirst", "bioSecond"];
    for (const field of textFields) {
      if (typeof data[field] !== "string" || data[field].length > 5000) {
        throw new Error(`Data "${field}" tidak valid.`);
      }
    }

    if (!Array.isArray(data.experiences) || data.experiences.length > 12) {
      throw new Error("Data pengalaman tidak valid (maksimal 12).");
    }
    if (!Array.isArray(data.projects) || data.projects.length > 6) {
      throw new Error("Data proyek tidak valid (maksimal 6).");
    }
    if (typeof data.profileImage !== "string" || data.profileImage.length > 600000) {
      throw new Error("Data foto profil tidak valid.");
    }
    if (data.profileImage && !/^data:image\/(?:jpeg|png|webp);base64,/i.test(data.profileImage)) {
      throw new Error("Format foto profil tidak didukung.");
    }
    if (typeof data.profileImageAlt !== "string" || data.profileImageAlt.length > 160) {
      throw new Error("Teks alternatif foto profil tidak valid.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error("Alamat email tidak valid.");
    }

    data.experiences = data.experiences.map((item) => {
      if (
        !item ||
        typeof item.title !== "string" ||
        typeof item.description !== "string" ||
        item.title.length > 120 ||
        item.description.length > 500
      ) {
        throw new Error("Salah satu data pengalaman tidak valid.");
      }
      return { title: item.title, description: item.description };
    });

    data.projects = data.projects.map((item) => {
      if (
        !item ||
        typeof item.title !== "string" ||
        typeof item.category !== "string" ||
        typeof item.description !== "string" ||
        typeof (item.imageAlt || "") !== "string" ||
        typeof item.url !== "string" ||
        typeof item.image !== "string" ||
        item.title.length > 120 ||
        item.category.length > 80 ||
        item.description.length > 500 ||
        (item.imageAlt || "").length > 160 ||
        item.url.length > 500 ||
        item.image.length > 600000
      ) {
        throw new Error("Salah satu data proyek tidak valid.");
      }
      if (item.image && !/^data:image\/(?:jpeg|png|webp);base64,/i.test(item.image)) {
        throw new Error("Format gambar proyek tidak didukung.");
      }
      return {
        title: item.title,
        category: item.category,
        description: item.description,
        image: item.image,
        imageAlt: item.imageAlt || "",
        url: item.url,
      };
    });

    return data;
  }

  function load() {
    const saved = localStorage.getItem(storageKey);
    return saved ? normalize(JSON.parse(saved)) : copyDefaults();
  }

  function save(value) {
    const data = normalize(value);
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
      if (error.name === "QuotaExceededError") {
        throw new Error("Penyimpanan browser penuh. Hapus atau kecilkan beberapa gambar.");
      }
      throw error;
    }
    return data;
  }

  function reset() {
    localStorage.removeItem(storageKey);
  }

  window.PortfolioStore = {
    copyDefaults,
    key: storageKey,
    load,
    normalize,
    reset,
    save,
  };
})();
