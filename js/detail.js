const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const cards = JSON.parse(localStorage.getItem("cards")) || [];
const card = cards.find((c) => c.id == id);

if (!card) {
  document.getElementById("detailContainer").innerHTML =
    "<h3>Data tidak ditemukan!</h3>";
} else {
  document.getElementById("detailContainer").innerHTML = `
  <h2 class="name-project">${card.projectName}</h2>
  <div class="container">
  <div class="page-detail">
    <img src="${card.image}" class="image-detail">
    <div class="date-tech">
    <p><strong>Duration</strong></p>
    <p>📅 ${card.startDate} sampai ${card.endDate}</p>
    <p><strong> Technologies</strong> </p>
    <p>💻 ${card.tech.join(", ")}</p>
    </div>
    </div>
    <p class="desc">${card.description}</p>
    <a href="project.html" class="btn btn-secondary back">Kembali</a>
    </div>
  `;
}
