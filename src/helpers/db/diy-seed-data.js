/**
 * seedProjects.js
 * Insert project data into Cluster0 > mock-demo > projects
 */
require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const jsonfilepath = './helpers/data/diy.json';
const preuploadCleanup = false;

// 🧠 Replace <user> and <password> with your actual MongoDB Atlas credentials

// Mongodb integration
uri = process.env.MONGO_URI;
conn_str = uri
  .replace('<user>', encodeURIComponent(process.env.MONGO_USER))
  .replace('<password>', encodeURIComponent(process.env.MONGO_PWD));

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(conn_str);
    console.log('Connected to Cluster0 > mock-demo');

    // Load local JSON file
    const projects = JSON.parse(fs.readFileSync(jsonfilepath, 'utf8'));
    console.log(`Loaded ${projects.length} projects from file`);

    // Define schema + model
    const projectSchema = new mongoose.Schema({
      projectName: String,
      projectDescription: String,
      researchArea: String,
    });

    const Project = mongoose.model('Project', projectSchema, 'projects');

    if (preuploadCleanup) {
      // comment out when not deleting
      const result = await Project.deleteMany({
        projectDescription: { $exists: true, $ne: '' },
      });
      console.log(
        `Deleted ${result.deletedCount} documents with projectDescription array.`
      );
    }

    // Insert all records
    await Project.insertMany(projects);
    console.log(`Inserted ${projects.length} records successfully!`);
  } catch (err) {
    console.error('❌ Error seeding data:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run seeder
seed();
