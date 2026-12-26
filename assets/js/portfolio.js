const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu navigasi");
  siteNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute(
    "aria-label",
    isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi",
  );
  siteNav.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

function addServiceItem(item, index) {
  const article = document.createElement("article");
  article.className = "service-card";

  const top = document.createElement("div");
  top.className = "service-card-top";

  const indexEl = document.createElement("span");
  indexEl.className = "service-index";
  indexEl.textContent = String(index + 1).padStart(2, "0");

  const tagEl = document.createElement("span");
  tagEl.className = "service-tag";
  tagEl.textContent = (item.tag || "LAYANAN").toUpperCase();

  top.append(indexEl, tagEl);

  const title = document.createElement("h3");
  title.textContent = item.title;

  const description = document.createElement("p");
  description.textContent = item.description;

  article.append(top, title, description);

  if (item.meta) {
    const meta = document.createElement("span");
    meta.className = "service-meta";
    meta.textContent = item.meta.toUpperCase();
    article.append(meta);
  }

  return article;
}

const SOCIAL_ICON_PATHS = {
  instagram: {
    type: "stroke",
    d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm9.5 4.5h.01M12 8.5A3.5 3.5 0 1 0 15.5 12 3.5 3.5 0 0 0 12 8.5Z",
  },
  tiktok: {
    type: "fill",
    d: "M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z",
  },
  "x / twitter": {
    type: "fill",
    d: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
  },
  youtube: {
    type: "fill",
    d: "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z",
  },
  facebook: {
    type: "fill",
    d: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46H16.5V4.45c-.26-.04-1.16-.11-2.2-.11-2.18 0-3.67 1.33-3.67 3.77v2.39H8.1v3h2.53V21h2.87Z",
  },
  whatsapp: {
    type: "fill",
    d: "M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2 22l4.98-1.54A9.94 9.94 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.72.81 2.01.96.29.14.49.22.56.34.07.12.07.7-.17 1.38Z",
  },
};

function addExtraSocialLink(item) {
  const label = (item.label || "").trim();
  const rawUrl = (item.url || "").trim();
  if (!label || !rawUrl) return null;

  const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
  let href = "";
  try {
    const parsed = new URL(normalized);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    href = parsed.href;
  } catch {
    return null;
  }

  const link = document.createElement("a");
  link.className = "social-link";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const iconDef = SOCIAL_ICON_PATHS[label.toLowerCase()];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  if (iconDef && iconDef.type === "fill") {
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", iconDef.d);
  } else {
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute(
      "d",
      iconDef
        ? iconDef.d
        : "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
    );
  }
  svg.append(path);

  const text = document.createElement("span");
  text.textContent = label.toUpperCase();

  const arrow = document.createElement("span");
  arrow.className = "social-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  link.append(svg, text, arrow);
  return link;
}

function addExperienceItem(item, index) {
  const article = document.createElement("article");
  article.className = "experience-item";

  const number = document.createElement("span");
  number.className = "experience-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const content = document.createElement("div");
  const title = document.createElement("h4");
  title.textContent = item.title;
  const description = document.createElement("p");
  description.textContent = item.description;

  content.append(title, description);
  article.append(number, content);
  return article;
}

