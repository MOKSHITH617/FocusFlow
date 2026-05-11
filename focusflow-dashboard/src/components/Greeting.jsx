const Greeting = () => {

  const hour =
    new Date().getHours()

  let message =
    "Good Evening"

  if(hour < 12){
    message = "Good Morning"
  }
  else if(hour < 18){
    message = "Good Afternoon"
  }

  const user =
    localStorage.getItem("user")

  return (

    <div className="greeting-card">

      <h1>
        {message},
        {user || "User"} 👋
      </h1>

      <p>
        Stay focused and productive today 🚀
      </p>

    </div>
  )
}

export default Greeting