import axios from "axios"
import { useEffect, useState } from "react"
import { Button } from "../components/Button";
import {useNavigate} from "react-router-dom"

export const Users = () =>{
    const [users,setUsers] = useState([])
    const [filter,setFilter] = useState("");

    useEffect(()=>{
        const TimeOut = setTimeout( async() => {
        const response = await axios.get("http://localhost:3000/api/v1/user/bulk?filter="+filter)
        setUsers(response.data.user)
        }, 500);

        return ()=>{
            clearTimeout(TimeOut);
        }
        
    },[filter])

    return  <>
        <div className="font-bold mt-6 text-lg">
            Users
        </div>
        <div className="my-2">
            <input onChange={(e)=>{setFilter(e.target.value)}} 
            type="text" placeholder="Search users..." className="w-full px-2 py-1 border rounded border-slate-200"/>
        </div>
        <div>
            {users.map(user =><User user={user}/> )}
        </div>
    </>

}

function User({user}){
    const navigate = useNavigate();
    return <div className="flex justify-between">
        <div className="flex">
            <div className="py-3 rounded-full h-10 w-10 bg-slate-200 flex justify-center mt-1 mr-2">
                <div className="flex flex-col justify-center h-full text-xl">
                    {user.firstName[0]}
                </div>
            </div>
            <div className="text-md pt-3">
                    <div className="font-bold">{user.firstName} {user.lastName}</div>
                    {/* <div className="text-gray-500">{user.email}</div> */}
                </div>
        </div>
        <Button label={"Send Money"} onClick={(e)=>{navigate("/transfer?id=" + user._id + "&name=" + user.firstName)}}/>
    </div>
}