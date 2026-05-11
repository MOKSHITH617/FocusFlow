import { useState } from "react"

import {
  Link,
  useNavigate
} from "react-router-dom"

const Login = () => {

  const navigate =
    useNavigate()

  const [username, setUsername] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleLogin = () => {

    if (
      username === "" ||
      password === ""
    ) {
      alert("Fill all fields")
      return
    }

    // Get users
    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || []

    // Check credentials
    const validUser =
      users.find(
        user =>
          user.username === username &&
          user.password === password
      )

    if (!validUser) {

      alert("Invalid credentials")

      return
    }

    // Save current session
    localStorage.setItem(
      "loggedInUser",
      username
    )

    navigate("/dashboard")
  }

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Welcome Back</h1>

        <p>
          Login to continue
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <span>

          Don't have account?

          <Link to="/signup">
            Signup
          </Link>

        </span>

      </div>

    </div>
  )
}

export default Login