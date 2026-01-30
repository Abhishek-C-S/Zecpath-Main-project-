import React from 'react'
import './Jobcards.css'

function Jobcards() {
    const jobs= [{
        id: 1,
      title: "Frontend Developer",
      company: "Google",
      experience: "1-3 Years",
      salary: "₹6,00,000 / year"
    },
    {id: 2,
      title: "Marketing Executive",
      company: "Amazon",
      experience: "0-2 Years",
      salary: "₹4,50,000 / year"
},
{
     id: 3,
      title: "Finance Analyst",
      company: "Deloitte",
      experience: "2-4 Years",
      salary: "₹7,00,000 / year"
},
{
      id: 4,
      title: "Healthcare Assistant",
      company: "Apollo Hospital",
      experience: "1-2 Years",
      salary: "₹3,80,000 / year"
},
{
  id: 5,
  title: "Backend Developer",
  company: "Microsoft",
  experience: "2-5 Years",
  salary: "₹8,50,000 / year"
},
{
  id: 6,
  title: "UI/UX Designer",
  company: "Adobe",
  experience: "1-3 Years",
  salary: "₹5,20,000 / year"
},
{
  id: 7,
  title: "HR Executive",
  company: "Infosys",
  experience: "0-2 Years",
  salary: "₹3,50,000 / year"
},
{
  id: 8,
  title: "Data Analyst",
  company: "TCS",
  experience: "1-4 Years",
  salary: "₹6,80,000 / year"
},
{
  id: 9,
  title: "Digital Marketing Specialist",
  company: "Flipkart",
  experience: "1-3 Years",
  salary: "₹4,90,000 / year"
},
{
  id: 10,
  title: "Software Tester",
  company: "Wipro",
  experience: "0-2 Years",
  salary: "₹3,90,000 / year"
},
{
  id: 11,
  title: "Business Analyst",
  company: "Accenture",
  experience: "2-5 Years",
  salary: "₹7,20,000 / year"
},
{
  id: 12,
  title: "Content Writer",
  company: "Byju's",
  experience: "0-2 Years",
  salary: "₹3,20,000 / year"
},
{
  id: 13,
  title: "Part-Time Support Executive",
  company: "Swiggy",
  experience: "Fresher",
  salary: "₹18,000 / month"
},
{
  id: 14,
  title: "Mobile App Developer",
  company: "Samsung",
  experience: "2-4 Years",
  salary: "₹9,00,000 / year"
},
{
  id: 15,
  title: "Teacher / Mentor",
  company: "Unacademy",
  experience: "1-3 Years",
  salary: "₹4,60,000 / year"}

]
  return (
    <div className="job-page">
 <h1 className="job-title">Job Openings</h1>

      <div className="job-list">
        {jobs.map((jobs) => (
          <div className="job-card" key={jobs.id}>
            <h2>{jobs.title}</h2>
            <p><strong>Company:</strong> {jobs.company}</p>
            <p><strong>Experience:</strong> {jobs.experience}</p>
            <p><strong>Salary:</strong> {jobs.salary}</p>

            <button className="apply-btn">Apply</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Jobcards