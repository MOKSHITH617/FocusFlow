import Sidebar from "../components/Sidebar"
import Greeting from "../components/Greeting"
import Clock from "../components/Clock"
import ScoreCards from "../components/ScoreCards"

const Dashboard = () => {

  return (

    <div className="layout">

      <Sidebar />

      <div className="page-content">

        <div className="top-section">

          <Greeting />

          <Clock />

        </div>

        <ScoreCards
          tasks={[]}
          goals={[]}
        />

      </div>

    </div>
  )
}

export default Dashboard
