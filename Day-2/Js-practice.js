// Welcome message
const welcome = () => {
  console.log("welcome to day 2");
};
welcome();

// Template literal
let user = "Job Seeker";
console.log(`Hello ${user}`);

// Destructuring
const job = { title: "Frontend Development", salary: 50000 };
const { title } = job;
console.log(title);

// Spread operator
const jobs = ["IT", "Sales", "Marketing"];
const everyjob = [...jobs, "Finance"];
console.log(everyjob);

// Job list
const joblist = [
  { title: "IT", salary: 50000 },
  { title: "Sales", salary: 30000 },
  { title: "Marketing", salary: 40000 }
];

// Filter jobs
const highsalary = joblist.filter(job => job.salary > 30000);
console.log("High Salary Jobs:", highsalary);

const lowersalary = joblist.filter(job => job.salary <= 30000);
console.log("Low Salary Jobs:", lowersalary);

// Count applicants
const applicants = ["Applicant1", "Applicant2", "Applicant3"];
console.log("Applicants:", applicants.length);

// Experience level
const experiencelevel = (experience) => {
  if (experience >= 5) console.log("Senior Level");
  else if (experience >= 2) console.log("Mid Level");
  else console.log("Junior Level");
};
experiencelevel(3);

// Map job titles
const titles = ["IT", "Sales", "Marketing"];
const jobtitles = titles.map(title => "Job: " + title);
console.log(jobtitles);

// Reduce salary total
const salaries = [50000, 30000, 40000];
const totalsalary = salaries.reduce((sum, salary) => sum + salary, 0);
console.log("Total Salary:", totalsalary);

// Promise
const promise = new Promise(resolve => {
  resolve("Loaded");
});
promise.then(result => console.log(result));

// Async / Await
async function load() {
  return "Async Loaded";
}
load().then(console.log);

// Try / Catch
try {
  console.log("Everything OK");
} catch {
  console.log("Error happened");
}

// ============================
// API FETCH APPLICANTS
// ============================

const button = document.getElementById("loadapplicants");
const datacontainer = document.getElementById("data");
const render = document.getElementById("renderapplicants");

button.addEventListener("click", async () => {
  render.textContent = "Loading applicants...";
  datacontainer.innerHTML = "";

  try {
    const response = await fetch("https://dummyjson.com/users");
    const data = await response.json();
    const users = data.users;

    render.textContent = "Applicants Loaded";

    users.forEach(user => {
      datacontainer.innerHTML += `
        <div style="border:1px solid #999; padding:10px; margin:10px;">
          <strong>${user.firstName} ${user.lastName}</strong><br>
          Age: ${user.age}<br>
          Email: ${user.email}<br>
          Role: ${user.company.title}<br>
          City: ${user.address.city}
        </div>
      `;
    });

  } catch (error) {
    render.textContent = "Error loading applicants";
    console.log("API ERROR:", error);
  }
});
