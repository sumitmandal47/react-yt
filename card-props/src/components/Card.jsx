import { Bookmark } from "lucide-react";
const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="top">
          <img
            src={props.logo}
            alt="logo"
          />
          <button>
            save
            <span>
              <Bookmark size={20} />
            </span>
          </button>
        </div>
        <div className="center">
          <h1>{ props.company}</h1>
          <h2>{ props.title}</h2>
          <div className="tag">
            <h1>{ props.type}</h1>
           
          </div>
        </div>
        <div className="bottom">
          <div>
            <h1>{ props.pay}</h1>
            <p>{props.location} </p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  );
}

export default Card
