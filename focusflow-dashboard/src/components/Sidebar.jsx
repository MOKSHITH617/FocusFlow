import {
  Link,
  useNavigate
} from "react-router-dom"

const Sidebar = () => {

  const navigate =
    useNavigate()

  const user =
    localStorage.getItem(
      "loggedInUser"
    )

  const logout = () => {

    localStorage.removeItem(
      "loggedInUser"
    )

    navigate("/")
  }

  return (

    <div className="sidebar">

      <div>

        <h2 className="logo">
          FocusFlow
        </h2>

        <div className="profile">

          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
          />

          <h3>
            {user}
          </h3>

        </div>

        <div className="menu">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/tasks">
            Tasks
          </Link>

          <Link to="/goals">
            Goals
          </Link>

          <Link to="/notes">
            Notes
          </Link>

        </div>

      </div>

      <button
        onClick={logout}
        className="logout-btn"
      >
        Logout
      </button>

    </div>
  )
}

export default Sidebar