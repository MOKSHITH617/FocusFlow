const ScoreCards = () => {

  // Current Logged In User
  const user =
    localStorage.getItem(
      "loggedInUser"
    )

  // User Specific Tasks
  const tasks =
    JSON.parse(
      localStorage.getItem(
        `tasks_${user}`
      )
    ) || []

  // User Specific Goals
  const goals =
    JSON.parse(
      localStorage.getItem(
        `goals_${user}`
      )
    ) || []

  // Completed Tasks
  const completedTasks =
    tasks.filter(task =>
      task.completed
    ).length

  // Completed Goals
  const completedGoals =
    goals.filter(goal =>
      goal.completed
    ).length

  // Scores
  const productivityScore =
    completedTasks * 10

  const focusScore =
    completedGoals * 20

  return (

    <div className="score-container">

      {/* PRODUCTIVITY */}

      <div className="score-card">

        <h3>
          Productivity Score
        </h3>

        <h1>
          {productivityScore}
        </h1>

      </div>

      {/* FOCUS */}

      <div className="score-card">

        <h3>
          Focus Score
        </h3>

        <h1>
          {focusScore}
        </h1>

      </div>

    </div>
  )
}

export default ScoreCards