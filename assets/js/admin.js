const form = document.querySelector("#admin-form");
const statusMessage = document.querySelector("#admin-status");
const loginPanel = document.querySelector("#login-panel");
const loginForm = document.querySelector("#admin-login-form");
const loginStatus = document.querySelector("#login-status");
const setupRequired = document.querySelector("#backend-setup-required");
const logoutButton = document.querySelector("#logout-button");
const experienceList = document.querySelector("#experience-list");
const projectList = document.querySelector("#project-list");
const profilePreview = document.querySelector("#profile-preview");
const demoCredentials = window.PORTFOLIO_DEMO_CREDENTIALS;
let profileImage = "";
let draft;
let initialLoadError = "";

function showStatus(message, state) {
  statusMessage.textContent = message;
  statusMessage.dataset.state = state || "";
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
    "Login demo untuk mengelola konten portofolio di browser ini.";
}

function showEditor() {
  loginPanel.hidden = true;
  form.hidden = false;
  statusMessage.hidden = false;
  logoutButton.hidden = false;
  document.querySelector(".admin-intro h1").innerHTML = "Kelola portofolio<span>.</span>";
  document.querySelector(".admin-intro > p:last-child").textContent =
    `Login sebagai ${demoCredentials.username}. Mode demo: data tersimpan di browser ini.`;
  initialLoadError = "";
  try {
    draft = window.PortfolioStore.load();
  } catch (error) {
    draft = window.PortfolioStore.copyDefaults();
    initialLoadError = error.message;
  }
  render(draft);
  showStatus(
    initialLoadError
      ? `Data tersimpan bermasalah: ${initialLoadError} Data bawaan dimuat; simpan untuk memperbaikinya.`
      : "Perubahan belum disimpan",
    initialLoadError ? "error" : "",
  );
}

function initializeDemoLogin() {
  const credentialsAreSet =
    demoCredentials &&
    typeof demoCredentials.username === "string" &&
    typeof demoCredentials.password === "string" &&
    demoCredentials.username.length > 0 &&
    demoCredentials.password.length > 0;
  setupRequired.hidden = Boolean(credentialsAreSet);
  loginForm.hidden = !credentialsAreSet;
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

function renderProfile(data) {
  form.elements.name.value = data.name;
  form.elements.role.value = data.role;
  form.elements.email.value = data.email;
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

function render(data) {
  renderProfile(data);
  renderExperiences(data.experiences);
  renderProjects(data.projects);
}

function readFormData() {
  return {
    name: form.elements.name.value.trim(),
    role: form.elements.role.value.trim(),
    email: form.elements.email.value.trim(),
    bioFirst: form.elements.bioFirst.value.trim(),
    bioSecond: form.elements.bioSecond.value.trim(),
    profileImage,
    profileImageAlt: form.elements.profileImageAlt.value.trim(),
    experiences: [...experienceList.querySelectorAll("[data-experience]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
    })),
    projects: [...projectList.querySelectorAll("[data-project]")].map((item) => ({
      title: item.querySelector('[data-field="title"]').value.trim(),
      category: item.querySelector('[data-field="category"]').value.trim(),
      description: item.querySelector('[data-field="description"]').value.trim(),
      imageAlt: item.querySelector('[data-field="imageAlt"]').value.trim(),
      url: item.querySelector('[data-field="url"]').value.trim(),
      image: item.dataset.image || "",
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
  const item = button.closest("[data-experience], [data-project]");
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
  const label = list.id === "experience-list" ? "PENGALAMAN" : "PROYEK";
  list.querySelectorAll(".repeat-item-header strong").forEach((heading, index) => {
    heading.textContent = `${label} ${(index + 1).toString().padStart(2, "0")}`;
  });
}

showLogin();
initializeDemoLogin();

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!demoCredentials) return;
  const username = loginForm.elements.username.value.trim();
  const password = loginForm.elements.password.value;
  showLoginStatus("Sedang memeriksa login…");
  if (
    username.toLowerCase() !== demoCredentials.username.toLowerCase() ||
    password !== demoCredentials.password
  ) {
    showLoginStatus("Username atau password salah.", "error");
    return;
  }
  loginForm.elements.password.value = "";
  showEditor();
});

logoutButton.addEventListener("click", () => {
  showLoginStatus("Anda telah keluar.", "success");
  showLogin();
});

form.addEventListener("input", markDirty);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    draft = window.PortfolioStore.save(collectData());
    render(draft);
    showStatus("Perubahan tersimpan di browser ini.", "success");
  } catch (error) {
    console.error("Perubahan tidak dapat disimpan:", error);
    showStatus(`Gagal menyimpan: ${error.message}`, "error");
  }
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

form.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.remove === "experience" || button.dataset.remove === "project") {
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
