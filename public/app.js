import { fetchModel } from "./lib/fetchModelData.js";

const userListEl = document.getElementById("user-list");
const userDetailEl = document.getElementById("user-detail");
const userPhotosEl = document.getElementById("user-photos");

async function loadUsers() {
  userListEl.innerHTML = "<li>Loading...</li>";
  try {
    const users = await fetchModel("user/list");
    userListEl.innerHTML = "";
    users.forEach((u) => {
      const li = document.createElement("li");
      li.textContent = `${u.first_name} ${u.last_name}`;
      li.dataset.id = u._id;
      li.addEventListener("click", () => selectUser(u._id));
      userListEl.appendChild(li);
    });
  } catch (err) {
    userListEl.innerHTML = "<li>Error loading users</li>";
  }
}

async function selectUser(id) {
  // Highlight selected
  [...userListEl.children].forEach((li) =>
    li.classList.toggle("selected", li.dataset.id === id)
  );

  userDetailEl.innerHTML = "<h3>Loading user...</h3>";
  userPhotosEl.innerHTML = "";
  try {
    const user = await fetchModel(`user/${id}`);
    renderUserDetail(user);
    const photos = await fetchModel(`photo/photosOfUser/${id}`);
    renderPhotos(photos);
  } catch (err) {
    userDetailEl.innerHTML = `<div class="error">${err.message}</div>`;
  }
}

function renderUserDetail(user) {
  userDetailEl.innerHTML = `
    <h2>${user.first_name} ${user.last_name}</h2>
    <div><strong>Location:</strong> ${user.location || ""}</div>
    <div><strong>Occupation:</strong> ${user.occupation || ""}</div>
    <div style="margin-top:8px">${user.description || ""}</div>
  `;
}

function renderPhotos(photos) {
  if (!photos || photos.length === 0) {
    userPhotosEl.innerHTML = "<h3>No photos</h3>";
    return;
  }
  userPhotosEl.innerHTML = "<h3>Photos</h3>";
  const grid = document.createElement("div");
  grid.className = "photo-grid";
  photos.forEach((p) => {
    const card = document.createElement("div");
    card.className = "photo";
    const img = document.createElement("img");
    // Photo files likely live under /images in original project; fallback to placeholder
    img.src = `/images/${p.file_name}`;
    img.onerror = () => {
      img.src =
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#666">No image</text></svg>';
    };
    card.appendChild(img);
    const meta = document.createElement("div");
    meta.innerHTML = `<div style="font-size:13px;margin-top:6px">${new Date(
      p.date_time
    ).toLocaleString()}</div>`;
    card.appendChild(meta);

    if (p.comments && p.comments.length) {
      const cwrap = document.createElement("div");
      p.comments.forEach((c) => {
        const cdiv = document.createElement("div");
        cdiv.className = "comment";
        const author = c.user
          ? `${c.user.first_name} ${c.user.last_name}`
          : "Unknown";
        cdiv.innerHTML = `<strong>${author}</strong>: ${escapeHtml(c.comment)}`;
        cwrap.appendChild(cdiv);
      });
      card.appendChild(cwrap);
    }

    grid.appendChild(card);
  });
  userPhotosEl.appendChild(grid);
}

function escapeHtml(s) {
  if (!s) return "";
  return s.replace(/[&<>\"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}

// Init
loadUsers();

// Optional: click first user when list loads
userListEl.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li && li.dataset.id) selectUser(li.dataset.id);
});
