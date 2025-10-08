import { useState } from "react";
import Button from "../Button/Button";
import classes from "./login.module.css";
const Login = ({ user, setUser, setStart }) => {
  const [tempUser, setTempUser] = useState(user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempUser({ ...tempUser, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tempUser?.email || !tempUser?.name || !tempUser?.org) return;
    localStorage.setItem("user", JSON.stringify(tempUser));
    setUser(tempUser);
    setTempUser({
        name:"",
        email:"",
        org:""
    });
  };

  return (
    <div className={classes.game_screen}>
      <div className={classes.container}>
        <h3 className={classes.heading}>
          We just need a few details to get started
        </h3>

        <form onSubmit={(e) => handleSubmit(e)} className={classes.form}>
          <div className={classes.input_group}>
            <label htmlFor="email">Email</label>
            <input
              type="email "
              required
              id="email"
              name="email"
              value={tempUser?.email}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className={classes.input_group}>
            <label htmlFor="name">Name</label>
            <input
              type="text "
              required
              id="name"
              name="name"
              value={tempUser?.name}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className={classes.input_group}>
            <label htmlFor="org">Organisation</label>
            <input
              type="text "
              required
              id="org"
              name="org"
              value={tempUser?.org}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className={classes.button_group}>
            <Button color="secondary" type="button" onClick={()=>setStart(false)}>
              Cancel
            </Button>
            <Button color="primary" type="submit">
              Continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
