(() => {
  const storageKey = "reifan-portfolio-content-v1";
  const defaults = {
    name: "Reifan Ardissa Rachmanto",
    role: "Frontend Developer",
    email: "reifanrachmanto7@gmail.com",
    githubUrl: "https://github.com",
    linkedinUrl: "https://www.linkedin.com",
    socials: [],
    coverBio:
      "Membangun antarmuka web yang responsif, interaktif, dan nyaman digunakan dengan ketelitian serta disiplin dari dunia esports kompetitif.",
    heroPhrases: [
      { lineOne: "PORTOFOLIO", lineTwo: "DIGITAL." },
      { lineOne: "FRONTEND", lineTwo: "DEVELOPER." },
      { lineOne: "INTERACTIVE", lineTwo: "WEBSITES." },
      { lineOne: "CLEAN", lineTwo: "CODE." },
      { lineOne: "RESPONSIVE", lineTwo: "UI DESIGN." },
      { lineOne: "MODERN", lineTwo: "WEB APPS." },
    ],
    bioFirst:
      "Saya seorang Frontend Developer yang senang membangun pengalaman web. Sebelum menekuni dunia digital, saya pernah berkompetisi sebagai pro player Call of Duty: Mobile.",
    bioSecond:
      "Pengalaman itu mengajarkan saya tentang fokus, konsistensi, dan kerja sama — hal yang saya bawa dalam setiap tantangan baru.",
    profileImage: "assets/img/profile-jogja.jpg",
    profileImageAlt: "Reifan Ardissa Rachmanto di Tugu Jogja",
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
    educations: [
      {
        institution: "Universitas / Sekolah",
        degree: "Jurusan / Program Studi",
        period: "2021 — 2025",
        description: "Tambahkan ringkasan fokus studi atau pencapaian akademik di halaman admin.",
      },
    ],
    certificates: [
      {
        title: "Dasar Pemrograman Web",
        issuer: "Lembaga / Platform Pelatihan",
        year: "2024",
        credentialUrl: "",
        file: "",
        fileName: "",
        description: "Tambahkan sertifikat, lisensi, atau pencapaian pelatihan Anda di halaman admin.",
      },
    ],
    services: [
      {
        tag: "WEB DEVELOPMENT",
        title: "Landing Page & Company Profile",
        description:
          "Membangun halaman web yang cepat, responsif, dan tampil rapi di berbagai ukuran layar untuk personal maupun bisnis.",
        meta: "RESPONSIVE • SEO READY",
      },
      {
        tag: "UI IMPLEMENTATION",
        title: "Figma to Clean Code",
        description:
          "Mengubah desain UI/UX dari Figma menjadi kode HTML, CSS, JavaScript, atau React yang terstruktur dan mudah dirawat.",
        meta: "PIXEL ACCURATE • CLEAN CODE",
      },
      {
        tag: "INTERACTIVE UI",
        title: "Website Interaktif & Animasi",
        description:
          "Menghidupkan antarmuka web dengan animasi halus, transisi modern, dan mikro-interaksi yang nyaman digunakan.",
        meta: "SMOOTH MOTION • 60FPS",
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

  function isHttpsUrl(value) {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }

  function normalize(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("Format data portofolio tidak valid.");
    }

    const data = { ...copyDefaults(), ...value };
    const textFields = ["name", "role", "email", "githubUrl", "linkedinUrl", "coverBio", "bioFirst", "bioSecond"];
    for (const field of textFields) {
      if (typeof data[field] !== "string" || data[field].length > 5000) {
        throw new Error(`Data "${field}" tidak valid.`);
      }
    }

    if (!Array.isArray(data.heroPhrases) || data.heroPhrases.length > 10) {
      throw new Error("Data teks judul utama tidak valid (maksimal 10).");
    }
    if (!Array.isArray(data.experiences) || data.experiences.length > 12) {
      throw new Error("Data pengalaman tidak valid (maksimal 12).");
    }
    if (!Array.isArray(data.educations) || data.educations.length > 12) {
      throw new Error("Data pendidikan tidak valid (maksimal 12).");
    }
    if (!Array.isArray(data.certificates) || data.certificates.length > 20) {
      throw new Error("Data sertifikat tidak valid (maksimal 20).");
    }
    if (!Array.isArray(data.services) || data.services.length > 6) {
      throw new Error("Data layanan tidak valid (maksimal 6).");
    }
    if (!Array.isArray(data.socials) || data.socials.length > 10) {
      throw new Error("Data sosial media tidak valid (maksimal 10).");
    }
    if (!Array.isArray(data.projects) || data.projects.length > 6) {
      throw new Error("Data proyek tidak valid (maksimal 6).");
    }
    if (typeof data.profileImage !== "string" || data.profileImage.length > 600000) {
      throw new Error("Data foto profil tidak valid.");
    }
    if (
      data.profileImage &&
      !/^data:image\/(?:jpeg|png|webp);base64,/i.test(data.profileImage) &&
      !/^assets\/img\/[a-z0-9._-]+\.(?:jpe?g|png|webp)$/i.test(data.profileImage) &&
      !isHttpsUrl(data.profileImage)
    ) {
      throw new Error("Format foto profil tidak didukung.");
    }
    if (typeof data.profileImageAlt !== "string" || data.profileImageAlt.length > 160) {
      throw new Error("Teks alternatif foto profil tidak valid.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error("Alamat email tidak valid.");
    }

    data.heroPhrases = data.heroPhrases.map((item) => {
      if (
        !item ||
        typeof item.lineOne !== "string" ||
        typeof item.lineTwo !== "string" ||
        item.lineOne.length > 40 ||
        item.lineTwo.length > 40
      ) {
        throw new Error("Salah satu teks judul utama tidak valid.");
      }
      return { lineOne: item.lineOne, lineTwo: item.lineTwo };
    });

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

    data.educations = data.educations.map((item) => {
      if (
        !item ||
        typeof item.institution !== "string" ||
        typeof (item.degree || "") !== "string" ||
        typeof (item.period || "") !== "string" ||
        typeof (item.description || "") !== "string" ||
        item.institution.length > 120 ||
        (item.degree || "").length > 120 ||
        (item.period || "").length > 60 ||
        (item.description || "").length > 500
      ) {
        throw new Error("Salah satu data pendidikan tidak valid.");
      }
      return {
        institution: item.institution,
        degree: item.degree || "",
        period: item.period || "",
        description: item.description || "",
      };
    });

    data.certificates = data.certificates.map((item) => {
      if (
        !item ||
        typeof item.title !== "string" ||
        typeof (item.issuer || "") !== "string" ||
        typeof (item.year || "") !== "string" ||
        typeof (item.credentialUrl || "") !== "string" ||
        typeof (item.file || "") !== "string" ||
        typeof (item.fileName || "") !== "string" ||
        typeof (item.description || "") !== "string" ||
        item.title.length > 120 ||
        (item.issuer || "").length > 120 ||
        (item.year || "").length > 60 ||
        (item.credentialUrl || "").length > 500 ||
        (item.file || "").length > 4000000 ||
        (item.fileName || "").length > 160 ||
        (item.description || "").length > 500
      ) {
        throw new Error("Salah satu data sertifikat tidak valid.");
      }
      const certFile = item.file || "";
      if (
        certFile &&
        !/^data:image\/(?:jpeg|png|webp);base64,/i.test(certFile) &&
        !/^data:application\/pdf;base64,/i.test(certFile) &&
        !isHttpsUrl(certFile)
      ) {
        throw new Error("Format file sertifikat tidak didukung (gunakan .pdf, .jpg, .png, atau .webp).");
      }
      return {
        title: item.title,
        issuer: item.issuer || "",
        year: item.year || "",
        credentialUrl: item.credentialUrl || "",
        file: certFile,
        fileName: item.fileName || "",
        description: item.description || "",
      };
    });

    data.services = data.services.map((item) => {
      if (
        !item ||
        typeof (item.tag || "") !== "string" ||
        typeof item.title !== "string" ||
        typeof item.description !== "string" ||
        typeof (item.meta || "") !== "string" ||
        (item.tag || "").length > 60 ||
        item.title.length > 120 ||
        item.description.length > 500 ||
        (item.meta || "").length > 80
      ) {
        throw new Error("Salah satu data layanan tidak valid.");
      }
      return {
        tag: item.tag || "",
        title: item.title,
        description: item.description,
        meta: item.meta || "",
      };
    });

    data.socials = data.socials.map((item) => {
      if (
        !item ||
        typeof item.label !== "string" ||
        typeof item.url !== "string" ||
        item.label.length > 60 ||
        item.url.length > 300
      ) {
        throw new Error("Salah satu data sosial media tidak valid.");
      }
      return { label: item.label, url: item.url };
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
      if (
        item.image &&
        !/^data:image\/(?:jpeg|png|webp);base64,/i.test(item.image) &&
        !isHttpsUrl(item.image)
      ) {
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
