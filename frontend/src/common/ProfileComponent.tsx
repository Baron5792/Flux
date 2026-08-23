import { useEffect } from "react";
import { useOutletContext } from "react-router";
import { NavLink } from "react-router";

interface ProfileProps {
    icon: any;
    title: string;
    link: string;
    onclick: any;
    subText: String;
    iconColor: any;
}

export const ProfileComponent = ({ icon, title, link, onclick, subText, iconColor }: ProfileProps) => {
    const { setBackButton }: any = useOutletContext();
    useEffect(() => {
        setBackButton(true);
        return () => setBackButton(false);
    }, [])

    const borderStyle = {
        background: '#fff',
        border: '1px solid #ECEFF3',
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
        transition: 'all 0.25s ease',
    }
    return (
        <>
            <NavLink to={link} className={'text-decoration-none text-secondary'} onClick={onclick}>
                <div className="d-flex justify-content-between align-items-center py-3 rounded my-3 px-3 shadow" style={borderStyle}>
                    <div className="d-flex align-items-center">
                        <div>
                            <span style={{ color: `${iconColor}` }}>
                                {icon}
                            </span>
                        </div> 
                        <div className="mx-2" style={{ fontFamily: 'sans-serif' }}>
                            <span className="fw-bold" style={{ fontSize: '15px' }}>{title}</span>
                            <small className="d-block text-secondary" style={{ fontSize: '11px' }}>{subText}</small>
                        </div>
                    </div>
                    <div>
                        <span className="bi bi-chevron-right"></span>
                    </div>
                </div>
            </NavLink>
        </>
    )
}