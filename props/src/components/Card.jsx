
const Card = (props) => {
 
  
  return (
    <>
      
        <div className="card">
          <img
            src={props.img}
            alt=""
          />
          <h1>{props.user}</h1>
          <h3>{ props.age}</h3>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing.</p>
          <button>View Details</button>
        </div>
     
    </>
  );
}

export default Card
