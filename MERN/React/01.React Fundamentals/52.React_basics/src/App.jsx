// profile section
function Profile(){
  return(
    <div>
      <h2>
        Swamy Kotari
      </h2>
      <p>
        Full Stack Developer
      </p>
      <p>
        JavaScript | React | Node.js
      </p>
    </div>
  )
}

// skills section

function Skills(){
  return (
    <div>
      <h3>Skills</h3>
      <ul>
        <li>Java</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Node.js</li>
        <li>MongoDb</li>
      </ul>
    </div>
  )
}

//App component

function App(){
  return (
    <div>
      <h1>Developer Profile</h1>
      <Profile/>
      <Skills/>
    </div>
  )
}

export default App;