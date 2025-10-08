import logo from '../../assets/logo.svg'
import Button from '../Button/Button';
import classes from "./startscreen.module.css";
const StartScreen = ({setStart}) => {
    return ( <>
    <div className={classes.center}>
        <img src={logo} className={classes.logo} alt="Pega RKO 25 logo" />

        <Button color='accent' align="left" onClick={()=>setStart(true)} ><svg
            width="44"
            height="49"
            viewBox="0 0 44 49"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M42.1265 26.4826V26.4826L4.12844 47.9499C3.75814 48.1974 3.26507 48.3202 2.77201 48.3202V48.3202C2.15619 48.3202 1.53835 48.0727 1.04529 47.5796C0.552225 47.0865 0.304688 46.4687 0.304688 45.8529V45.8529V2.92022C0.304688 2.17962 0.552225 1.5638 1.04529 1.06872C1.53835 0.57365 2.15619 0.328125 2.77201 0.328125V0.328125C3.01955 0.328125 3.51261 0.450887 4.12844 0.821187V0.821187L42.1265 22.2885C42.8671 22.9043 43.2374 23.6449 43.2374 24.3855V24.3855C43.2374 25.3717 42.8671 26.1123 42.1265 26.4826Z"
              fill="white"
            />
          </svg>Start</Button>
      </div>
      <div className={classes.bottom}>
        <div className={`font-press ${classes.bottom_left}`}>© 2025 Pegasystems</div>
        <div className={`font-press ${classes.bottom_right}`}>All rights reserved</div>
      </div>
    </> );
}
 
export default StartScreen;