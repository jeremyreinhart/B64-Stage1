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

function renderCards() {
  const container = document.getElementById("cardContainer");
  container.innerHTML = "";

  cards.forEach((card) => {
    const div = document.createElement("div");
    div.classList.add("card-shadow");

    div.innerHTML = `
      <img src="${card.image}" class="image-card" alt="Project Image">
      <div class="card-body">
        <h5 class="card-title">${card.projectName}</h5>
        <p class="text-muted"><strong>${card.startDate}</strong> - <strong>${
      card.endDate
    }</strong></p>
        <p class="card-text">${card.description}</p>
        <p><strong>Tech:</strong> ${card.tech.join(", ")}</p>
        <a href="detailCard.html?id=${
          card.id
        }" class="btn btn-primary mt-2">Detail</a>
      </div>
    `;

    container.appendChild(div);
  });
}

renderCards();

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

  if (!projectName || !startDate || !endDate || !description || !imageFile) {
    alert("Semua kolom wajib diisi!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const imageBase64 = event.target.result;

    const newCard = {
      id: cards.length + 1,
      projectName,
      startDate,
      endDate,
      description,
      tech: techSelected,
      image: imageBase64,
    };

    cards.push(newCard);
    localStorage.setItem("cards", JSON.stringify(cards));

    renderCards();
    alert("Data berhasil ditambahkan!");
    document.getElementById("myForm").reset();
  };

  reader.readAsDataURL(imageFile);
});
