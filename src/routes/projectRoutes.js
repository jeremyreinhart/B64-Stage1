const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const project = require("../controllers/projectControllers");

router.get("/", project.home);
router.get("/project", project.project);
router.get("/detail/:id", project.detailProject);

router.post("/project", upload.single("profile"), project.projectUpload);
router.get("/project/edit/:id", project.editCard);
router.post(
  "/project/edit/:id",
  upload.single("profile"),
  project.postEditCard
);
router.post("/project/delete/:id", project.deleteCard);

module.exports = router;
