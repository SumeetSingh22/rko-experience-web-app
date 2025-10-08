import classes from "./scenario.module.css";
import scenario1Image from "../../assets/scenario1.png";
import scenario2Image from "../../assets/scenario2.png";
import { useRef, useState } from "react";
const Scenario = () => {
  const scenarios = [
    {
      id: 1,
      title: "Customer Loan Application Journey",
      desc: "A customer applies for a personal loan through Rabobank’s digital platform. The player must configure a case lifecycle in Blueprint.",
      image: scenario1Image,
    },
    {
      id: 2,
      title: "Sustainable Farming Grant Application",
      desc: "Farmers apply for sustainability grants. The player builds a case type that handles: Application intake, Environmental impact assessments, Approval by regional officers, Disbursement tracking.",
      image: scenario2Image,
    },
    {
      id: 3,
      title: "Customer Complaint Resolution",
      desc: "A customer submits a complaint about a banking service. The player designs a case that includes: Categorization of complaint, Assignment to appropriate team, SLA tracking, Resolution and feedback loop.",
      image: scenario1Image,
    },
    // {
    //     id: 4,
    //     title:"Customer Loan Application Journey",
    //     desc:"A customer applies for a personal loan through Rabobank’s digital platform. The player must configure a case lifecycle in Blueprint.",
    //     image: scenario1Image
    // },
    // {
    //     id: 5,
    //     title:"Sustainable Farming Grant Application",
    //     desc:"Farmers apply for sustainability grants. The player builds a case type that handles: Application intake, Environmental impact assessments, Approval by regional officers, Disbursement tracking.",
    //     image: scenario2Image
    // },
    // {
    //     id: 6,
    //     title:"Customer Complaint Resolution",
    //     desc:"A customer submits a complaint about a banking service. The player designs a case that includes: Categorization of complaint, Assignment to appropriate team, SLA tracking, Resolution and feedback loop.",
    //     image: scenario1Image
    // }
  ];

  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);

//   This is used to manage delay in changing the image on hover
  const hoverTimeoutRef = useRef(null);

  const handleHover = (scenarioId) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      const scenario = scenarios.find((s) => s.id === scenarioId);
      if (scenario) {
        setSelectedScenario(scenario);
      }
    }, 300);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  return (
    <div className={classes.game_screen}>
      <div className={classes.container}>
        <h3 className={classes.heading}>Select your scenario</h3>
        <div className={classes.scenario_grid}>
          <div className={classes.scenario_image_container}>
            <img
              src={selectedScenario.image}
              alt="scenario"
              className={classes.scenario_image}
            />
          </div>
          <div className={classes.scenario_list}>
            {scenarios.map((scenario) => {
              return (
                <div
                  key={scenario.id}
                  className={classes.scenario_card}
                  onMouseEnter={() => handleHover(scenario.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <h4 className={classes.scenario_title}>{scenario.title}</h4>
                  <p className={classes.scenario_desc}>{scenario.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scenario;
