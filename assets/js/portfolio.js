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

  if (project.image) {
    art.classList.add("has-image");
    const image = document.createElement("img");
    image.className = "project-art-image";
    image.src = project.image;
    image.alt = project.imageAlt || `Gambar proyek ${project.title}`;
    art.append(image);
  }

  const kicker = document.createElement("span");
  kicker.className = "project-art-kicker";
  kicker.textContent = `PROYEK ${(index + 1).toString().padStart(2, "0")} / ${project.category.toUpperCase()}`;

  const title = document.createElement("span");
  title.className = "project-art-title";
  title.textContent = project.title;

  const number = document.createElement("span");
  number.className = "project-art-number";
  number.textContent = `R / ${(index + 1).toString().padStart(2, "0")}`;
  art.append(kicker, title, number);

  const caption = document.createElement("div");
  caption.className = "work-card-caption";
  const name = document.createElement("span");
  name.textContent = project.title.toUpperCase();
  const category = document.createElement("span");
  category.textContent = project.category.toUpperCase();
  caption.append(name, category);

  card.append(art, caption);
  if (project.description) {
    const description = document.createElement("p");
    description.className = "work-card-description";
    description.textContent = project.description;
    card.append(description);
  }
  return card;
}

function renderPortfolio(data) {
  document.title = `${data.name} — Portofolio`;
  document.querySelector('meta[name="description"]').content =
    `Portofolio ${data.name}, ${data.role}.`;
  document.querySelectorAll("[data-name]").forEach((element) => {
    element.textContent = data.name.toUpperCase();
  });
  document.querySelectorAll("[data-role]").forEach((element) => {
    element.textContent = data.role;
  });
  document.querySelectorAll("[data-bio]").forEach((element) => {
    element.textContent = data[element.dataset.bio];
  });

  const profileArt = document.querySelector(".profile-art");
  document
    .querySelector(".cover-art")
    .setAttribute("aria-label", `Kenali ${data.name}`);
  profileArt.setAttribute(
    "aria-label",
    data.profileImage ? `Foto profil ${data.name}` : `Ilustrasi monogram ${data.name}`,
  );
  const profilePhoto = document.querySelector(".profile-photo");
  const monogram = document.querySelector(".profile-monogram");
  if (data.profileImage) {
    profilePhoto.src = data.profileImage;
    profilePhoto.alt = data.profileImageAlt || `Foto profil ${data.name}`;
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

  const gallery = document.querySelector("[data-projects]");
  gallery.classList.remove("project-count-1", "project-count-2");
  if (data.projects.length === 1) gallery.classList.add("project-count-1");
  if (data.projects.length === 2) gallery.classList.add("project-count-2");
  gallery.replaceChildren(
    ...data.projects.map((project, index) => addProjectCard(project, index, data.email)),
  );
  if (data.projects.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-content";
    empty.textContent = "Proyek baru akan segera ditambahkan.";
    gallery.append(empty);
  }

  document.querySelectorAll("[data-email]").forEach((element) => {
    element.textContent = data.email;
  });
  document.querySelectorAll("[data-contact-link]").forEach((element) => {
    element.href = `mailto:${data.email}`;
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

window.addEventListener("storage", (event) => {
  if (event.key !== window.PortfolioStore.key) return;
  try {
    renderPortfolio(window.PortfolioStore.load());
  } catch (error) {
    console.error("Konten portofolio yang diperbarui gagal dimuat:", error);
  }
});
