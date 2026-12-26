const form = document.querySelector("#admin-form");
const statusMessage = document.querySelector("#admin-status");
const saveToast = document.querySelector("#save-toast");
const saveToastMessage = document.querySelector("#save-toast-message");
const saveToastClose = document.querySelector("#save-toast-close");
const loginPanel = document.querySelector("#login-panel");
const loginForm = document.querySelector("#admin-login-form");
const loginStatus = document.querySelector("#login-status");
const setupRequired = document.querySelector("#backend-setup-required");
const logoutButton = document.querySelector("#logout-button");
const experienceList = document.querySelector("#experience-list");
const educationList = document.querySelector("#education-list");
const certificateList = document.querySelector("#certificate-list");
const heroPhraseList = document.querySelector("#hero-phrase-list");
const serviceList = document.querySelector("#service-list");
const projectList = document.querySelector("#project-list");
const socialList = document.querySelector("#social-list");
const profilePreview = document.querySelector("#profile-preview");
const backend = window.PortfolioBackend;
let profileImage = "";
let draft;
let initialLoadError = "";
let editorReady = false;
let saveToastTimer;
let saveToastHideTimer;

function showStatus(message, state) {
  statusMessage.textContent = message;
  statusMessage.dataset.state = state || "";
}

function dismissSaveToast() {
  window.clearTimeout(saveToastTimer);
  window.clearTimeout(saveToastHideTimer);
  saveToast.classList.remove("is-visible");
  saveToastHideTimer = window.setTimeout(() => {
    saveToast.hidden = true;
  }, 200);
}

function showSaveToast(message) {
  window.clearTimeout(saveToastTimer);
  window.clearTimeout(saveToastHideTimer);
  saveToastMessage.textContent = message;
  saveToast.hidden = false;
  window.requestAnimationFrame(() => saveToast.classList.add("is-visible"));
  saveToastTimer = window.setTimeout(dismissSaveToast, 4000);
}

function showLoginStatus(message, state) {
  loginStatus.textContent = message;
  loginStatus.dataset.state = state || "";
}

function showLogin() {
  loginPanel.hidden = false;
  form.hidden = true;
  statusMessage.hidden = true;
  logoutButton.hidden = true;
  document.querySelector(".admin-intro h1").innerHTML = "Masuk ke admin<span>.</span>";
  document.querySelector(".admin-intro > p:last-child").textContent =
    "Login untuk mengelola konten portofolio.";
}

async function showEditor(user) {
  loginPanel.hidden = true;
  form.hidden = false;
  statusMessage.hidden = false;
  logoutButton.hidden = false;
  document.querySelector(".admin-intro h1").innerHTML = "Kelola portofolio<span>.</span>";
  document.querySelector(".admin-intro > p:last-child").textContent =
    `Login sebagai ${user.email}. Konten tersimpan di Supabase.`;
  editorReady = false;
  showStatus("Memuat konten dari Supabase…");
  initialLoadError = "";
  try {
    const remoteData = await backend.loadContent();
    if (remoteData && Object.keys(remoteData).length > 0) {
      draft = window.PortfolioStore.normalize(remoteData);
    } else {
      try {
        draft = window.PortfolioStore.load();
      } catch (error) {
        initialLoadError = `Cache lokal tidak dapat dimuat: ${error.message}`;
        draft = window.PortfolioStore.copyDefaults();
      }
    }
    editorReady = true;
  } catch (error) {
    initialLoadError = error.message;
    draft = window.PortfolioStore.copyDefaults();
  }
  render(draft);
  showStatus(
    initialLoadError
      ? `Gagal memuat konten dari Supabase: ${initialLoadError}`
      : "Konten dimuat. Perubahan belum disimpan.",
    initialLoadError ? "error" : "",
  );
}

