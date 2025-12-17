const db = require("../config/database");

function home(req, res) {
  res.render("home");
}

async function project(req, res) {
  const query = `SELECT * FROM project_list`;
  const result = await db.query(query);
  res.render("project", { result, message: req.flash("error") });
}

async function projectUpload(req, res) {
  const { projectName, startDate, endDate, description, technologies } =
    req.body;

  if (
    !projectName ||
    !startDate ||
    !endDate ||
    !description ||
    !technologies ||
    !req.file
  ) {
    req.flash("error", "Semua KOLOM wajib diisi");
    return res.redirect("/project");
  }

  const image = "/uploads/" + req.file.filename;

  await db.query(
    `INSERT INTO project_list
     (projectname,startdate,enddate,description,technologies,image)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [projectName, startDate, endDate, description, technologies, image]
  );

  res.redirect("/project");
}

async function detailProject(req, res) {
  const { id } = req.params;
  const query = `SELECT * FROM project_list WHERE id = $1`;
  const result = await db.query(query, [id]);
  if (result.rows.length === 0) return res.send("Project not found");
  res.render("detail", { result: result.rows[0] });
}

async function editCard(req, res) {
  const { id } = req.params;

  const query = "SELECT * FROM project_list WHERE id=$1";
  const result = await db.query(query, [id]);

  if (result.rows.length === 0) {
    return res.send("Project not found");
  }
  res.render("editCard", { project: result.rows[0] });
}

async function postEditCard(req, res) {
  const { id } = req.params;
  const { projectName, startDate, endDate, description, technologies, image } =
    req.body;

  if (req.file) {
    const image = "/uploads/" + req.file.filename;
    const query = `UPDATE project_list
         SET projectname=$1, startdate=$2, enddate=$3,
             description=$4, technologies=$5, image=$6
         WHERE id=$7`;
    const result = await db.query(query, [
      projectName,
      startDate,
      endDate,
      description,
      technologies,
      image,
      id,
    ]);
  } else {
    const query = `UPDATE project_list
         SET projectname=$1, startdate=$2, enddate=$3,
             description=$4, technologies=$5
         WHERE id=$6`;
    const result = await db.query(query, [
      projectName,
      startDate,
      endDate,
      description,
      technologies,
      id,
    ]);
  }
  res.redirect("/project");
}

async function deleteCard(req, res) {
  const { id } = req.params;

  const query = "DELETE FROM project_list WHERE id= $1";
  const result = await db.query(query, [id]);

  res.redirect("/project");
}

module.exports = {
  home,
  project,
  projectUpload,
  detailProject,
  editCard,
  postEditCard,
  deleteCard,
};
