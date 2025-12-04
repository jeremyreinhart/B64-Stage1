function home() {
  window.location.href = "index.html";
}

function project() {
  window.location.href = "project.html";
}

function contact() {
  window.location.href = "contactMe.html";
}

document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const projectName = document.getElementById("projectName").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const description = document.getElementById("textArea").value;
  const image = document.getElementById("inputGroupFile01").files[0];

  const techSelected = [];
  if (document.getElementById("nodejs").checked) techSelected.push("Node Js");
  if (document.getElementById("reactjs").checked) techSelected.push("React Js");
  if (document.getElementById("nextjs").checked) techSelected.push("Next Js");
  if (document.getElementById("typescript").checked)
    techSelected.push("TypeScript");

  console.log("📌 Form Result:");
  console.log("Project Name:", projectName);
  console.log("Start Date:", startDate);
  console.log("End Date:", endDate);
  console.log("Description:", description);
  console.log("Technologies:", techSelected.join(", "));
  console.log("Image:", image ? image.name : "No file uploaded");

  alert("Data berhasil di kirim");

  document.querySelector("form").reset();
});