function initializeSupabaseLogin() {
  setupRequired.hidden = backend.configured;
  loginForm.hidden = !backend.configured;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function textField(label, field, value, options) {
  const settings = options || {};
  const control = settings.multiline
    ? `<textarea data-field="${field}" rows="3" maxlength="${settings.maxlength || 500}" ${settings.required ? "required" : ""}>${escapeHTML(value)}</textarea>`
    : `<input data-field="${field}" value="${escapeHTML(value)}" maxlength="${settings.maxlength || 120}" ${settings.required ? "required" : ""} />`;
  return `<label class="field ${settings.className || ""}"><span>${label}</span>${control}</label>`;
}

const SOCIAL_OPTIONS = [
  "Instagram",
  "TikTok",
  "X / Twitter",
  "YouTube",
  "Facebook",
  "Threads",
  "Discord",
  "WhatsApp",
  "Behance",
  "Dribbble",
  "Website",
];

function selectField(label, field, value, choices) {
  const options = choices.includes(value) || !value ? choices : [value, ...choices];
  const optionMarkup = options
    .map(
      (choice) =>
        `<option value="${escapeHTML(choice)}" ${choice === value ? "selected" : ""}>${escapeHTML(choice)}</option>`,
    )
    .join("");
  return `<label class="field"><span>${label}</span><select data-field="${field}">${optionMarkup}</select></label>`;
}

function renderProfile(data) {
  form.elements.name.value = data.name;
  form.elements.role.value = data.role;
  form.elements.email.value = data.email;
  form.elements.githubUrl.value = data.githubUrl || "";
  form.elements.linkedinUrl.value = data.linkedinUrl || "";
  form.elements.coverBio.value = data.coverBio || "";
  form.elements.bioFirst.value = data.bioFirst;
  form.elements.bioSecond.value = data.bioSecond;
  profileImage = data.profileImage;
  form.elements.profileImageAlt.value = data.profileImageAlt;

  const image = profilePreview.querySelector("img");
  const monogram = profilePreview.querySelector(".preview-monogram");
  image.hidden = !profileImage;
  if (profileImage) image.src = profileImage;
  else image.removeAttribute("src");
  monogram.hidden = Boolean(profileImage);
}

function renderExperiences(experiences) {
  if (experiences.length === 0) {
    experienceList.innerHTML = '<p class="empty-list">Belum ada pengalaman. Gunakan tombol tambah untuk mengisi.</p>';
    return;
  }

  experienceList.innerHTML = experiences
    .map(
      (item, index) => `
        <article class="repeat-item" data-experience>
          <div class="repeat-item-header">
            <strong>PENGALAMAN ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan pengalaman ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan pengalaman ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="experience">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Peran / posisi", "title", item.title, { required: true, maxlength: 120 })}
            ${textField("Deskripsi singkat", "description", item.description, { multiline: true, className: "field-description", maxlength: 500 })}
          </div>
        </article>`,
    )
    .join("");
}

function renderEducations(educations) {
  if (educations.length === 0) {
    educationList.innerHTML = '<p class="empty-list">Belum ada riwayat pendidikan. Gunakan tombol tambah untuk mengisi.</p>';
    return;
  }

  educationList.innerHTML = educations
    .map(
      (item, index) => `
        <article class="repeat-item" data-education>
          <div class="repeat-item-header">
            <strong>PENDIDIKAN ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan pendidikan ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan pendidikan ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="education">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Institusi / sekolah / kampus", "institution", item.institution, { required: true, maxlength: 120 })}
            ${textField("Jurusan / gelar", "degree", item.degree || "", { maxlength: 120 })}
            ${textField("Tahun / periode", "period", item.period || "", { maxlength: 60 })}
            ${textField("Deskripsi singkat (opsional)", "description", item.description || "", { multiline: true, className: "field-description", maxlength: 500 })}
          </div>
        </article>`,
    )
    .join("");
}

function isPdfFile(value) {
  return /^data:application\/pdf/i.test(value || "") || /\.pdf(?:$|\?)/i.test(value || "");
}

function readPdfAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.size > 3 * 1024 * 1024) {
      reject(new Error("Ukuran file PDF maksimal 3 MB."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File PDF tidak dapat dibaca."));
    reader.readAsDataURL(file);
  });
}