function addCertificateItem(item, index) {
  const article = document.createElement("article");
  article.className = "experience-item certificate-item";

  const number = document.createElement("span");
  number.className = "experience-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const content = document.createElement("div");
  const title = document.createElement("h4");
  title.textContent = item.title;
  content.append(title);

  if (item.issuer || item.year) {
    const meta = document.createElement("div");
    meta.className = "education-meta";
    if (item.issuer) {
      const issuer = document.createElement("span");
      issuer.textContent = item.issuer;
      meta.append(issuer);
    }
    if (item.year) {
      const year = document.createElement("span");
      year.className = "education-period";
      year.textContent = item.year;
      meta.append(year);
    }
    content.append(meta);
  }

  if (item.description) {
    const description = document.createElement("p");
    description.textContent = item.description;
    content.append(description);
  }

  const certFile = (item.file || "").trim();
  if (certFile) {
    const isPdf = /^data:application\/pdf/i.test(certFile) || /\.pdf(?:$|\?)/i.test(certFile);
    const isDataUrl = /^data:/i.test(certFile);

    if (isPdf) {
      const pdfLink = document.createElement("a");
      pdfLink.className = "certificate-link";
      pdfLink.href = certFile;
      if (isDataUrl) {
        pdfLink.download = item.fileName || "sertifikat.pdf";
      } else {
        pdfLink.target = "_blank";
        pdfLink.rel = "noopener noreferrer";
      }
      pdfLink.innerHTML = 'LIHAT SERTIFIKAT (PDF) <span aria-hidden="true">↗</span>';
      content.append(pdfLink);
    } else {
      const thumbLink = document.createElement("a");
      thumbLink.className = "certificate-thumb-link";
      thumbLink.href = certFile;
      if (isDataUrl) {
        thumbLink.download = item.fileName || "sertifikat.webp";
      } else {
        thumbLink.target = "_blank";
        thumbLink.rel = "noopener noreferrer";
      }
      const thumb = document.createElement("img");
      thumb.className = "certificate-thumb";
      thumb.src = certFile;
      thumb.alt = `Sertifikat ${item.title}`;
      thumb.loading = "lazy";
      thumbLink.append(thumb);
      content.append(thumbLink);
    }
  }

  const rawUrl = (item.credentialUrl || "").trim();
  if (rawUrl) {
    const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    try {
      const parsed = new URL(normalized);
      if (["http:", "https:"].includes(parsed.protocol)) {
        const link = document.createElement("a");
        link.className = "certificate-link";
        link.href = parsed.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.innerHTML = 'LIHAT KREDENSIAL <span aria-hidden="true">↗</span>';
        content.append(link);
      }
    } catch {
      // Abaikan URL yang tidak valid
    }
  }

  article.append(number, content);
  return article;
}

function addEducationItem(item, index) {
  const article = document.createElement("article");
  article.className = "experience-item education-item";

  const number = document.createElement("span");
  number.className = "experience-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const content = document.createElement("div");
  const institution = document.createElement("h4");
  institution.textContent = item.institution;
  content.append(institution);

  if (item.degree || item.period) {
    const meta = document.createElement("div");
    meta.className = "education-meta";
    if (item.degree) {
      const degree = document.createElement("span");
      degree.textContent = item.degree;
      meta.append(degree);
    }
    if (item.period) {
      const period = document.createElement("span");
      period.className = "education-period";
      period.textContent = item.period;
      meta.append(period);
    }
    content.append(meta);
  }

  if (item.description) {
    const description = document.createElement("p");
    description.textContent = item.description;
    content.append(description);
  }

  article.append(number, content);
  return article;
}

