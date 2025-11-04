// convertProjects.js
const fs = require("fs");
const jsonfilepath = "./helpers/data/faculty.json";

const rawText = `
  “Crop Image Classification Using Convolutional Neural Network” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Compiler Optimization Prediction with New Self-Improved Optimization Model” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Performance evaluation of electric discharge machining of titanium alloy‑a review” by Mr Rajusing Rathod from KJ College of Engineering and Management Research, Pune, Maharashtra.

  “Artificial Intelligence Approach for Terror Attacks Prediction Through Machine Learning” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Breaking the silence: Innovation in Wake word activation” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Advanced_adaptive_cruise_control_and_vehicle” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “A Novel Prediction Model for Compiler Optimization with Hybrid Meta-Heuristic Optimization Algorithm” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “ECU Diagnostics Validator Using CANUSB” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Wireless Sensor Network for Real Time Monitoring and Controlling of Railway Accidents” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “ECU Health Monitor Using CANUSB” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “A Review Paper on Monitoring Driver Distraction in Real Time using Computer Vision System” by Dr. Sagar Shinde from Nutan College of Engineering and Research, Pune, Maharashtra.

  “Deep Learning-based anomaly-onset aware remaining useful life estimation of bearings” by Prof. Pooja Kamat from Symbiosis Institute of Technology, Pune, Maharashtra.

  “Explainable AI for Multimodal Credibility Analysis: Case study of Online Beauty Health (Mis)- Information” by Prof. Pooja Kamat from Symbiosis Institute of Technology, Pune, Maharashtra.

  “Kids’ Emotion Recognition Using Various Deep Learning Models with Explainable AI” by Prof. Pooja Kamat from Symbiosis Institute of Technology, Pune, Maharashtra.

  “A review on remote health monitoring sensors and their filtering techniques” by Associate Prof. Mrs Veeramma Yatnalli from JSS Academy of Technical Education, Bengaluru.

  “Review on Multi Level Inverter Topologies and Control Strategies for Solar Power Conversion” by Associate Prof. Mrs Veeramma Yatnalli from JSS Academy of Technical Education, Bengaluru.

  “Design and Development of an Intelligent System for Pothole and Hump Identification on Roads” by Associate Prof. Mrs Veeramma Yatnalli from JSS Academy of Technical Education, Bengaluru.

  “Review of Inpainting Algorithms for Wireless Communication Application” by Associate Prof. Mrs Veeramma Yatnalli from JSS Academy of Technical Education, Bengaluru.

  "An Analysis of mental health of social-media users by unsupervised approach" by Asst Prof. Deepali Joshi from Vishwakarma Institute of Technology, Pune

  "Content Based Dynamic Texture Analysis and Synthesis Based on SPIHT with GPU" by Prof. Premanand Ghadekar from Vishwakarma Institute of Technology, Pune

  "Efficient Accordion DWT based Video Coding" by Prof. Premanand Ghadekar from Vishwakarma Institute of Technology, Pune

  "Non-Facial Video Spatiotemporal Forensic Analysis Using Deep Learning Techniques" by Prof. Premanand Ghadekar from Vishwakarma Institute of Technology, Pune

  "Low light and over exposed Image Enhancement using Weight Matrix Technique" by Prof. Premanand Ghadekar from Vishwakarma Institute of Technology, Pune
`;

// Split into lines and clean whitespace
const lines = rawText
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);
// console.log(lines);
const projects = [];
for (let i = 0; i < lines.length; i += 1) {
  const [leftPart, rightPart] = lines[i].split(/ by (?!.* by )/);
  const projectName = leftPart.trim().slice(1, -1);
  const [facultyName, university] = rightPart
    .split(/ from (?!.* from )/)
    .map((s) => s.trim());

  projects.push({
    projectName,
    facultyName,
    university,
  });
}

// Save JSON file
fs.writeFileSync(jsonfilepath, JSON.stringify(projects, null, 2), "utf8");
