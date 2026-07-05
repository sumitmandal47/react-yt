


const Twoway = () => {


  const formHendler = (e) => {
    e.preventDefault()
    console.log("ho gaya");
    
  }
  return (


    <div>
      <form onSubmit={(e) => {
        formHendler(e)
      }}>
        <input type="text" placeholder="Enter your Notes" />
        <button>submit</button>
      </form>
    </div>
  )
}

export default Twoway