function addCertificateItem(item, index) {
  const article = document.createElement("article");
  article.className = "experience-item certificate-item";

  const number = document.createElement("span");
  number.className = "experience-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const content = document.createElement("div");
  const title = document.createElement("h4");
  title.textContent = item.title;
  content.append(title);

  if (item.issuer || item.year) {
    const meta = document.createElement("div");
    meta.className = "education-meta";
    if (item.issuer) {
      const issuer = document.createElement("span");
      issuer.textContent = item.issuer;
      meta.append(issuer);
    }
    if (item.year) {
      const year = document.createElement("span");
      year.className = "education-period";
      year.textContent = item.year;
      meta.append(year);
    }
    content.append(meta);
  }

  if (item.description) {
    const description = document.createElement("p");
    description.textContent = item.description;
    content.append(description);
  }

  const certFile = (item.file || "").trim();
  if (certFile) {
    const isPdf = /^data:application\/pdf/i.test(certFile) || /\.pdf(?:$|\?)/i.test(certFile);
    const isDataUrl = /^data:/i.test(certFile);

    if (isPdf) {
      const pdfLink = document.createElement("a");
      pdfLink.className = "certificate-link";
      pdfLink.href = certFile;
      if (isDataUrl) {
        pdfLink.download = item.fileName || "sertifikat.pdf";
      } else {
        pdfLink.target = "_blank";
        pdfLink.rel = "noopener noreferrer";
      }
      pdfLink.innerHTML = 'LIHAT SERTIFIKAT (PDF) <span aria-hidden="true">↗</span>';
      content.append(pdfLink);
    } else {
      const thumbLink = document.createElement("a");
      thumbLink.className = "certificate-thumb-link";
      thumbLink.href = certFile;
      if (isDataUrl) {
        thumbLink.download = item.fileName || "sertifikat.webp";
      } else {
        thumbLink.target = "_blank";
        thumbLink.rel = "noopener noreferrer";
      }
      const thumb = document.createElement("img");
      thumb.className = "certificate-thumb";
      thumb.src = certFile;
      thumb.alt = `Sertifikat ${item.title}`;
      thumb.loading = "lazy";
      thumbLink.append(thumb);
      content.append(thumbLink);
    }
  }

  const rawUrl = (item.credentialUrl || "").trim();
  if (rawUrl) {
    const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    try {
      const parsed = new URL(normalized);
      if (["http:", "https:"].includes(parsed.protocol)) {
        const link = document.createElement("a");
        link.className = "certificate-link";
        link.href = parsed.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.innerHTML = 'LIHAT KREDENSIAL <span aria-hidden="true">↗</span>';
        content.append(link);
      }
    } catch {
      // Abaikan URL yang tidak valid
    }
  }

  article.append(number, content);
  return article;
}

function projectLink(project, email) {
  const value = project.url.trim();
  if (value) {
    try {
      const url = new URL(value, window.location.href);
      if (["http:", "https:", "mailto:"].includes(url.protocol)) {
        return { href: url.href, external: url.protocol !== "mailto:" };
      }
    } catch {
      return {
        href: `mailto:${email}?subject=${encodeURIComponent(`Tentang proyek ${project.title}`)}`,
        external: false,
      };
    }
  }
  return {
    href: `mailto:${email}?subject=${encodeURIComponent(`Tentang proyek ${project.title}`)}`,
    external: false,
  };
}

