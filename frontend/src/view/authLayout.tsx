import { ArrowBigLeft, GroupIcon, LayoutDashboard, MessageCircleIcon, Minus, Plus,  User, UserPlus } from "lucide-react"
import { NavLink, Outlet, useNavigate } from "react-router"
import styles from '../assets/css/AuthLayout.module.css'
import { useState } from "react"
import { useUser } from "../middleware/Authentication"

export const AuthLayout = () => {
    const [popUp, setPopUp] = useState(false);
    const openMoreFeatures = () => {
        setPopUp(!popUp);
    }

    const { user } = useUser();

    const navigate = useNavigate();

    const [backButton, setBackButton] = useState(false);

    const NavigateToPreviousPage = () => {
        navigate(-1)
    }

    const redirectToAddFriends = () => {
        navigate('/auth/new-contact');
    }

    const popUpItems = [
        { id: 'new chat', label: 'New Chat', sub_label: 'Send a message to your contact', link: '/auth/new-chat', icon: <MessageCircleIcon size={20} color="grey" /> },
        { id: 'new contact', label: 'New Contact', sub_label: 'Add a contact to be able to send message', link: '/auth/new-contact', icon: <UserPlus size={20} color="grey" /> },
        { id: 'New Community', label: 'New Community', sub_label: 'Join the community around you', link: '/auth/new-community', icon: <GroupIcon size={20} color="grey" /> }
    ]

    return (
        <>
            {/* design the outlets sticky header component */}
            <div className="container">
                <div className="py-3 position-sticky top-0 bg-white">
                    <div className="d-flex justify-content-between">
                        <div className={`${styles['user_fullname']}`}>
                            <div className="fw-bold d-flex">
                                <div>
                                    {backButton ? (
                                        <button className="btn btn-normal btn-sm" onClick={NavigateToPreviousPage}>
                                            <ArrowBigLeft size={24} />
                                        </button>
                                    ): null}
                                </div>
                                <p className="mx-2 my-0 text-truncate" style={{ maxWidth: '150px', textTransform: 'capitalize' }}>{ user && user.fullname }</p>
                            </div>
                        </div>
                        <div>
                            <button className="btn btn-light text-success btn-sm" onClick={redirectToAddFriends}>
                                <UserPlus size={25} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* send back button properties across pages */}
                <div>
                    <Outlet context={{ setBackButton }} />
                </div>
            </div>


            {/* footer component */}
            <div className="position-fixed bottom-0 bg-white w-100">
                <div className="container py-3">
                    <div className="row">
                        <div className="col-3 col-md-3 text-center">
                            <NavLink to={'/auth/dashboard'} className={({ isActive }) => isActive ? `${styles['active']}`: `${styles['inactive']}`}>
                                <button className="btn btn-normal">
                                    <LayoutDashboard />
                                </button>
                            </NavLink>
                        </div>
                        <div className="col-6 col-md-6">
                            <button className={`btn btn-dark form-control border-none rounded-pill ${styles['new_button']}`} onClick={openMoreFeatures}>
                                {popUp ? (
                                    <Minus size={20} />
                                ): (
                                    <Plus size={20} />
                                )}
                                <span className="mx-1">{popUp ? 'Close': 'New'}</span>
                            </button>
                        </div>
                        <div className="col-3 col-md-3 text-center">
                            <NavLink to={'/auth/profile'} className={({ isActive }) => isActive ? `${styles['active']}`: `${styles['inactive']}`}>
                                <button className="btn btn-normal">
                                    <User />
                                </button>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>



            {/* more features pop up */}
            <div className={popUp ? `${styles['showPopUp']} shadow`: `d-none`}>
                <div className={styles['popup_items']}>
                    {popUpItems && (
                        popUpItems.map((item) => (
                            <NavLink to={item.link} key={item.id} className={'text-decoration-none'}>
                                <div className="d-flex py-1">
                                    <div>
                                        {item.icon}
                                    </div>
                                    <div className={`${styles['pop_title']} mx-2`}>
                                        <p>{item.label}</p>
                                        <p>{item?.sub_label}</p>
                                    </div>
                                </div>
                            </NavLink>
                        ))
                    )}
                </div>
            </div>
        </>
    )
}