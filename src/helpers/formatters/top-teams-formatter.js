// convertProjects.js
const fs = require("fs");
const jsonfilepath = "./helpers/data/top-teams.json";

const rawText = `
REC Governance Using AI
Nirma University, Ahmedabad
Students Name: Khush Shah, Vedant Thakore, Mann Raval, Vinit Prajapati
Plant disease detection
Nitte Meenakshi Institute of Technology, Bengaluru
Students Name: Abhishek Mauriya, DVS Chandrasekhar, Kaustubh Balaji, Suraj G, Aniketh Bharadwaj
Lane detection for Autonomous cars
Vishwakarma Institute of Technology, Pune
Students Name: Abhishek Mauriya, DVS Chandrasekhar, Kaustubh Balaji, Suraj G, Aniketh Bharadwaj
Fruit harvesting using robotic vision
Symbiosis Institute of Technology, Pune
Students Name: Lisanne Dlima, Tejas Shirgaonkar, Harsh Chandekar
Modified approach to bus transportation system
Vishwakarma Institute of Technology, Pune
Students Name: Arunav Chandra, Atharva , Atharva Mugalikar, Sukhpreet Bhatti, Gargee Athalye
Sign board detection and driving assistance
Army Institute of Technology, Pune
Students Name: Munukoti Likhit, Ambati Maneesha
Forest fire detection
Marwadi University, Rajkot
Student Name: Hitesh Kriplani
Language conversion to sign/text for impaired people
MIT Academy of Engineering, Alandi, Pune
Students Name: Pranav Pramod Unkule, Sanchit Shashank Agarkar, Pratik Nilesh Saurkar, Chatak Vitthal Shinde
Voice conversational AI Assistant
Vishwakarma Institute of Technology, Pune
Student Name: Zoya Jamadar
Accident Detector
SRM University, Amaravati (AP)
Students Name: G Krishna Sai, V Chandra Sekhar, B Hemanth Manikanta,T Sricharan, Ch Hari Prasad
Crime detection on custom data by using YOLO model
SRM University, Amaravati (AP)
Students Name: Akanksha Kailash Patil, Vishal Kumar Singh, Jayesh Jethy, M.G.Sai Srinivas, Shivam Tiwari
FeedIn to diminish hunger
Vishwakarma Institute of Technology, Pune
Students Name: Omkar Nitin Bhosale, Vinay Ankush Aher, RakeshKumar Visave, Samarth Usture, Harsh Said
AI based voice translator
JSS academy of technical education, Bangalore
Students Name: Tarun G V, Sumukh A, Vijay M, Tushar M S
Depression Detection
National Institute of technology, Bangalore
Students Name: Akshat Raj Singh, Abhay Kumar
Smart Robot Vacuum Cleaner (Smart Mop Rob)
JSS academy of technical education, Bangalore
Students Name: Sumanth Rao C S, Shankar Singh C, M Balasubramanian, Pratik Shrikant Rao
Kisan App for farmers
Welingkar Institute of management development and research, Mumbai
Students Name: Prince Chaudhary, Anshdha Jain
Scribee: Your speech companion
MIT World Peace University, Pune
Students Name: Mustafa Poonawala, Atharva Sonawane, Animesh Kumar, Mokshit Lodha, Kruti Karia
Hybrid Electric Vehicle
Jayawantrao Sawant College of Engineering, Pune
Student Name: Prathamesh Nitin Choudhary
Supply Chain Management for Agriculture
Symbiosis Institute of Technology, Pune
Student Name: Abhay Mishra, Akshay Kushawaha, Mudit Garg, Pratham Pandey
`;

// Split into lines and clean whitespace
const lines = rawText
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

const projects = [];
for (let i = 0; i < lines.length; i += 3) {
  const projectName = lines[i];
  const university = lines[i + 1];
  const memberLine = lines[i + 2];

  const membersText = memberLine.replace(/Students? Name:\s*/i, "");
  const members = membersText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  projects.push({
    projectName,
    university,
    projectMembers: members,
  });
}

// Save JSON file
fs.writeFileSync(jsonfilepath, JSON.stringify(projects, null, 2), "utf8");
