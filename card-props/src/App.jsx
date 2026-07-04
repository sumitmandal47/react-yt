import Card from "./components/Card";


const App = () => {

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqBCl92-9ug8ad3PHtsqtNUKg7qhSw-zZBAyfDhu2rQ&s=10",
      type: "Full Time",
      pay: "$45/hr",
      location: "California, USA",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Adobe",
      logo: "https://logo.clearbit.com/adobe.comhttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzeEyDgTQQmVxA0LqHcWnJGZ9mLrq39E_cgViPQ1mjFA&s=10",
      type: "Part Time",
      pay: "$38/hr",
      location: "Seattle, USA",
    },
    {
      id: 3,
      title: "Backend Developer",
      company: "Microsoft",
      logo: "https://static.vecteezy.com/system/resources/previews/027/127/592/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
      type: "Full Time",
      pay: "$50/hr",
      location: "Washington, USA",
    },
    {
      id: 4,
      title: "React Developer",
      company: "Netflix",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDgIpwOvOEBLHGvkl3Nv-9ZlAYyxFDDu68yVdXREoQMq7MeCcQmMj1oSq3&s=10",
      type: "Remote",
      pay: "$48/hr",
      location: "Los Angeles, USA",
    },
    {
      id: 5,
      title: "Node.js Developer",
      company: "Amazon",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCPjeZ-FjJ-FHOMlVO9c1ZtEPo8ypuNnRN1uCMugVyyA&s=10",
      type: "Full Time",
      pay: "$52/hr",
      location: "Austin, USA",
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "Spotify",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZpMnbuWBgwOenNOrddKMY04bXIEcXllZYjgwPSLA_RQ&s=10",
      type: "Hybrid",
      pay: "$47/hr",
      location: "Stockholm, Sweden",
    },
    {
      id: 7,
      title: "Mobile App Developer",
      company: "Airbnb",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRP1908A5HP__jdriC0QnEYBo83RaR2HMlvEXcmMtCDg&s=10",
      type: "Full Time",
      pay: "$46/hr",
      location: "San Francisco, USA",
    },
    {
      id: 8,
      title: "Data Analyst",
      company: "IBM",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT35UcNLoV8p2e3X3YyHXl73k1v8OPAOLNy0D8B02JBbA&s=10",
      type: "Part Time",
      pay: "$35/hr",
      location: "New York, USA",
    },
    {
      id: 9,
      title: "Python Developer",
      company: "Intel",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPmIBbpG2tby2GZeObZYcu56ScOmQjtOBQ1GjbD3Ku6w&s=10",
      type: "Internship",
      pay: "$28/hr",
      location: "Oregon, USA",
    },
    {
      id: 10,
      title: "Full Stack Developer",
      company: "Meta",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf0lP2_kgCkHUWXDSmcPvGTYhE2XLv3amPV-aPYMxhrQ&s=10",
      type: "Remote",
      pay: "$55/hr",
      location: "Menlo Park, USA",
    },
  ];


  return (
    <div className="parent" >
      {jobs.map(function (elem ,idx ) {
        return (
        <div key={idx}>
          <Card
            company={elem.company}
            title={elem.title}
            logo={elem.logo}
            type={elem.type}
            pay={elem.pay}
            location={elem.location}
          />
        </div>  
        
      )})}
    </div>
  );
};

export default App;