function addProjectCard(project, index, email) {
  const card = document.createElement("a");
  card.className = "work-card";
  const link = projectLink(project, email);
  card.href = link.href;
  card.setAttribute("aria-label", `${project.title} — ${project.category}`);

  if (link.external) {
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  }

  const art = document.createElement("div");
  art.className = `work-art project-art project-art-${index % 4}`;

  const body = document.createElement("div");
  body.className = "project-art-body";

  const kicker = document.createElement("span");
  kicker.className = "project-art-kicker";
  kicker.textContent = `PROYEK ${(index + 1).toString().padStart(2, "0")} / ${project.category.toUpperCase()}`;

  const copy = document.createElement("div");
  copy.className = "project-art-copy";

  const title = document.createElement("span");
  title.className = "project-art-title";
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "project-art-description";
  description.textContent =
    project.description || "Detail proyek ini bisa segera ditambahkan.";

  copy.append(title, description);
  body.append(kicker, copy);

  const preview = document.createElement("div");
  preview.className = "project-art-preview";

  if (project.image) {
    art.classList.add("has-image");
    const image = document.createElement("img");
    image.className = "project-art-image";
    image.src = project.image;
    image.alt = project.imageAlt || `Gambar proyek ${project.title}`;
    preview.append(image);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "project-art-placeholder";
    placeholder.textContent = "PREVIEW PROYEK";
    preview.append(placeholder);
  }

  const number = document.createElement("span");
  number.className = "project-art-number";
  number.textContent = `R / ${(index + 1).toString().padStart(2, "0")}`;
  preview.append(number);

  art.append(body, preview);

  const caption = document.createElement("div");
  caption.className = "work-card-caption";
  const name = document.createElement("span");
  name.textContent = project.title.toUpperCase();
  const category = document.createElement("span");
  category.textContent = project.category.toUpperCase();
  caption.append(name, category);

  card.append(art, caption);
  return card;
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hasFinePointer = window.matchMedia("(pointer: fine)");

let activeProjectCategory = "SEMUA";
let currentPortfolioData = null;
let revealObserver = null;

function renderProjectGallery(data) {
  const gallery = document.querySelector("[data-projects]");
  const filtersContainer = document.querySelector("[data-project-filters]");
  const categories = Array.from(
    new Set(
      data.projects
        .map((project) => (project.category || "").trim())
        .filter(Boolean),
    ),
  );

  if (filtersContainer) {
    if (categories.length >= 2) {
      filtersContainer.hidden = false;
      const filterNames = ["SEMUA", ...categories];
      if (
        activeProjectCategory !== "SEMUA" &&
        !categories.some((cat) => cat.toUpperCase() === activeProjectCategory)
      ) {
        activeProjectCategory = "SEMUA";
      }

      filtersContainer.replaceChildren(
        ...filterNames.map((name) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "work-filter-btn";
          const upper = name.toUpperCase();
          if (upper === activeProjectCategory) {
            btn.classList.add("is-active");
          }
          btn.textContent = upper;
          btn.addEventListener("click", () => {
            if (activeProjectCategory === upper) return;
            activeProjectCategory = upper;
            renderProjectGallery(data);
          });
          return btn;
        }),
      );
    } else {
      filtersContainer.hidden = true;
      filtersContainer.replaceChildren();
      activeProjectCategory = "SEMUA";
    }
  }

  const visibleProjects =
    activeProjectCategory === "SEMUA"
      ? data.projects
      : data.projects.filter(
          (project) =>
            (project.category || "").trim().toUpperCase() === activeProjectCategory,
        );

  gallery.classList.remove("project-count-1", "project-count-2");
  if (visibleProjects.length === 1) gallery.classList.add("project-count-1");
  if (visibleProjects.length === 2) gallery.classList.add("project-count-2");
  gallery.replaceChildren(
    ...visibleProjects.map((project, index) =>
      addProjectCard(project, index, data.email),
    ),
  );
  if (visibleProjects.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-content";
    empty.textContent = "Proyek baru akan segera ditambahkan.";
    gallery.append(empty);
  }

  setupScrollReveals();
}

