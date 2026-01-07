export function InputBox({label,placeholder,onChange}){
    return <div>
        <div className="text-sm font-medium text-left py-2">
            {label}
            <input onChange={onChange} type="text" placeholder= {placeholder} className="w-full px-2 py-2 border-spacing-10 border rounded border-gray-300 "/>
        </div>
    </div>
}