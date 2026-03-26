import type React from "react";

interface FluxButtonProps {
    text?: string;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    isLoading?: boolean;
}

export const FluxButton = ({
    text = 'Submit',
    type = 'button',
    className = 'btn btn-success',
    onClick,
    isLoading = false
}: FluxButtonProps) => {
    return (
        <>
            <button
                type={type as "button" | "submit" | "reset"}
                className={`btn ${className} form-control shadow-none rounded-pill fw-bold px-4 py-2 fw-lighter transition`}
                style={{ fontFamily: 'sans-serif', fontSize: '15px' }}
                onClick={onClick}
                disabled={isLoading}
            >
                {isLoading ? (
                    <span className="spinner spinner-border spinner-border-sm me-2"></span>
                ): null}
                {text}
            </button>
        </>
    )
}