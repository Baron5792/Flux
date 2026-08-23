import { NavLink, Outlet } from "react-router"
import Logo from '../../assets/images/logo/logo.png';

const AccountLayout = () => {
    return (
        <>
            <div className="container py-5 text-center">
                <div className="w-50 m-auto">
                    <NavLink to={'/'}>
                        <img src={Logo} className="w-100" alt="Flux Logo" />
                    </NavLink>
                </div>

                <div>
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default AccountLayout;