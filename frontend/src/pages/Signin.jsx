import axios from "axios";
import { useState } from "react";
import { BottomWarning } from "../components/BottomWarning";
import { Button } from "../components/Button";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";
import { Heading } from "../components/Title";
import { useNavigate } from "react-router-dom";


export const Signin = () =>{
    const navigate = useNavigate();
    const [user,setUser] = useState("");
    const [pass,setPass] = useState("");

    return <div className="flex justify-center bg-slate-300 h-screen">
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-90 text-center px-4">
                <Heading label={"Sign In"}/>
                <SubHeading label={"Enter your credentials to Login"}/>
                <InputBox onChange={e =>{ setUser(e.target.value)}} label={"Email"} placeholder={"example@gmail.com"}/>
                <InputBox onChange={e =>{ setPass(e.target.value)}} label={"Password"} placeholder={"123456"}/>
            <div className="pt-4">
                <Button label={"Sign In"} onClick={async()=>{
                    const response = await axios.post("http://localhost:3000/api/v1/user/signin",{
                        username: user,
                        password: pass
                    })
                    localStorage.setItem("token", response.data.token)
                    navigate("/dashboard")
                }}/>
            </div>
            <div>
                <BottomWarning label={"Don't have an account "} buttonText={"Sign up"} to={"/signup"}/>
            </div>
            </div>
        </div>
        
    </div>
}