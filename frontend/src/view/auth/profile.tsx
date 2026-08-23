import { Cog, CreditCard, KeyRound, LogOut, MessageCircle, Users, User2, Shield, Earth, Bell } from "lucide-react";
import { ProfileComponent } from "../../common/ProfileComponent";
import Swal from "sweetalert2";
import { useUser } from "../../middleware/Authentication";
import { toast } from "sonner";
import { useNavigate, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import 'animate.css';
import unknownImg from '../../assets/images/avatar/avatar.jfif';

const Profile = () => {
    const { user }  = useUser();
    const navigate = useNavigate();

    const { PageTitle }: any = useOutletContext();

    // logout sysytem
    const Logout = async(event: any) => {
        event.preventDefault();
        if (!user.id) return;
        const SwalAlert = await Swal.fire({
            title: 'Are you sure?',
            icon: 'warning',
            showCancelButton: true,
            cancelButtonColor: 'lightcoral',
            cancelButtonText: 'Cancel',
            confirmButtonColor: 'lightgreen',
            confirmButtonText: 'Log out'
        })

        if (SwalAlert.isConfirmed) {
            try {
                const response = await fetch (`${import.meta.env.VITE_APP_API_URL}auth/logout`, {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        id: user.id
                    })
                })

                const request = await response.json();
                if (!response.ok || request.success === false) {
                    toast.error(request.message || 'Something went wrong', {id: 'something-error'});
                    return;
                }
                toast.success('Log out successful...', {id: 'success'});
                navigate('/account/login');
            }

            catch (error) {
                toast.error('Something went wrong', {id: 'network-error'});
            }
        }
    }

    // Array of links
    const LinkMap = [
        { id: 'friends', title: 'Friends', icon: <Users />, link: 'auth/view-friends', onclick: null, subText: 'Manage your friends and connections', iconColor: '#1461F5' },
        { id: 'subscription', title: 'Manage Subscription', icon: <CreditCard />, link: 'auth/manage-subsription', onclick: null, subText: 'View and manage your subscription plan', iconColor: '#8342E1' },
        { id: 'Change Password', title: 'Change Password', icon: <KeyRound />, link: 'auth/change-password', onclick: null, subText: 'Update your password for better security', iconColor: '#F3950D' },
        { id: 'contact-us', title: 'Contact us', icon: <MessageCircle />, link: 'auth/contact-us', onclick: null, subText: 'Get help and support from our team', iconColor: '#07968F' },
        { id: 'logout', title: 'Log out', icon: <LogOut />, link: 'auth/logout', onclick: Logout, subText: 'Sign out from your account', iconColor: '#EF413D' }
    ]

    // for general settings dropdown
    const [dropDown, setDropDown] = useState(false);
    const handleDropDown = () => {
        setDropDown(!dropDown);
    }

    useEffect(() => {
        document.title = `Profile - ${import.meta.env.VITE_APP_NAME}`;
    }, [])

    const GeneralSettingsProp = [
        { id: 1, title: 'Profile Information', subText: 'Update your personal information and profile details', icon: <User2 /> },
        { id: 2, title: 'Privacy Settings', subText: 'Manage who can see your information', icon: <Shield /> },
        { id: 3, title: 'Notification Preferences', subText: 'Choose what notification you want to receive', icon: <Bell /> },
        { id: 4, title: 'Language', subText: 'Select your preferred language', icon: <Earth /> },
    ];

    const borderStyle = {
        background: '#fff',
        // border: '1px solid #ECEFF3',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
        transition: 'all 0.25s ease',
        padding: '10px 4px',
    }

    return (
        <>
            {/* general settings */}
            <div className="py-3 px-3 rounded bg-white shadow my-3">
                <div className="d-flex justify-content-between align-items-center" onClick={handleDropDown}>
                    <div className="d-flex align-items-center">
                        <div>
                            <span className="text-success"><Cog /></span>
                        </div>
                        <div className="mx-2">
                            <span className="fw-bold text-secondary" style={{ fontSize: '15px', fontFamily: 'sans-serif' }}>General Settings</span>
                            <small className="d-block m-0 text-secondary" style={{ fontSize: '11px' }}>Manage your account, privacy and preferences</small>
                        </div>
                    </div>
                    <div>
                        <span className={`bi bi-${dropDown ? 'chevron-right': 'chevron-down'} fade show`} onClick={handleDropDown}></span>
                    </div>
                </div>
                {dropDown && (
                    <>
                        <div className="my-2" style={{ overflow: 'hidden' }}>
                            <div className="container">
                                {GeneralSettingsProp && (
                                    GeneralSettingsProp.map((item) => (
                                        <div className={`d-flex align-items-center justify-content-between mb-2`} style={borderStyle}>
                                            <div className="d-flex align-items-center">
                                                <div>
                                                    <span className="text-dark">{item.icon}</span>
                                                </div>
                                                <div className="ms-2">
                                                    <p className="m-0" style={{ fontSize: '15px' }}>{item.title}</p>
                                                    <small className="m-0" style={{ fontSize: '12px' }}>{item.subText}</small>
                                                </div>
                                            </div>
                                            <div>
                                                <span className="bi bi-chevron-right small"></span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* link other activities */}
            {LinkMap && (
                LinkMap.map((item) => (
                    <ProfileComponent 
                        key={item.id}
                        link={import.meta.env.VITE_APP_BASE_URL + `${item.link}`}
                        icon={item.icon}
                        title={item?.title}
                        onclick={item.onclick}
                        subText={item.subText}
                        iconColor={item.iconColor}
                    />
                ))
            )}

            {/* modal to update profile */}

        </>
    )
}

export default Profile;