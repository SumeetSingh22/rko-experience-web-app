import classes from "./button.module.css"
const Button = ({color,align,variant,children, ...rest}) => {
  return (
    <>
      <button class={classes.pushable} {...rest}>
        <span class={classes.shadow}></span>
        <span class={`${classes.edge} ${classes[color]}`}></span>
        <span class={`${classes.front} ${classes[color]} ${classes[align]} ${classes[variant]}`}> {children} </span>
      </button>
    </>
  );
};

export default Button;
