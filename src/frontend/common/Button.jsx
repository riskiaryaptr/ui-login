import React from "react";


function Button({ children,className = '', icon, ...props }) {
    return (
        <button className={`w-full py-3 bg-blue-500 font-bold text-sm/6 leading-normal tracking-wide text-white rounded-lg flex items-center justify-center gap-2 ${className}`} {...props}>
        
            {icon && <span className="flex-shrink-0">{icon}</span>}
            {children}
        
        </button>
    )
}


export default Button;