function home() {
  window.location.href = "../html/index.html";
}

function project() {
  window.location.href = "../html/project.html";
}

function contact() {
  window.location.href = "../html/contactMe.html";
}

let cards = JSON.parse(localStorage.getItem("cards")) || [];
let editId = null;

function renderCards() {
  const container = document.getElementById("cardContainer");

  const cardProjects = cards
    .map(
      (card) => `
      <div class="card-shadow">
        <img src="${card.image}" class="image-card" alt="Project Image">
        <div class="card-body">
          <h5 class="card-title">${card.projectName}</h5>
          <p class="text-muted"><strong>${card.startDate}</strong> - <strong>${
        card.endDate
      }</strong></p>
          <p class="card-text">${card.description}</p>
          <p><strong>Tech:</strong> ${card.tech.join(", ")}</p>

          <div class="d-flex gap-2 mt-2">
            <a href="detailCard.html?id=${
              card.id
            }" class="btn btn-primary">Detail</a>
            <button onclick="editCard(${
              card.id
            })" class="btn btn-warning">Edit</button>
            <button onclick="deleteCard(${
              card.id
            })" class="btn btn-danger">Delete</button>
          </div>
        </div>
      </div>
      `
    )
    .join("");

  container.innerHTML = cardProjects;
}

renderCards();

// Fungsi Edit Card
function editCard(id) {
  const card = cards.find((c) => c.id === id);
  if (!card) return;

  editId = id;

  document.getElementById("projectName").value = card.projectName;
  document.getElementById("startDate").value = card.startDate;
  document.getElementById("endDate").value = card.endDate;
  document.getElementById("textArea").value = card.description;

  document.getElementById("nodejs").checked = card.tech.includes("Node Js");
  document.getElementById("reactjs").checked = card.tech.includes("React Js");
  document.getElementById("nextjs").checked = card.tech.includes("Next Js");
  document.getElementById("typescript").checked =
    card.tech.includes("TypeScript");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Fungsi Delete Card
function deleteCard(id) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;

  cards = cards.filter((c) => c.id !== id);

  localStorage.setItem("cards", JSON.stringify(cards));
  renderCards();
}

document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const projectName = document.getElementById("projectName").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const description = document.getElementById("textArea").value;
  const imageFile = document.getElementById("inputGroupFile01").files[0];

  const techSelected = [];
  if (document.getElementById("nodejs").checked) techSelected.push("Node Js");
  if (document.getElementById("reactjs").checked) techSelected.push("React Js");
  if (document.getElementById("nextjs").checked) techSelected.push("Next Js");
  if (document.getElementById("typescript").checked)
    techSelected.push("TypeScript");

  if (
    !projectName ||
    !startDate ||
    !endDate ||
    !description ||
    (!imageFile && editId === null)
  ) {
    alert("Semua kolom wajib diisi!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const imageBase64 = imageFile
      ? event.target.result
      : cards.find((c) => c.id === editId).image;

    const cardProject = {
      id: editId ? editId : Date.now(),
      projectName,
      startDate,
      endDate,
      description,
      tech: techSelected,
      image: imageBase64,
    };

    if (editId) {
      cards = cards.map((c) => (c.id === editId ? cardProject : c));
      editId = null;
      alert("Project berhasil diperbarui!");
    } else {
      cards.push(cardProject);
      alert("Project berhasil ditambahkan!");
    }

    localStorage.setItem("cards", JSON.stringify(cards));
    renderCards();
    document.getElementById("myForm").reset();
  };

  if (imageFile) reader.readAsDataURL(imageFile);
  else reader.onload();
});
