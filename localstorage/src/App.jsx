

const App = () => {

  
  const name= JSON.parse(localStorage.getItem("users"))
  
  console.log(name);
  
  
  return (
    <div>
      <h1>hello</h1>
    </div>
  )
}

export default App
