import React, { useState } from 'react'
import './Login.css'

function Login() {
    const [login, setLogin] = useState({ Email: "", Password: "" })
    const loginchange = (e) => {
        setLogin({ ...login, [e.target.name]: e.target.value })
    }
    const LoginSubmit = (e) => {
        e.preventDefault();
        if (login.Email && login.Password) {
            alert("Login succesful")
        }
        else {
            alert("Please fill all the details")
        }

    }

    return (
        <div className='Login-body '>
            <form className='Login-form'>
                   <div className="login-header">
                    <h1 className="brand">ZECPATH</h1>
                    <p className="tagline">
                      Helping students and professionals find better career opportunities.
                    </p>  
                </div>
                <input type="email"
                    name='Email'
                    placeholder='email'
                    onChange={loginchange}
                />
                <input type='password'
                    name='Password'
                    placeholder='Password'
                    onChange={loginchange}
                />
                <button className='Login-submit-btn'
                    type="submit"
                    onClick={LoginSubmit}
                >
                    Login
                </button>

            </form>

        </div>
    )
}

export default Login