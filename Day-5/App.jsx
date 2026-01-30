import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Maincomponent from './components/Maincomponent'
import Navbar from './components/Navbar'
import Butoon from './components/Button'
import Button from './components/Button'
import Card from './components/Card'
import Footer from './components/Footer'
import Login from './components/Login'
import Jobcards from './components/Jobcards'
import Jobapicards from './components/Jobapicards'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Login/>
    {/* <Jobcard/s/> */}
    <Jobapicards/>

      <Navbar />
      <div className='main-comp'>
        <header className='head-title'>
          <h3>Welcome to </h3>
          <h1>ZECPATH</h1>
          <h2>  Helping students and professionals find better career opportunities.</h2>

        </header>
      </div>

      <div className='card-grid'>
        <Card
          title={"Build the Future with Technology"}
          description={"Explore high-growth careers in software, AI, web development, and cybersecurity. Work with top MNCs and innovative startups shaping the digital world."}

        />
        <Card
          title={"Drive Brands & Business Growth"}
          description={"Join creative and data-driven marketing roles in digital campaigns, branding, content strategy, and performance marketing across leading companies."}
        />
        <Card
          title={"Power Business with Smart Money Decisions"}
          description={"Build a career in financial analysis, accounting, banking, fintech, and investment management with stable growth and high-demand opportunities."}
        />
        <Card
          title={"Inspire Minds & Shape the Future"}
          description={"Find opportunities in schools, online education, coaching, and skill training. Empower students and build meaningful, impactful careers."}
        />
        <Card
          title={"Care, Heal, and Make a Difference"}
          description={"Explore careers in hospitals, clinics, diagnostics, nursing, pharmacy, and medical research to serve communities and save lives."}
        />
        <Card
          title={"Flexible Work, Real Income"}
          description={"Discover remote, freelance, and part-time jobs that fit your schedule while gaining experience and earning income."}
        />
      </div>
      <Footer /> 
    </>
  )
}

export default App
