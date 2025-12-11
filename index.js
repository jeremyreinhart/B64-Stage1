const express = require("express");
const app = express();
const port = 3000;

app.set("view engine", "hbs");
app.set("views", "src/views");

app.use("/assets", express.static("src/assets"));

app.get("/", home);
app.get("/project", project);
app.get("/detail/:id", detailProject);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

let datas = [
  {
    id: 1,
    projectName: "TodoList",
    description:
      "A to-do list is a list of tasks or activities that need to be completed. It serves as a tool for organizing, prioritizing, and tracking daily, weekly, or long-term tasks to improve focus, organization, and productivity. Literally, it means 'to-do list' (to-do = something that must be done, list = a list) and can be created manually (in a notebook) or digitally (in an app) for individuals or teams.",
    startDate: "01/12/2025",
    endDate: "15/12/2025",
    technologies: "ReactJs,NodeJs",
    image: "/assets/img/TodoList.jpg",
  },
  {
    id: 2,
    projectName: "Dumbways",
    description:
      "Belajar coding jadi lebih seru! Sekarang DumbWays bekerja sama dengan Web Programming UNPAS (WPU) untuk menghadirkan materi eksklusif yang dirancang langsung oleh Sandhika Galih. Pastikan kamu tidak ketinggalan pengalaman belajar yang fun dan praktis! 🚀",
    startDate: "05/12/2025",
    endDate: "25/12/2025",
    technologies: "NextJs,NodeJs",
    image: "/assets/img/dumbways.jpg",
  },
];

function home(req, res) {
  res.render("home");
}

function project(req, res) {
  res.render("project", { datas });
}

function detailProject(req, res) {
  let { id } = req.params;

  let result = datas.find((e) => e.id == id);
  console.log(result);

  res.render("detail", { result });
}
