import logo from "../../assets/logo.svg";
import Button from "../Button/Button";
import classes from "./header.module.css";
const Header = ({ user, setUser }) => {
  return (
    <div className={classes.header}>
      <div className={classes.left}></div>
      <div className={classes.center}>
        <img src={logo} />
      </div>
      <div className={classes.right}>
        {!user.name == "" && (
          <Button
            color={"danger"}
            variant="mini"
            onClick={() => {
              localStorage.removeItem("user");
              setUser({
                name: "",
                email: "",
                org: "",
              });
            }}
          >
            Clear data
          </Button>
        )}
      </div>
    </div>
  );
};

export default Header;
