const projectModel = require('../models/project');

exports.getTopTeams = async (req, res) => {
  const topTeams = await projectModel.find({
    projectMembers: { $exists: true },
  });
  res.render('top-teams', { topTeams });
};

exports.getDiyProjects = async (req, res) => {
  const diyProjects = await projectModel.find({
    projectDescription: { $exists: true },
  });

  const researchAreas = [
    ...new Set(diyProjects.map((p) => p.researchArea).filter(Boolean)),
  ];

  const projectsByArea = {};
  researchAreas.forEach((area) => {
    projectsByArea[area] = diyProjects.filter((p) => p.researchArea === area);
  });
  res.render('diy-projects', { diyProjects, researchAreas, projectsByArea });
  // res.render('diy-projects', { diyProjects });
};

exports.getFacultyCorner = async (req, res) => {
  const facultyProjects = await projectModel.find({
    facultyName: { $exists: true },
  });
  res.render('faculty-corner', { facultyProjects });
};
