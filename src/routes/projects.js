const express = require("express");
const router = express.Router();
const projectsController = require("../controllers/projectsController");

router.get("/", (req, res) => res.redirect("/user-login"));
router.get("/top-teams", projectsController.getTopTeams);
router.get("/diy-projects", projectsController.getDiyProjects);
router.get("/faculty-corner", projectsController.getFacultyCorner);

module.exports = router;
