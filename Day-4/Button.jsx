import React from 'react'
import './Button.css'

function Button({ Load }) {
  return (
    <div className='Btn-main'><button>{Load}</button></div>
  )
}

export default Button