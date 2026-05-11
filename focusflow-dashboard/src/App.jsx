import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import TasksPage from "./pages/TasksPage"
import GoalsPage from "./pages/GoalsPage"
import NotesPage from "./pages/NotesPage"
import Login from "./pages/Login"
import Signup from "./pages/Signup"

import ProtectedRoute
from "./components/ProtectedRoute"

import "./styles/style.css"

const App = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* SIGNUP */}

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* TASKS */}

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TasksPage />
            </ProtectedRoute>
          }
        />

        {/* GOALS */}

        <Route
          path="/goals"
          element={
            <ProtectedRoute>
              <GoalsPage />
            </ProtectedRoute>
          }
        />

        {/* NOTES */}

        <Route
          path="/notes"
          element={
            <ProtectedRoute>
              <NotesPage />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App