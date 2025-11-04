# Developing Mock-up Environment | Complete Guide

Mock-up application is a prototype of the target application. Usually created using HTML, Nodejs, Java and MongoDB as backend. It is a web application intended to imitate those applications which are to be automated as per the business process. These mock-ups serve as a medium to interact in the development UiPath automation environment and build the exact same automation which can be achieved from interacting with the original target applications.

For the business cases involving the target applications which doesn’t have a development/test counterpart, automating in the development environment would be a challenge because the application doesn’t exist in that environment. To circumvent this, we can mock the application and build the similar functioning test application, which doesn’t necessary look the same as the main application. And this test/mock application can be used in the development environment to perform the UI Automation and build processes.

## ![alt text](image.png)

### Access Matrix

1. AWS Account
2. Redmine Account

---

### Pre-requisite insallation

Check through these Powershell commands if Nodejs is installed.

```
node -–version
v24.11.0
```

```
npm --version
11.6.2
```

---

### Initialize the new project folder

```
mkdir mock-app
cd mock-app
npm init -y
```

---

### Install dependencies

```
npm install express ejs dotenv mongoose body-parser
npm install --save-dev nodemon
```

---

### Generate Scaffolding

```
npx express-generator src --view=ejs
cd src
npm install
```

---

### Create .env file with environment variables inside src

```
PORT=3023
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.kmzdxwf.mongodb.net/mock-demo?appName=Cluster0
NODE_ENV=development
MONGO_USER=XXXXX
MONGO_PWD=XXXXX
HOST=localhost
```

---

### Create a .env file in project root

```
PORT=3023
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/mockdb
NODE_ENV=development
```

---

### Load environment variables in app.js

```
require('dotenv').config();
```

---

### Create connection to MongoDB in app.js

```
const mongoose = require('mongoose');

uri = process.env.MONGO_URI;
conn_str = uri
  .replace("<user>", encodeURIComponent(process.env.MONGO_USER))
  .replace("<password>", encodeURIComponent(process.env.MONGO_PWD));
mongoose.connect(conn_str);
mongoose.set("debug", (collectionName, method, query, doc) => {
  console.log(`${collectionName}.${method}`, JSON.stringify(query), doc);
});

const connection = mongoose.connection;
connection.once("open", function () {
  console.log("Connection established successfully to ", process.env.MONGO_URI);
});
```

---

### Create Models for the database in models folder

```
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
```

### Insert test data fromatted to json, then into mongodb with helper functions

- First create a formatter in ./helpers/formatters which outputs the correct format data in ./helpers/data as per the model.
- Now insert these into the mongodb database collection with helper function created in ./helpers/db

### Create Controllers for mediating between views and models for the data flow, lets create three functions for the use case.

```
const projectModel = require("../models/project");

exports.getTopTeams = async (req, res) => {
  const topTeams = await projectModel.find({
    projectMembers: { $not: { $size: 0 } },
  });
  res.render("top-teams", { topTeams });
};

exports.getDiyProjects = async (req, res) => {
  const diyProjects = await projectModel.find({
    projectDescription: { $not: { $size: 0 } },
  });
  res.render("diy-projects", { diyProjects });
};

exports.getFacultyCorner = async (req, res) => {
  const facultyProjects = await projectModel.find({
    facultyName: { $not: { $size: 0 } },
  });
  res.render("faculty-corner", { facultyProjects });
};
```

### Create Router to route the incoming URL requests to the correct controller and action, acting as the application's initial point of contact.

```
const express = require("express");
const router = express.Router();
const projectsController = require("../controllers/projectsController");

router.get("/", (req, res) => res.redirect("/user-login"));
router.get("/top-teams", projectsController.getTopTeams);
router.get("/diy-projects", projectsController.getDiyProjects);
router.get("/faculty-corner", projectsController.getFacultyCorner);

module.exports = router;
```

### Create Views corresponding to each target page.
