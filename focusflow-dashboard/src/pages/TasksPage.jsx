import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"

const TasksPage = () => {

  // Current User
  const user =
    localStorage.getItem(
      "loggedInUser"
    )

  const [taskInput, setTaskInput] =
    useState("")

  // User Specific Tasks
  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem(
        `tasks_${user}`
      )

    return savedTasks
      ? JSON.parse(savedTasks)
      : []
  })

  // Save Tasks
  useEffect(() => {

    localStorage.setItem(
      `tasks_${user}`,
      JSON.stringify(tasks)
    )

  }, [tasks, user])

  // Add Task
  const addTask = () => {

    if (taskInput === "") return

    const newTask = {
      id: Date.now(),
      text: taskInput,
      completed: false
    }

    setTasks([
      ...tasks,
      newTask
    ])

    setTaskInput("")
  }

  // Toggle Task
  const toggleTask = (id) => {

    const updatedTasks =
      tasks.map(task =>

        task.id === id
          ? {
              ...task,
              completed:
                !task.completed
            }
          : task
      )

    setTasks(updatedTasks)
  }

  // Delete Task
  const deleteTask = (id) => {

    const filteredTasks =
      tasks.filter(task =>
        task.id !== id
      )

    setTasks(filteredTasks)
  }

  // Filter Tasks
  const completedTasks =
    tasks.filter(task =>
      task.completed
    )

  const pendingTasks =
    tasks.filter(task =>
      !task.completed
    )

  return (

    <div className="layout">

      <Sidebar />

      <div className="page-content">

        <div className="page-header">

          <h1>
            Tasks Manager 📋
          </h1>

          <p>
            Organize your daily work
          </p>

        </div>

        {/* ADD TASK */}

        <div className="task-card">

          <div className="input-group">

            <input
              type="text"
              placeholder="Add new task..."
              value={taskInput}
              onChange={(e) =>
                setTaskInput(
                  e.target.value
                )
              }
            />

            <button onClick={addTask}>
              Add
            </button>

          </div>

        </div>

        {/* TASK SECTIONS */}

        <div className="task-sections">

          {/* PENDING */}

          <div className="task-box">

            <h2>
              Pending Tasks
            </h2>

            {
              pendingTasks.map(task => (

                <div
                  key={task.id}
                  className="task-item"
                >

                  <span>
                    {task.text}
                  </span>

                  <div>

                    <button
                      onClick={() =>
                        toggleTask(task.id)
                      }
                    >
                      ✅
                    </button>

                    <button
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    >
                      ❌
                    </button>

                  </div>

                </div>
              ))
            }

          </div>

          {/* COMPLETED */}

          <div className="task-box">

            <h2>
              Completed Tasks
            </h2>

            {
              completedTasks.map(task => (

                <div
                  key={task.id}
                  className="task-item completed-task"
                >

                  <span>
                    {task.text}
                  </span>

                </div>
              ))
            }

          </div>

        </div>

      </div>

    </div>
  )
}

export default TasksPage