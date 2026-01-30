import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import './Jobapicards.css'

function Jobapicards() {
    const [jobs, setjobs] = useState([])
    const [loader, setloader] = useState(false)
    const [error, seterror] = useState('')
    const fetchjobs = () => {
        setloader(true)
        axios.get("https://remotive.com/api/remote-jobs")
            .then((res) => {

                setjobs(res.data.jobs.slice(0, 10))
                setloader(false)
                console.log(res.data.jobs);


            })
            .catch((err) => {
                seterror("something went wrong")
                setloader(false)
            })
    }
    useEffect(() => {
        fetchjobs()
        const interval = setInterval(fetchjobs, 10000)
        return () => clearInterval(interval)
    }, [])



    return (
        <div className='job-page'>
            <h2>Job openings...</h2>
            {loader && <h3>Loading...</h3>}
            {error && <h3>{error}</h3>}
            <div className='jobs-grid'>
                {!loader && !error && jobs.map(job => (
                    <div key={job.id} className="job-card">
                        <h3>{job.company_name}</h3>
                        <p>{job.category}</p>
                        <p>{job.candidate_required_location}</p>
                        <p>salary:{job.salary || "not disclosed"}</p>
                        <button>Apply Now</button>
                    </div>
                ))}
            </div>


        </div>
    )
}

export default Jobapicards