var mongoose = require("mongoose");
var project = new mongoose.Schema({
  projectName: String,
  projectDescription: String,
  researchArea: String,
  university: String,
  projectMembers: [String],
  facultyName: String,
});

module.exports = mongoose.model("project", project);

// REC Governance Using AI
// Nirma University, Ahmedabad
// Students Name: Khush Shah, Vedant Thakore, Mann Raval, Vinit Prajapati
