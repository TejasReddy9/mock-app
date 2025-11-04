// convertProjects.js
const fs = require('fs');
const jsonfilepath = './helpers/data/diy.json';
const area = 'Power BI';

const rawText = `

Unicorn Business Analysis

This project leverages Microsoft Power BI to conduct an in-depth analysis of unicorn companies—startups valued at over $1 billion. The solution integrates datasets covering funding rounds, valuations, sectors, geographies, and growth patterns. Through dynamic dashboards and interactive visualizations, users can explore investment trends, sectoral strengths, and global distribution of unicorns. Drill-down capabilities provide insights into individual companies, investor networks, and market shifts. The project supports stakeholders such as investors, policymakers, and entrepreneurs in identifying opportunities, assessing risks, and understanding the evolving startup ecosystem. It demonstrates the power of data visualization in driving strategic business insights.


Healthcare Data Driven Analytics

This project applies Microsoft Power BI to transform complex healthcare data into actionable insights for better decision-making. By integrating datasets on patient records, hospital performance, resource utilization, treatment outcomes, and cost analytics, the project builds intuitive dashboards that provide real-time visibility. Stakeholders can track key health indicators, identify trends, and address inefficiencies through interactive visualizations. The system supports doctors, administrators, and policymakers in making evidence-based decisions that enhance patient care, optimize resource allocation, and improve operational efficiency. Ultimately, the project demonstrates how data-driven insights can strengthen healthcare delivery and drive measurable improvements in public health outcomes.


Exhaustive Analysis of Indian Agriculture Sector Using Power BI

This project uses Microsoft Power BI to deliver a comprehensive analysis of India’s agricultural sector, a vital contributor to the economy and rural livelihood. By integrating datasets on crop production, rainfall, fertilizer usage, subsidies, and market trends, the project builds interactive dashboards that provide clear, data-driven insights. Users can drill down by crop, region, or timeframe to identify trends, challenges, and opportunities. The analysis supports policymakers, researchers, and agribusinesses in making informed decisions, improving resource allocation, and enhancing food security. It highlights how data visualization can drive sustainable growth in Indian agriculture.



`;

// Split into lines and clean whitespace
const lines = rawText
  .split('\n')
  .map((l) => l.trim())
  .filter(Boolean);

const projects = [];
for (let i = 0; i < lines.length; i += 2) {
  const projectName = lines[i];
  const projectDescription = lines[i + 1];

  projects.push({
    projectName,
    projectDescription,
    researchArea: area,
  });
}

fs.writeFileSync(jsonfilepath, JSON.stringify(projects, null, 2), 'utf8');
