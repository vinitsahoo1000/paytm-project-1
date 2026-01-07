import { Link } from "react-router-dom"

export function BottomWarning({label,buttonText,to}){
    return <div className="py-2 text-sm flex justify-center">
        <span className="text-gray-700">{label}</span>  
        <Link className="pointer underline pl-1 cursor-pointer" to={to}>
            {buttonText}
        </Link>
    </div>
}