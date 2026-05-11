import { useState } from "react"

import {
  Link,
  useNavigate
} from "react-router-dom"

const Signup = () => {

  const navigate =
    useNavigate()

  const [username, setUsername] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleSignup = () => {

    if (
      username === "" ||
      password === ""
    ) {
      alert("Fill all fields")
      return
    }

    // Get existing users
    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || []

    // Check duplicate user
    const userExists =
      users.find(
        user =>
          user.username === username
      )

    if (userExists) {

      alert("User already exists")

      return
    }

    // Create new user
    const newUser = {
      username,
      password
    }

    // Save user
    localStorage.setItem(
      "users",
      JSON.stringify([
        ...users,
        newUser
      ])
    )

    alert("Signup successful")

    navigate("/")
  }

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Create Account</h1>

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

        <button onClick={handleSignup}>
          Signup
        </button>

        <span>

          Already have account?

          <Link to="/">
            Login
          </Link>

        </span>

      </div>

    </div>
  )
}

export default Signup