function renderPortfolio(data) {
  currentPortfolioData = data;
  document.title = `${data.name} — Portofolio`;
  document.querySelector('meta[name="description"]').content =
    `Portofolio ${data.name}, ${data.role}.`;
  document.querySelectorAll("[data-name]").forEach((element) => {
    element.textContent = data.name.toUpperCase();
  });
  document.querySelectorAll("[data-role]").forEach((element) => {
    element.textContent = data.role;
  });
  document.querySelectorAll("[data-cover-bio]").forEach((element) => {
    element.textContent = data.coverBio || "";
  });
  document.querySelectorAll("[data-bio]").forEach((element) => {
    element.textContent = data[element.dataset.bio];
  });

  const profileArt = document.querySelector(".profile-art");
  const coverArt = document.querySelector(".cover-art");
  if (coverArt) {
    coverArt.setAttribute("aria-label", `Kenali ${data.name}`);
  }
  profileArt.setAttribute(
    "aria-label",
    data.profileImage ? `Foto profil ${data.name}` : `Ilustrasi monogram ${data.name}`,
  );
  const profilePhoto = document.querySelector(".profile-photo");
  const monogram = document.querySelector(".profile-monogram");
  const profileSrc = data.profileImage || "assets/img/profile-jogja.jpg";
  const profileAlt =
    data.profileImageAlt || `Foto profil ${data.name}`;

  if (profileSrc) {
    profilePhoto.src = profileSrc;
    profilePhoto.alt = profileAlt;
    profilePhoto.hidden = false;
    monogram.hidden = true;
    profileArt.classList.add("has-profile-image");
  } else {
    profilePhoto.removeAttribute("src");
    profilePhoto.hidden = true;
    monogram.hidden = false;
    profileArt.classList.remove("has-profile-image");
  }

  const experienceList = document.querySelector("[data-experiences]");
  experienceList.replaceChildren(...data.experiences.map(addExperienceItem));
  if (data.experiences.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-content";
    empty.textContent = "Informasi pengalaman belum ditambahkan.";
    experienceList.append(empty);
  }

  const educationList = document.querySelector("[data-educations]");
  if (educationList) {
    const educations = Array.isArray(data.educations) ? data.educations : [];
    educationList.replaceChildren(...educations.map(addEducationItem));
    if (educations.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-content";
      empty.textContent = "Riwayat pendidikan belum ditambahkan.";
      educationList.append(empty);
    }
  }

  const certificateList = document.querySelector("[data-certificates]");
  if (certificateList) {
    const certificates = Array.isArray(data.certificates) ? data.certificates : [];
    certificateList.replaceChildren(...certificates.map(addCertificateItem));
    if (certificates.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-content";
      empty.textContent = "Sertifikat belum ditambahkan.";
      certificateList.append(empty);
    }
  }

  const serviceGrid = document.querySelector("[data-services]");
  if (serviceGrid) {
    const services = Array.isArray(data.services) ? data.services : [];
    serviceGrid.replaceChildren(...services.map(addServiceItem));
    if (services.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-content";
      empty.textContent = "Informasi layanan belum ditambahkan.";
      serviceGrid.append(empty);
    }
  }

  renderProjectGallery(data);

  document.querySelectorAll("[data-email]").forEach((element) => {
    element.textContent = data.email;
  });
  document.querySelectorAll("[data-contact-link]").forEach((element) => {
    element.href = `mailto:${data.email}`;
  });

  const extraSocialsEl = document.querySelector("[data-extra-socials]");
  if (extraSocialsEl) {
    const extraLinks = (Array.isArray(data.socials) ? data.socials : [])
      .map(addExtraSocialLink)
      .filter(Boolean);
    extraSocialsEl.replaceChildren(...extraLinks);
  }

  const socialBindings = [
    ["[data-github-link]", data.githubUrl],
    ["[data-linkedin-link]", data.linkedinUrl],
  ];
  socialBindings.forEach(([selector, rawUrl]) => {
    const linkEl = document.querySelector(selector);
    if (!linkEl) return;
    const trimmed = (rawUrl || "").trim();
    if (!trimmed) {
      linkEl.hidden = true;
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (["http:", "https:"].includes(parsed.protocol)) {
        linkEl.href = parsed.href;
        linkEl.hidden = false;
      } else {
        linkEl.hidden = true;
      }
    } catch {
      linkEl.hidden = true;
    }
  });
}

function showSiteNotice(message) {
  let notice = document.querySelector(".site-notice");
  if (!notice) {
    notice = document.createElement("p");
    notice.className = "site-notice";
    notice.setAttribute("role", "status");
    document.body.prepend(notice);
  }
  notice.textContent = message;
}

