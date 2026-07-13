import React, { useState } from 'react'
import Dashboard from './Dashboard'
import Error from './Error'
import './App.css'

function Login() {

  const [Loginvalue, setValue] = useState("")
  const [Loginpass, setPass] = useState("")
  const [current, setCurrent] = useState("login")

  function Submit(e) {
    e.preventDefault()

    const signupEmail = localStorage.getItem("useremail")
    const signupPass = localStorage.getItem("userpass")

    if (Loginvalue === signupEmail && Loginpass === signupPass) {
      setCurrent("dashboard")
    } else {
      setCurrent("error")
    }
  }

  if (current === "dashboard") {
    return <Dashboard />
  }

  if (current === "error") {
    return <Error />
  }

  return (
    <div className="page">
      <div className="form-box">
        <h1>Login</h1>

        <form onSubmit={Submit}>
          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) => setValue(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setPass(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login