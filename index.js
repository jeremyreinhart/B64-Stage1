const express = require("express");
const { Pool } = require("pg");
const multer = require("multer");
const bcrypt = require("bcrypt");
const saltRounds = 10;
const flash = require("express-flash");
const session = require("express-session");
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

app.use(express.urlencoded({ extended: false }));
app.use("/assets", express.static("src/assets"));
app.use("/uploads", express.static("uploads"));
app.use(
  session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(flash());

app.use((req, res, next) => {
  res.locals.userName = req.session.user?.name;
  next();
});

app.get("/", home);
app.get("/project", project);
app.get("/detail/:id", detailProject);
app.get("/logout", handleLogout);

app.get("/login", login);
app.post("/login", handleLogin);

app.get("/register", register);
app.post("/register", handleRegister);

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

function register(req, res) {
  res.render("register", { message: req.flash("error") });
}

async function handleRegister(req, res) {
  let { name, email, password } = req.body;

  const checkEmail = await db.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);

  if (checkEmail.rows.length > 0) {
    req.flash("error", "email sudah terdaftar");
    return res.redirect("/register");
  }

  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const query = `INSERT INTO users (email,password,name) VALUES ($1,$2,$3)`;
  const result = await db.query(query, [email, hashedPassword, name]);

  res.redirect("/login");
}

function login(req, res) {
  res.render("login", { message: req.flash("error") });
}

async function handleLogin(req, res) {
  const { email, password } = req.body;

  const isRegistered = await db.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);

  const isMatch = await bcrypt.compare(password, isRegistered.rows[0].password);
  if (!isMatch) {
    req.flash("error", "password salah");
    return res.redirect("/login");
  }

  req.session.user = {
    name: isRegistered.rows[0].name,
  };

  res.redirect("/");
}

function handleLogout(req, res) {
  req.session.destroy(() => {
    res.redirect("/login");
  });
}
