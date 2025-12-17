const express = require("express");
const flash = require("express-flash");
const session = require("express-session");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const projectRoutes = require("./src/routes/projectRoutes");

const app = express();
const port = 3000;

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

app.use("/", authRoutes);
app.use("/", projectRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
