import React from 'react'
import Button from './Button'

function Card({ title, description, }) {
  return (
    <div>
      <div className="card" style={{ width: "18rem" }}>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p className="card-text">{description}</p>
          <Button Load={"Apply now"} />
        </div>
      </div>
    </div>
  )
}

export default Card