import { useState } from 'react'
import './App.css'
import Login from './Login'
import Dashboard from './dashboard'
function App() {
  const [value, setValue] = useState("")
  const [pass, setPass] = useState("")
  const [current, setCurrent] = useState('Signup')

  function Submit(e) {
    e.preventDefault()

    localStorage.setItem("useremail", value)
    localStorage.setItem("userpass", pass)

    alert("Sign Up Successful")
    setCurrent('Login')
  }

  if (current === "Login") {
    return <Login />
  }

  return (
    <div className="page">
      <div className="form-box">
        <h1>Sign Up</h1>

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

          <button type="submit">Create Account</button>
        </form>
      </div>
    </div>
  )
}

export default App