import { NavLink, Outlet, useNavigate } from "react-router";
import PreviewImg from '../../assets/images/preview-background/Lady on phone.jfif';
import styles from '../../assets/css/Welcome.module.css';
// import Cookies from "js-cookie";

const Welcome = () => {
    const NavTags = [
        { id: 'introspeed', to: '/' },
        { id: 'introconnect', to: 'connect' },
        { id: 'get-started', to: 'get-started' }
    ]

    // const navigate = useNavigate();
    // check if cookie has been set for welcome completion, if so, redirect to login page
    // const welcomeCompleted = Cookies.get('flux_welcome_completed');
    // if (welcomeCompleted) {
    //     navigate('/account/login');
    // }
    return (
        <>
            <div className={styles.welcomeContainer}>
                <div className={styles['preview-img']}>
                    <img src={PreviewImg} alt={'featured image'} />
                </div>

                <div className={`${styles['preview-text-main-container']} shadow-lg`}>
                    {/* page identification */}
                    <div>
                        {
                            NavTags && (
                                NavTags.map((links) => (
                                    <NavLink key={links.id || links.to} to={links.to} className={({ isActive }) => isActive ? `${styles['active']}`: `${styles['inactive']}`}></NavLink>
                                ))
                            )
                        }
                    </div>
                    <div className={styles['preview-content-container']}>
                        <Outlet />
                    </div>
                </div>
            </div>
           
        </>
    )
}

export default Welcome;