try {
  renderPortfolio(window.PortfolioStore.load());
} catch (error) {
  console.error("Konten portofolio gagal dimuat:", error);
  renderPortfolio(window.PortfolioStore.copyDefaults());
  showSiteNotice(
    "Konten tersimpan lokal tidak dapat dimuat. Situs menampilkan konten bawaan.",
  );
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
document.querySelectorAll("[data-contact-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

window.addEventListener("storage", (event) => {
  if (event.key !== window.PortfolioStore.key) return;
  try {
    const updated = window.PortfolioStore.load();
    renderPortfolio(updated);
    setupHeroTyping(updated.heroPhrases);
  } catch (error) {
    console.error("Konten portofolio yang diperbarui gagal dimuat:", error);
  }
});

async function loadPortfolioFromSupabase() {
  if (!window.PortfolioBackend.configured) return;
  try {
    const remoteData = await window.PortfolioBackend.loadContent();
    if (!remoteData || Object.keys(remoteData).length === 0) return;
    const updated = window.PortfolioStore.normalize(remoteData);
    renderPortfolio(updated);
    setupHeroTyping(updated.heroPhrases);
  } catch (error) {
    console.error("Konten portofolio dari Supabase gagal dimuat:", error);
    showSiteNotice(
      "Konten terbaru belum dapat dimuat dari database. Situs menampilkan salinan lokal.",
    );
  }
}

loadPortfolioFromSupabase();

// ==========================================================================
// Animations & Interactive Enhancements
// ==========================================================================

function setupScrollReveals() {
  const staticTargets = document.querySelectorAll(
    ".about-copy, .profile-art, .experience-copy, .credentials-heading, .credentials-column, .services-heading, .work-heading, .work-filters, .work-tools-header, .work-tools-marquee, .contact-editorial, .contact-card",
  );
  const staggeredGroups = [
    document.querySelectorAll(".experience-item"),
    document.querySelectorAll(".service-card"),
    document.querySelectorAll(".work-card"),
  ];

  const allTargets = [...staticTargets];
  staggeredGroups.forEach((group) => {
    group.forEach((el, index) => {
      el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 80}ms`);
      allTargets.push(el);
    });
  });

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    allTargets.forEach((el) => {
      el.classList.add("reveal-item", "is-visible");
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
  }

  allTargets.forEach((el) => {
    if (el.classList.contains("is-visible")) return;
    el.classList.add("reveal-item");
    revealObserver.observe(el);
  });
}

function setupScrollProgressAndNav() {
  const progressBar = document.querySelector(".scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();
  }

  if ("IntersectionObserver" in window && navLinks.length > 0 && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((section) => navObserver.observe(section));
  }
}

function setupPointerInteractions() {
  if (prefersReducedMotion.matches || !hasFinePointer.matches) return;

  const tiltTargets = document.querySelectorAll(".cover-art, .profile-art");
  tiltTargets.forEach((target) => {
    target.classList.add("is-tilt-target");
    if (!target.querySelector(".pointer-spotlight")) {
      const spotlight = document.createElement("span");
      spotlight.className = "pointer-spotlight";
      spotlight.setAttribute("aria-hidden", "true");
      target.append(spotlight);
    }

    target.addEventListener("mousemove", (event) => {
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = ((y / rect.height) - 0.5) * -8;

      target.style.setProperty("--mouse-x", `${x}px`);
      target.style.setProperty("--mouse-y", `${y}px`);
      target.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    target.addEventListener("mouseleave", () => {
      target.style.transform = "";
    });
  });

  const profileArt = document.querySelector(".profile-art");
  const panels = document.querySelectorAll(".portfolio-panel");
  panels.forEach((panel) => {
    if (!panel.querySelector(".panel-spotlight")) {
      const panelSpotlight = document.createElement("span");
      panelSpotlight.className = "panel-spotlight";
      panelSpotlight.setAttribute("aria-hidden", "true");
      panel.prepend(panelSpotlight);
    }

    panel.addEventListener("mousemove", (event) => {
      const rect = panel.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      panel.style.setProperty("--mouse-x", `${x}px`);
      panel.style.setProperty("--mouse-y", `${y}px`);

      if (panel.id === "tentang" && profileArt) {
        const rotateY = ((x / rect.width) - 0.5) * 7;
        const rotateX = ((y / rect.height) - 0.5) * -7;
        profileArt.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }
    });

    if (panel.id === "tentang" && profileArt) {
      panel.addEventListener("mouseleave", () => {
        profileArt.style.transform = "";
      });
    }
  });

  const cta = document.querySelector(".cover-cta");
  if (cta) {
    cta.addEventListener("mousemove", (event) => {
      const rect = cta.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.24;
      cta.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
    });

    cta.addEventListener("mouseleave", () => {
      cta.style.transform = "";
    });
  }
}

let toastTimer = null;

function showToast(message) {
  let toast = document.querySelector(".toast-notice");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-notice";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function setupCopyEmail() {
  const copyBtn = document.querySelector("[data-copy-email]");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email =
      currentPortfolioData?.email ||
      document.querySelector("[data-email]")?.textContent?.trim() ||
      "";
    if (!email) return;

    const labelEl = copyBtn.querySelector("[data-copy-label]") || copyBtn;

    try {
      await navigator.clipboard.writeText(email);
      labelEl.textContent = "EMAIL TERSALIN ✓";
      copyBtn.classList.add("is-copied");
      showToast(`Email disalin: ${email}`);
      window.setTimeout(() => {
        labelEl.textContent = "SALIN ALAMAT EMAIL";
        copyBtn.classList.remove("is-copied");
      }, 2000);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

function setupToolsMarquee() {
  const track = document.querySelector(".work-tools-track");
  const list = track?.querySelector(".work-tools-list");
  if (!track || !list) return;

  if (prefersReducedMotion.matches) return;

  if (track.children.length === 1) {
    const clone = list.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.append(clone);
  }
  track.classList.add("is-marquee");
}

let heroTypingTimer = null;

function setupHeroTyping(customPhrases) {
  const headline = document.querySelector("[data-typing-headline]");
  if (!headline) return;

  const lineOneEl = headline.querySelector(".typing-line-one");
  const lineTwoEl = headline.querySelector(".typing-line-two");
  const cursorEl = headline.querySelector(".typing-cursor");
  if (!lineOneEl || !lineTwoEl) return;

  window.clearTimeout(heroTypingTimer);

  const fallbackPhrases = [
    ["PORTOFOLIO", "DIGITAL."],
    ["FRONTEND", "DEVELOPER."],
    ["INTERACTIVE", "WEBSITES."],
    ["CLEAN", "CODE."],
    ["RESPONSIVE", "UI DESIGN."],
    ["MODERN", "WEB APPS."],
  ];

  const source = Array.isArray(customPhrases) && customPhrases.length > 0
    ? customPhrases
        .map((item) => [
          (item.lineOne || "").trim().toUpperCase(),
          (item.lineTwo || "").trim().toUpperCase(),
        ])
        .filter(([a, b]) => a || b)
    : [];

  const phrases = source.length > 0 ? source : fallbackPhrases;

  const placeCursor = (count, firstLen) => {
    if (!cursorEl) return;
    const anchor = count <= firstLen ? lineOneEl : lineTwoEl;
    if (cursorEl.previousElementSibling !== anchor) {
      anchor.after(cursorEl);
    }
  };

  lineOneEl.textContent = phrases[0][0];
  lineTwoEl.textContent = phrases[0][1];
  placeCursor(phrases[0][0].length + phrases[0][1].length, phrases[0][0].length);

  if (prefersReducedMotion.matches || phrases.length === 1) {
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0][0].length + phrases[0][1].length;
  let isDeleting = true;

  const renderChars = (first, second, count) => {
    const firstLen = first.length;
    lineOneEl.textContent = first.slice(0, Math.min(count, firstLen));
    lineTwoEl.textContent = count > firstLen ? second.slice(0, count - firstLen) : "";
    placeCursor(count, firstLen);
  };

  const tick = () => {
    const [first, second] = phrases[phraseIndex];
    const totalLength = first.length + second.length;

    if (isDeleting) {
      charIndex -= 1;
      renderChars(first, second, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        heroTypingTimer = window.setTimeout(tick, 280);
        return;
      }

      heroTypingTimer = window.setTimeout(tick, 42);
      return;
    }

    charIndex += 1;
    renderChars(first, second, charIndex);

    if (charIndex >= totalLength) {
      isDeleting = true;
      heroTypingTimer = window.setTimeout(tick, 1800);
      return;
    }

    heroTypingTimer = window.setTimeout(tick, 75);
  };

  heroTypingTimer = window.setTimeout(tick, 1700);
}

setupHeroTyping(currentPortfolioData?.heroPhrases);
setupToolsMarquee();
setupScrollReveals();
setupScrollProgressAndNav();
setupPointerInteractions();
setupCopyEmail();
