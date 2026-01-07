import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import axios from "axios";
export const SendMoney = ()=>{
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const name = searchParams.get("name");
    const [amount,setAmount] = useState(0);

    return <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <h2 className="text-2xl text-center font-semibold mb-4">Send Money</h2>
            <div className="flex items-center mb-4">
                <div className="bg-green-500 text-white rounded-full h-10 w-10 flex items-center justify-center">
                    A
                </div>
                <div className="ml-4">
                    <p className="font-medium">{name}</p>
                </div>
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-semibold mb-2">Amount (in Rs)</label>
                <input onChange={(e) =>{setAmount(e.target.value)}} type="number" placeholder="Enter Amount" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"/>
            </div>
            <button onClick={()=>{
                axios.post("http://localhost:3000/api/v1/account/transfer",{
                    to: id,
                    amount: amount
                },{
                    headers:{
                        Authorization: "Bearer "+ localStorage.getItem("token")
                    }
                })
            }} className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition duration-300">Initiate Transfer</button>
        </div>
    </div>
}