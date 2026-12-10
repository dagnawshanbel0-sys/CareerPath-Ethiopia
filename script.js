"use strict";

// CareerPath Ethiopia: simple, transparent, interest-based guidance.

const careerForm = document.getElementById("careerForm");
const interestInput = document.getElementById("interest");
const educationInput = document.getElementById("education");
const resultsSection = document.getElementById("results");
const careerTitle = document.getElementById("careerTitle");
const careerDescription = document.getElementById("careerDescription");
const recommendedSkills = document.getElementById("recommendedSkills");
const recommendedJobs = document.getElementById("recommendedJobs");
const matchSummary = document.getElementById("matchSummary");
const resetButton = document.getElementById("resetButton");

const careers = {
  technology: {
    title: "Software Developer",
    description: "Your interest in technology may fit careers that involve building software, solving problems and creating digital products.",
    skills: ["JavaScript programming", "Python programming", "Database management", "Problem solving", "Web development"],
    jobs: ["Junior Web Developer", "Frontend Developer", "Backend Developer", "Software Developer"]
  },
  business: {
    title: "Business and Management Professional",
    description: "Your interest may fit business careers involving planning, communication, analysis and leadership.",
    skills: ["Business communication", "Financial literacy", "Leadership", "Project management", "Data analysis"],
    jobs: ["Business Analyst", "Project Assistant", "Business Administrator", "Marketing Officer"]
  },
  health: {
    title: "Healthcare Professional",
    description: "Your interest may fit health-related careers focused on patient care, public health and community well-being.",
    skills: ["Communication", "Critical thinking", "Teamwork", "Relevant health sciences", "Problem solving"],
    jobs: ["Public Health Assistant", "Medical Laboratory Professional", "Healthcare Administrator", "Health Program Assistant"]
  },
  engineering: {
    title: "Engineering Professional",
    description: "Your interest may fit engineering careers involving technical thinking, design and practical problem solving.",
    skills: ["Mathematics", "Technical drawing", "Analytical thinking", "Problem solving", "Technical design"],
    jobs: ["Civil Engineering Assistant", "Electrical Engineering Assistant", "Mechanical Engineering Assistant", "Engineering Technician"]
  },
  education: {
    title: "Education Professional",
    description: "Your interest may fit careers involving teaching, sharing knowledge and helping others learn.",
    skills: ["Communication", "Leadership", "Presentation", "Research", "Critical thinking"],
    jobs: ["Teacher", "Academic Assistant", "Educational Coordinator", "Training Officer"]
  },
  agriculture: {
    title: "Agricultural Professional",
    description: "Your interest may fit careers that support farmers, improve production and contribute to food systems.",
    skills: ["Agricultural knowledge", "Research", "Problem solving", "Data analysis", "Communication"],
    jobs: ["Agricultural Officer", "Agricultural Research Assistant", "Farm Supervisor", "Agribusiness Assistant"]
  },
  design: {
    title: "UI/UX and Creative Design Professional",
    description: "Your interest may fit creative careers involving visual communication, design thinking and digital experiences.",
    skills: ["Creativity", "Visual communication", "Design thinking", "Prototyping", "User research"],
    jobs: ["UI Designer", "UX Designer", "Graphic Designer", "Web Designer"]
  }
};

function addListItems(listElement, items) {
  listElement.replaceChildren();
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    listElement.appendChild(listItem);
  });
}

function displayRecommendation(career, selectedSkills, education) {
  careerTitle.textContent = career.title;
  careerDescription.textContent =
    career.description + " Education level selected: " + education.replaceAll("-", " ");

  addListItems(recommendedSkills, career.skills);
  addListItems(recommendedJobs, career.jobs);

  matchSummary.textContent =
    `${selectedSkills.length} skill(s) selected · Interest-based suggestion`;

  resultsSection.classList.remove("hidden");
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

careerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const interest = interestInput.value;
  const selectedSkills = Array.from(
    document.querySelectorAll('input[name="skills"]:checked')
  ).map((skill) => skill.value);
  const education = educationInput.value;

  if (!interest || !education) {
    alert("Please complete all required fields.");
    return;
  }

  if (selectedSkills.length === 0) {
    alert("Please select at least one skill.");
    return;
  }

  const career = careers[interest];
  if (!career) {
    alert("Please select a valid career interest.");
    return;
  }

  displayRecommendation(career, selectedSkills, education);
});

resetButton.addEventListener("click", () => {
  careerForm.reset();
  resultsSection.classList.add("hidden");
  careerForm.scrollIntoView({ behavior: "smooth", block: "center" });
});

console.log("CareerPath Ethiopia is running successfully!");
