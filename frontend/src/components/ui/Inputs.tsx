import type React from "react";

interface InputProps {
    placeholder?: string;
    type: 'email' | 'password' | 'text' | 'date' | 'tel';
    className?: string;
    value: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
    name?: string;
}

export const Inputs = ({ 
    placeholder, 
    type = "text", 
    className, 
    value, 
    onChange ,
    name,
}: InputProps) => {
    return (
        <>
            <input 
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={`form-control shadow-none rounded-pill px-4 py-2 fw-lighter transition ${className || ''}`}
                name={`${name || ''}`}
            />
        </>
    )
}