function renderCertificates(certificates) {
  if (certificates.length === 0) {
    certificateList.innerHTML = '<p class="empty-list">Belum ada sertifikat. Gunakan tombol tambah untuk mengisi.</p>';
    return;
  }

  certificateList.innerHTML = certificates
    .map((item, index) => {
      const fileValue = item.file || "";
      const fileName = item.fileName || "sertifikat.pdf";
      const isPdf = Boolean(fileValue) && isPdfFile(fileValue);
      const isImg = Boolean(fileValue) && !isPdf;
      return `
        <article class="repeat-item" data-certificate data-file="${escapeHTML(fileValue)}" data-file-name="${escapeHTML(item.fileName || "")}">
          <div class="repeat-item-header">
            <strong>SERTIFIKAT ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan sertifikat ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan sertifikat ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="certificate">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Nama sertifikat / lisensi", "title", item.title, { required: true, maxlength: 120 })}
            ${textField("Penerbit / penyelenggara", "issuer", item.issuer || "", { maxlength: 120 })}
            ${textField("Tahun / periode", "year", item.year || "", { maxlength: 60 })}
            ${textField("Tautan kredensial (opsional)", "credentialUrl", item.credentialUrl || "", { className: "field-link", maxlength: 500 })}
            ${textField("Deskripsi singkat (opsional)", "description", item.description || "", { multiline: true, className: "field-description", maxlength: 500 })}
            <div class="field field-image">
              <span>File sertifikat (.pdf / .jpg / .png)</span>
              <div class="repeat-image-row">
                <img class="repeat-image-preview" alt="Pratinjau sertifikat" ${isImg ? `src="${escapeHTML(fileValue)}"` : "hidden"} />
                <span class="certificate-file-badge" ${isPdf ? "" : "hidden"}>PDF: ${escapeHTML(fileName)}</span>
                <label class="button button-secondary file-button">
                  Pilih file
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" data-certificate-file />
                </label>
                <button class="button button-quiet" type="button" data-remove-certificate-file>Hapus file</button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function renderProjects(projects) {
  if (projects.length === 0) {
    projectList.innerHTML = '<p class="empty-list">Belum ada proyek. Tambahkan proyek pertama Anda.</p>';
    return;
  }

  projectList.innerHTML = projects
    .map(
      (project, index) => `
        <article class="repeat-item" data-project data-image="${escapeHTML(project.image)}">
          <div class="repeat-item-header">
            <strong>PROYEK ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan proyek ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan proyek ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="project">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Nama proyek", "title", project.title, { required: true, maxlength: 120 })}
            ${textField("Kategori", "category", project.category, { maxlength: 80 })}
            ${textField("Deskripsi", "description", project.description, { multiline: true, className: "field-description", maxlength: 500 })}
            ${textField("Tautan demo / detail (opsional)", "url", project.url, { className: "field-link", maxlength: 500 })}
            ${textField("Teks alternatif gambar (opsional)", "imageAlt", project.imageAlt || "", { className: "field-image-alt", maxlength: 160 })}
            <div class="field field-image">
              <span>Gambar proyek</span>
              <div class="repeat-image-row">
                <img class="repeat-image-preview" alt="Pratinjau gambar proyek" ${project.image ? `src="${escapeHTML(project.image)}"` : "hidden"} />
                <label class="button button-secondary file-button">
                  Pilih gambar
                  <input type="file" accept="image/*" data-project-image />
                </label>
                <button class="button button-quiet" type="button" data-remove-image>Hapus gambar</button>
              </div>
            </div>
          </div>
        </article>`,
    )
    .join("");
}

function renderHeroPhrases(phrases) {
  if (phrases.length === 0) {
    heroPhraseList.innerHTML = '<p class="empty-list">Belum ada teks judul. Tambahkan minimal satu teks judul.</p>';
    return;
  }

  heroPhraseList.innerHTML = phrases
    .map(
      (item, index) => `
        <article class="repeat-item" data-hero-phrase>
          <div class="repeat-item-header">
            <strong>JUDUL ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan judul ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan judul ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="hero-phrase">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Baris 1 (putih)", "lineOne", item.lineOne, { required: true, maxlength: 40 })}
            ${textField("Baris 2 (hijau)", "lineTwo", item.lineTwo, { required: true, maxlength: 40 })}
          </div>
        </article>`,
    )
    .join("");
}

function renderServices(services) {
  if (services.length === 0) {
    serviceList.innerHTML = '<p class="empty-list">Belum ada layanan. Tambahkan layanan pertama Anda.</p>';
    return;
  }

  serviceList.innerHTML = services
    .map(
      (item, index) => `
        <article class="repeat-item" data-service>
          <div class="repeat-item-header">
            <strong>LAYANAN ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan layanan ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan layanan ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="service">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${textField("Judul layanan", "title", item.title, { required: true, maxlength: 120 })}
            ${textField("Label kategori (opsional)", "tag", item.tag || "", { maxlength: 60 })}
            ${textField("Deskripsi layanan", "description", item.description, { multiline: true, className: "field-description", maxlength: 500 })}
            ${textField("Catatan bawah (opsional)", "meta", item.meta || "", { maxlength: 80 })}
          </div>
        </article>`,
    )
    .join("");
}

function renderSocials(socials) {
  if (socials.length === 0) {
    socialList.innerHTML = '<p class="empty-list">Belum ada sosial media tambahan. Klik "+ Tambah sosial media" bila ingin menambahkan.</p>';
    return;
  }

  socialList.innerHTML = socials
    .map(
      (item, index) => `
        <article class="repeat-item" data-social>
          <div class="repeat-item-header">
            <strong>SOSIAL MEDIA ${(index + 1).toString().padStart(2, "0")}</strong>
            <div class="repeat-item-actions">
              <button class="button button-secondary" type="button" data-move="up" aria-label="Pindahkan sosial media ke atas">↑</button>
              <button class="button button-secondary" type="button" data-move="down" aria-label="Pindahkan sosial media ke bawah">↓</button>
              <button class="button button-danger" type="button" data-remove="social">Hapus</button>
            </div>
          </div>
          <div class="repeat-fields">
            ${selectField("Pilih sosial media", "label", item.label || "Instagram", SOCIAL_OPTIONS)}
            ${textField("Tautan URL", "url", item.url, { required: true, maxlength: 300 })}
          </div>
        </article>`,
    )
    .join("");
}

function render(data) {
  renderProfile(data);
  renderHeroPhrases(data.heroPhrases || []);
  renderExperiences(data.experiences);
  renderEducations(data.educations || []);
  renderCertificates(data.certificates || []);
  renderServices(data.services || []);
  renderProjects(data.projects);
  renderSocials(data.socials || []);
}

function readFormData() {
  return {
    name: form.elements.name.value.trim(),
    role: form.elements.role.value.trim(),
    email: form.elements.email.value.trim(),
    githubUrl: form.elements.githubUrl.value.trim(),
    linkedinUrl: form.elements.linkedinUrl.value.trim(),
    coverBio: form.elements.coverBio.value.trim(),
    heroPhrases: [...heroPhraseList.querySelectorAll("[data-hero-phrase]")].map((item) => ({
      lineOne: item.querySelector('[data-field="lineOne"]').value.trim(),
      lineTwo: item.querySelector('[data-field="lineTwo"]').value.trim(),
    })),
    bioFirst: form.elements.bioFirst.value.trim(),
    bioSecond: form.elements.bioSecond.value.trim(),
    profileImage,
    profileImageAlt: form.elements.profileImageAlt.value.trim(),
    experiences: [...experienceList.querySelectorAll("[data-experience]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
    })),
    educations: [...educationList.querySelectorAll("[data-education]")].map((item) => ({
      institution: item.querySelector('[data-field="institution"]').value.trim(),
      degree: item.querySelector('[data-field="degree"]').value.trim(),
      period: item.querySelector('[data-field="period"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
    })),
    certificates: [...certificateList.querySelectorAll("[data-certificate]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      issuer: item.querySelector('[data-field="issuer"]').value.trim(),
      year: item.querySelector('[data-field="year"]').value.trim(),
      credentialUrl: item.querySelector('[data-field="credentialUrl"]').value.trim(),
      file: item.dataset.file || "",
      fileName: item.dataset.fileName || "",
      description: item.querySelector('[data-field="description"]').value.trim(),
    })),
    services: [...serviceList.querySelectorAll("[data-service]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      tag: item.querySelector('[data-field="tag"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
      meta: item.querySelector('[data-field="meta"]').value.trim(),
    })),
    projects: [...projectList.querySelectorAll("[data-project]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      category: item.querySelector('[data-field="category"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
      imageAlt: item.querySelector('[data-field="imageAlt"]').value.trim(),
      url: item.querySelector('[data-field="url"]').value.trim(),
      image: item.dataset.image || "",
    })),
    socials: [...socialList.querySelectorAll("[data-social]")].map((item) => ({
      label: item.querySelector('[data-field="label"]').value.trim(),
      url: item.querySelector('[data-field="url"]').value.trim(),
    })),
  };
}

function collectData() {
  return window.PortfolioStore.normalize(readFormData());
}

function markDirty() {
  showStatus("Ada perubahan yang belum disimpan.", "dirty");
}

function updateProfilePreview(imageData) {
  const image = profilePreview.querySelector("img");
  const monogram = profilePreview.querySelector(".preview-monogram");
  if (imageData) image.src = imageData;
  else image.removeAttribute("src");
  image.hidden = !imageData;
  monogram.hidden = Boolean(imageData);
}

function readBlob(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Gambar tidak dapat dibaca."));
    reader.readAsDataURL(blob);
  });
}

function canvasBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function compressImage(file) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Pilih file gambar yang valid.");
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error("Ukuran gambar asli maksimal 12 MB.");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();

    const scale = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Browser tidak dapat memproses gambar ini.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.86, 0.76, 0.66, 0.56]) {
      let blob = await canvasBlob(canvas, "image/webp", quality);
      if (!blob || !blob.type) throw new Error("Browser gagal memproses gambar.");
      if (blob.size <= 350 * 1024) return await readBlob(blob);
    }

    throw new Error("Gambar masih terlalu besar setelah dikompres. Coba gambar yang lebih kecil.");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function moveItem(button) {
  const item = button.closest("[data-experience], [data-education], [data-certificate], [data-project]");
  const list = item.parentElement;
  if (button.dataset.move === "up" && item.previousElementSibling) {
    list.insertBefore(item, item.previousElementSibling);
  } else if (button.dataset.move === "down" && item.nextElementSibling) {
    list.insertBefore(item.nextElementSibling, item);
  }
  updateItemNumbers(list);
  markDirty();
}

function updateItemNumbers(list) {
  const labels = {
    "hero-phrase-list": "JUDUL",
    "experience-list": "PENGALAMAN",
    "education-list": "PENDIDIKAN",
    "certificate-list": "SERTIFIKAT",
    "service-list": "LAYANAN",
    "project-list": "PROYEK",
    "social-list": "SOSIAL MEDIA",
  };
  const label = labels[list.id] || "ITEM";
  list.querySelectorAll(".repeat-item-header strong").forEach((heading, index) => {
    heading.textContent = `${label} ${(index + 1).toString().padStart(2, "0")}`;
  });
}

showLogin();
initializeSupabaseLogin();

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!backend.configured) return;
  const email = loginForm.elements.email.value.trim();
  const password = loginForm.elements.password.value;
  showLoginStatus("Sedang masuk…");
  try {
    const user = await backend.auth.signIn(email, password);
    if (!(await backend.isAdmin(user.id))) {
      await backend.auth.signOut();
      showLoginStatus("Akun ini belum diberi akses admin.", "error");
      return;
    }
    loginForm.elements.password.value = "";
    await showEditor(user);
  } catch (error) {
    console.error("Login admin gagal:", error);
    showLoginStatus(`Login gagal: ${error.message}`, "error");
    try {
      await backend.auth.signOut();
    } catch (signOutError) {
      console.error("Sesi gagal dibersihkan setelah login gagal:", signOutError);
    }
    showLogin();
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    await backend.auth.signOut();
    showLoginStatus("Anda telah keluar.", "success");
    showLogin();
  } catch (error) {
    console.error("Logout admin gagal:", error);
    showStatus(`Gagal keluar: ${error.message}`, "error");
  }
});

form.addEventListener("input", markDirty);

saveToastClose.addEventListener("click", dismissSaveToast);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!editorReady) {
    showStatus("Konten belum berhasil dimuat dari Supabase. Muat ulang halaman sebelum menyimpan.", "error");
    return;
  }
  showStatus("Menyimpan konten ke Supabase…");
  try {
    const result = await backend.saveContent(collectData(), draft);
    draft = result.content;
    let cacheWarning = "";
    try {
      window.PortfolioStore.save(draft);
    } catch (cacheError) {
      cacheWarning = " Konten sudah tersimpan di Supabase, tetapi cache browser gagal diperbarui.";
      console.error(cacheWarning, cacheError);
    }
    render(draft);
    showStatus(`Perubahan tersimpan di Supabase.${result.cleanupWarning}${cacheWarning}`, "success");
    showSaveToast(`Berhasil disimpan! Perubahan portofolio sudah tersimpan di Supabase.${result.cleanupWarning}${cacheWarning}`);
  } catch (error) {
    console.error("Perubahan tidak dapat disimpan:", error);
    showStatus(`Gagal menyimpan: ${error.message}`, "error");
  }
});

document.querySelector("#add-hero-phrase").addEventListener("click", () => {
  const current = [...heroPhraseList.querySelectorAll("[data-hero-phrase]")].length;
  if (current >= 10) {
    showStatus("Maksimal 10 teks judul.", "error");
    return;
  }
  const items = readFormData().heroPhrases;
  items.push({ lineOne: "", lineTwo: "" });
  renderHeroPhrases(items);
  markDirty();
  heroPhraseList.querySelector("[data-hero-phrase]:last-child [data-field='lineOne']").focus();
});

document.querySelector("#add-experience").addEventListener("click", () => {
  const current = [...experienceList.querySelectorAll("[data-experience]")].length;
  if (current >= 12) {
    showStatus("Maksimal 12 pengalaman.", "error");
    return;
  }
  const items = readFormData().experiences;
  items.push({ title: "", description: "" });
  renderExperiences(items);
  markDirty();
  experienceList.querySelector("[data-experience]:last-child [data-field='title']").focus();
});

document.querySelector("#add-education").addEventListener("click", () => {
  const current = [...educationList.querySelectorAll("[data-education]")].length;
  if (current >= 12) {
    showStatus("Maksimal 12 riwayat pendidikan.", "error");
    return;
  }
  const items = readFormData().educations;
  items.push({ institution: "", degree: "", period: "", description: "" });
  renderEducations(items);
  markDirty();
  educationList.querySelector("[data-education]:last-child [data-field='institution']").focus();
});

document.querySelector("#add-certificate").addEventListener("click", () => {
  const current = [...certificateList.querySelectorAll("[data-certificate]")].length;
  if (current >= 20) {
    showStatus("Maksimal 20 sertifikat.", "error");
    return;
  }
  const items = readFormData().certificates;
  items.push({ title: "", issuer: "", year: "", credentialUrl: "", file: "", fileName: "", description: "" });
  renderCertificates(items);
  markDirty();
  certificateList.querySelector("[data-certificate]:last-child [data-field='title']").focus();
});

document.querySelector("#add-service").addEventListener("click", () => {
  const current = [...serviceList.querySelectorAll("[data-service]")].length;
  if (current >= 6) {
    showStatus("Maksimal 6 layanan.", "error");
    return;
  }
  const items = readFormData().services;
  items.push({ tag: "", title: "", description: "", meta: "" });
  renderServices(items);
  markDirty();
  serviceList.querySelector("[data-service]:last-child [data-field='title']").focus();
});

document.querySelector("#add-project").addEventListener("click", () => {
  const current = [...projectList.querySelectorAll("[data-project]")].length;
  if (current >= 6) {
    showStatus("Maksimal 6 proyek.", "error");
    return;
  }
  const projects = readFormData().projects;
  projects.push({ title: "", category: "", description: "", image: "", url: "" });
  renderProjects(projects);
  markDirty();
  projectList.querySelector("[data-project]:last-child [data-field='title']").focus();
});

document.querySelector("#add-social").addEventListener("click", () => {
  const current = [...socialList.querySelectorAll("[data-social]")].length;
  if (current >= 10) {
    showStatus("Maksimal 10 sosial media.", "error");
    return;
  }
  const socials = readFormData().socials;
  socials.push({ label: "Instagram", url: "" });
  renderSocials(socials);
  markDirty();
  socialList.querySelector("[data-social]:last-child [data-field='url']").focus();
});

form.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (["hero-phrase", "experience", "education", "certificate", "service", "project", "social"].includes(button.dataset.remove)) {
    const item = button.closest(".repeat-item");
    const list = item.parentElement;
    item.remove();
    updateItemNumbers(list);
    markDirty();
  } else if (button.dataset.move) {
    moveItem(button);
  } else if (button.hasAttribute("data-remove-image")) {
    const card = button.closest("[data-project]");
    card.dataset.image = "";
    const preview = card.querySelector(".repeat-image-preview");
    preview.removeAttribute("src");
    preview.hidden = true;
    markDirty();
  } else if (button.hasAttribute("data-remove-certificate-file")) {
    const card = button.closest("[data-certificate]");
    card.dataset.file = "";
    card.dataset.fileName = "";
    const preview = card.querySelector(".repeat-image-preview");
    const badge = card.querySelector(".certificate-file-badge");
    preview.removeAttribute("src");
    preview.hidden = true;
    badge.hidden = true;
    badge.textContent = "";
    markDirty();
  }
});

document.querySelector("#profile-image").addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  showStatus("Mengoptimalkan foto profil…");
  try {
    profileImage = await compressImage(file);
    updateProfilePreview(profileImage);
    markDirty();
  } catch (error) {
    showStatus(error.message, "error");
  } finally {
    event.target.value = "";
  }
});

document.querySelector("#remove-profile-image").addEventListener("click", () => {
  profileImage = "";
  updateProfilePreview("");
  markDirty();
});

projectList.addEventListener("change", async (event) => {
  const input = event.target.closest("[data-project-image]");
  if (!input) return;
  const [file] = input.files;
  if (!file) return;
  showStatus("Mengoptimalkan gambar proyek…");
  try {
    const image = await compressImage(file);
    const card = input.closest("[data-project]");
    card.dataset.image = image;
    const preview = card.querySelector(".repeat-image-preview");
    preview.src = image;
    preview.hidden = false;
    markDirty();
  } catch (error) {
    showStatus(error.message, "error");
  } finally {
    input.value = "";
  }
});

certificateList.addEventListener("change", async (event) => {
  const input = event.target.closest("[data-certificate-file]");
  if (!input) return;
  const [file] = input.files;
  if (!file) return;
  const card = input.closest("[data-certificate]");
  const preview = card.querySelector(".repeat-image-preview");
  const badge = card.querySelector(".certificate-file-badge");
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

  showStatus(isPdf ? "Membaca file PDF sertifikat…" : "Mengoptimalkan gambar sertifikat…");
  try {
    if (isPdf) {
      const pdfData = await readPdfAsDataUrl(file);
      card.dataset.file = pdfData;
      card.dataset.fileName = file.name;
      preview.removeAttribute("src");
      preview.hidden = true;
      badge.textContent = `PDF: ${file.name}`;
      badge.hidden = false;
    } else {
      const imageData = await compressImage(file);
      card.dataset.file = imageData;
      card.dataset.fileName = file.name;
      preview.src = imageData;
      preview.hidden = false;
      badge.hidden = true;
      badge.textContent = "";
    }
    markDirty();
  } catch (error) {
    showStatus(error.message, "error");
  } finally {
    input.value = "";
  }
});

document.querySelector("#export-data").addEventListener("click", () => {
  try {
    const data = collectData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reifan-portfolio-backup.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showStatus("Cadangan berhasil diunduh.", "success");
  } catch (error) {
    showStatus(`Cadangan gagal dibuat: ${error.message}`, "error");
  }
});

document.querySelector("#import-data").addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  try {
    if (file.size > 6 * 1024 * 1024) {
      throw new Error("Ukuran file cadangan maksimal 6 MB.");
    }
    const parsed = JSON.parse(await file.text());
    draft = window.PortfolioStore.normalize(parsed);
    render(draft);
    markDirty();
    showStatus("Cadangan dimuat. Tekan Simpan perubahan untuk menerapkannya.", "dirty");
  } catch (error) {
    showStatus(`Cadangan tidak dapat dimuat: ${error.message}`, "error");
  } finally {
    event.target.value = "";
  }
});

document.querySelector("#reset-data").addEventListener("click", () => {
  if (!window.confirm("Kembalikan formulir ke konten bawaan? Perubahan tersimpan tidak akan dihapus sampai Anda menekan Simpan.")) {
    return;
  }
  draft = window.PortfolioStore.copyDefaults();
  render(draft);
  markDirty();
  showStatus("Konten bawaan dimuat ke formulir. Tekan Simpan perubahan untuk menerapkannya.", "dirty");
});

async function restoreSession() {
  if (!backend.configured) return;
  try {
    const session = await backend.auth.getSession();
    if (!session) return;
    if (!(await backend.isAdmin(session.user.id))) {
      await backend.auth.signOut();
      showLoginStatus("Akun ini belum diberi akses admin.", "error");
      return;
    }
    await showEditor(session.user);
  } catch (error) {
    console.error("Sesi admin gagal dipulihkan:", error);
    showLoginStatus(`Sesi admin gagal dipulihkan: ${error.message}`, "error");
  }
}

restoreSession();
