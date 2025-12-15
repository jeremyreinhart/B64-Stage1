const express = require("express");
const { Pool } = require("pg");
const multer = require("multer");
require("dotenv").config();

const app = express();
const port = 3000;

const db = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DATABASE,
  max: 20,
});

const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: fileStorage });

app.set("view engine", "hbs");
app.set("views", "src/views");

app.use("/assets", express.static("src/assets"));
app.use("/uploads", express.static("uploads"));

app.get("/", home);
app.get("/project", project);
app.get("/detail/:id", detailProject);

app.post("/project", upload.single("profile"), projectUpload);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

async function projectUpload(req, res) {
  const { projectName, startDate, endDate, description, technologies } =
    req.body;
  const image = "/uploads/" + req.file.filename;
  const query = `INSERT INTO project_list (projectname,startdate,enddate,description,technologies,image) VALUES ($1,$2,$3,$4,$5,$6)`;
  const result = await db.query(query, [
    projectName,
    startDate,
    endDate,
    description,
    technologies,
    image,
  ]);
  res.redirect("/project");
}

function home(req, res) {
  res.render("home");
}

async function project(req, res) {
  const query = `SELECT * FROM project_list`;
  const result = await db.query(query);
  res.render("project", { result });
}

async function detailProject(req, res) {
  const { id } = req.params;
  const query = `SELECT * FROM project_list WHERE id = $1`;
  const result = await db.query(query, [id]);
  if (result.rows.length === 0) return res.send("Project not found");
  res.render("detail", { result: result.rows[0] });
}
