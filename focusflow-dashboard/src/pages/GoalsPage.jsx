import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"

const GoalsPage = () => {

  // Current Logged In User
  const user =
    localStorage.getItem(
      "loggedInUser"
    )

  const [goalInput, setGoalInput] =
    useState("")

  const [targetDate, setTargetDate] =
    useState("")

  // User Specific Goals
  const [goals, setGoals] = useState(() => {

    const savedGoals =
      localStorage.getItem(
        `goals_${user}`
      )

    return savedGoals
      ? JSON.parse(savedGoals)
      : []
  })

  // Today's Date
  const today =
    new Date()
      .toISOString()
      .split("T")[0]

  // Save Goals
  useEffect(() => {

    localStorage.setItem(
      `goals_${user}`,
      JSON.stringify(goals)
    )

  }, [goals, user])

  // Add Goal
  const addGoal = () => {

    if (
      goalInput === "" ||
      targetDate === ""
    ) {
      alert("Fill all fields")
      return
    }

    // Prevent Past Dates
    if (targetDate < today) {

      alert(
        "Past dates are not allowed"
      )

      return
    }

    const newGoal = {
      id: Date.now(),
      text: goalInput,
      date: targetDate,
      completed: false
    }

    setGoals([
      ...goals,
      newGoal
    ])

    setGoalInput("")
    setTargetDate("")
  }

  // Toggle Goal
  const toggleGoal = (id) => {

    const updatedGoals =
      goals.map(goal =>

        goal.id === id
          ? {
              ...goal,
              completed:
                !goal.completed
            }
          : goal
      )

    setGoals(updatedGoals)
  }

  // Delete Goal
  const deleteGoal = (id) => {

    const filteredGoals =
      goals.filter(goal =>
        goal.id !== id
      )

    setGoals(filteredGoals)
  }

  return (

    <div className="layout">

      <Sidebar />

      <div className="page-content">

        <div className="page-header">

          <h1>
            Daily Goals 🎯
          </h1>

          <p>
            Plan your future achievements
          </p>

        </div>

        {/* ADD GOAL */}

        <div className="task-card">

          <div className="goal-inputs">

            <input
              type="text"
              placeholder="Enter your goal..."
              value={goalInput}
              onChange={(e) =>
                setGoalInput(
                  e.target.value
                )
              }
            />

            <input
              type="date"

              value={targetDate}

              min={today}

              onChange={(e) =>
                setTargetDate(
                  e.target.value
                )
              }
            />

            <button onClick={addGoal}>
              Add Goal
            </button>

          </div>

        </div>

        {/* GOALS LIST */}

        <div className="task-box">

          {
            goals.length === 0 ? (

              <p>
                No goals added yet 🚀
              </p>

            ) : (

              goals.map(goal => (

                <div
                  key={goal.id}
                  className="goal-item"
                >

                  <div>

                    <h3
                      className={
                        goal.completed
                          ? "done"
                          : ""
                      }
                    >
                      {goal.text}
                    </h3>

                    <p>
                      🎯 Target Date:
                      {" "}
                      {goal.date}
                    </p>

                  </div>

                  <div className="goal-buttons">

                    <button
                      onClick={() =>
                        toggleGoal(goal.id)
                      }
                    >
                      ✅
                    </button>

                    <button
                      onClick={() =>
                        deleteGoal(goal.id)
                      }
                    >
                      ❌
                    </button>

                  </div>

                </div>
              ))
            )
          }

        </div>

      </div>

    </div>
  )
}

export default GoalsPage