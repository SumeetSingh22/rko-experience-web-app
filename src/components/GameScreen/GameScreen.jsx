import { useEffect, useState } from "react";
import Header from "../Header/Header";
import Login from "../Login/Login";
import Scenario from "../Scenario/Scenario";

const GameScreen = ({setStart}) => {

    const [user,setUser] = useState({
        name:"",
        email:"",
        org:""
    });

    const screenProvider  = () =>{
        if(user.name == "") return <Login user={user} setUser={setUser} setStart={setStart}/>
        if (!user.scenario) return <Scenario user={user} setUser={setUser}/>
    }

    useEffect(()=>{
        const user = localStorage.getItem("user")
        if(!user) return;
        setUser(JSON.parse(user))
    },[])

    return ( <>
    <Header user={user} setUser={setUser}/>
    {screenProvider()}
    </> );
}
 
export default GameScreen;