const bcrypt = require("bcrypt");
const saltRounds = 10;
const db = require("../config/database");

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

module.exports = {
  register,
  handleRegister,
  login,
  handleLogin,
  handleLogout,
};
