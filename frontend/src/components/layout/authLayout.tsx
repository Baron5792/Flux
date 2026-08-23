import { Bell, ChevronLeft, Earth, GroupIcon, LayoutDashboard, MessageCircleIcon, Shield, User, User2, UserPlus } from "lucide-react"
import { NavLink, Outlet, useNavigate, useSearchParams } from "react-router"
import styles from '../../assets/css/AuthLayout.module.css'
import { useEffect, useState } from "react"
import { useUser } from "../../middleware/Authentication"
import UnknownImg from '../../assets/images/avatar/avatar.jfif';
import { chatOpenAuthentication } from "../../services/chatOpenAuthentication"
import { toast } from "sonner"
import { Dropdown } from "react-bootstrap"

export const AuthLayout = () => {
    const [popUp, setPopUp] = useState(false);
    const openMoreFeatures = () => {
        setPopUp(!popUp);
    }

    interface chatAuthprops {
        firstname: string;
        lastname: string;
    }

    const [chatParams, setChatParams] = useState(false);
    const [searchParams] = useSearchParams();
    const [data, setData] = useState<chatAuthprops | null>(null);
    const chatId = searchParams.get('user');


    useEffect(() => {
        if (chatParams  && !data) {
            const fetchAuth = async () => {
                if (!chatId) return;
                try {
                    setData(null);
                    const result = await chatOpenAuthentication(chatId, () => navigate('/auth/dashboard'));
                    if (result) {
                        setData(result);
                        setChatParams(false);
                    }
                }   
                
                catch (error) {
                    toast.error('Something went wrong', {id: 'network-error'});
                }
            }
            fetchAuth();
        }
    }, [chatId ,chatParams]);

    const { user } = useUser();

    const navigate = useNavigate();

    const [backButton, setBackButton] = useState(false);

    const NavigateToPreviousPage = () => {
        navigate(-1);
    }

    const popUpItems = [
        { id: 'new chat', label: 'New Chat', sub_label: 'Send a message to your contact', link: '/auth/new-chat', icon: <MessageCircleIcon size={20} color="grey" /> },
        { id: 'new contact', label: 'New Contact', sub_label: 'Add a contact to be able to send message', link: '/auth/new-contact', icon: <UserPlus size={20} color="grey" /> },
        { id: 'New community', label: 'New Community', sub_label: 'Join the community around you', link: '/auth/new-community', icon: <GroupIcon size={20} color="grey" /> }
    ];

    const GeneralSettingsProp = [
        { id: 1, title: 'Profile Information', subText: 'Update your personal information and profile details', icon: <User2 /> },
        { id: 2, title: 'Privacy Settings', subText: 'Manage who can see your information', icon: <Shield /> },
        { id: 3, title: 'Notification Preferences', subText: 'Choose what notification you want to receive', icon: <Bell /> },
        { id: 4, title: 'Language', subText: 'Select your preferred language', icon: <Earth /> },
    ]

    return (
        <>
            {/* design the outlets sticky header component */}
            <div>
                <div className="py-3 px-3 position-sticky top-0 bg-white rounded">
                    <div className="d-flex justify-content-between align-items-center">
                        <div className={`${styles['user_fullname']}`}>
                            <div className="fw-bold d-flex">
                                <div>
                                    {backButton ? (
                                        <button className="btn btn-normal btn-sm" onClick={NavigateToPreviousPage}>
                                            <ChevronLeft size={24} />
                                        </button>
                                    ): null}
                                </div>
                                <div style={{ width: '35px', height: '35px', overflow: 'hidden' }}>
                                    {user && user.avatar ? (
                                        <img src={user.avatar} alt="avatar" className="rounded-circle w-100" />
                                    ): (
                                        <img src={UnknownImg} alt="avatar" className="rounded-circle w-100" />
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="text-center fw-bold text-capitalize" style={{ fontFamily: 'sans-serif' }}>
                            {data && (
                                <span style={{ width: '200px' }} className="text-truncate d-inline-block mt-1">{data && data.firstname + ' ' + data.lastname}</span>
                            )}
                        </div>
                        <div>
                            <Dropdown>
                                <Dropdown.Toggle variant="none" className={styles['notification-bell']}>
                                    <span><Bell strokeWidth={1} /></span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    {/* map the notification panel here */}
                                    
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </div>
                </div>

                {/* send back button properties across pages */}
                <div className="container" style={{ marginBottom: '100px' }}>
                    <Outlet context={{ setBackButton, setChatParams, setData }} />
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
                                    <small className="m-0" style={{ marginTop: '0px', fontSize: '10px', display: 'block' }}>Home</small>
                                </button>
                            </NavLink>
                        </div>
                        <div className="col-6 col-md-6">
                            <button className={`btn btn-success form-control border-none shadow-none rounded-pill text-center btn-lg`} style={{ fontSize: '14px' }} onClick={openMoreFeatures}>
                                {popUp ? (
                                    <span className="bi bi-dash"></span>
                                ): (
                                    <span className="bi bi-plus"></span>
                                )}
                                <span className="mx-1">{popUp ? 'Close': 'New'}</span>
                            </button>
                        </div>
                        <div className="col-3 col-md-3 text-center">
                            <NavLink to={'/auth/profile'} className={({ isActive }) => isActive ? `${styles['active']}`: `${styles['inactive']}`}>
                                <button className="btn btn-normal">
                                    <User />
                                    <small className="m-0" style={{ marginTop: '0px', fontSize: '10px', display: 'block' }}>Profile</small>
                                </button>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>



            {/* more features pop up */}
            <div className={popUp ? `${styles['showPopUp']} shadow fade show`: `d-none`}>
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