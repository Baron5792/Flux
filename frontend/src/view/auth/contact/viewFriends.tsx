import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { NavLink } from "react-router";
import { fetchAllFriends } from "../../../services/friendsService";
import UnknownImg from '../../../assets/images/avatar/avatar.jfif';

const ViewFriends = () => {
    const navigate = useNavigate();
    const { setBackButton }: any = useOutletContext();
    useEffect(() => {
        document.title = `View Friends - ${import.meta.env.VITE_APP_NAME}`;
        setBackButton(true);
        return () => setBackButton(false);
    }, [])

    const viewFriendRequest = () => {
        navigate('/auth/new-contact');
    }

    interface FriendProps {
        firstname: string;
        lastname: string;
        email: string;
        id: number;
        avatar: string;
        length: any;
        map: any;
    }

    const [data, setData] = useState<FriendProps | null>(null);
    const [loading, setLoading] = useState(true);
    const fetchFriends = async () => {
        const friends = await fetchAllFriends();
        if (friends) {
            setData(friends);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchFriends();
    }, [])

    if (loading) {
        return (
            <>
                <div className="my-5 text-center">
                    <small className="fa fa-spinner fa-spin"></small>
                </div>
            </>
        )
    }

    return (
        <>
            {/* intro for view friends */}
            <div className="d-flex justify-content-between align-items-center my-4">
                <div>
                    <p style={{ fontFamily: 'sans-serif', fontSize: '18px', margin: '0px' }}>Friend List</p>
                </div>
                <div>
                    <button type="button" className="btn btn-light btn-sm" onClick={viewFriendRequest}>
                        <span className="bi bi-plus"></span>
                        <span>See friend requests</span>
                    </button>
                </div>
            </div>

            {/* friend layout */}
            {data && data.length > 0 ? (
                data.map((friend: any) => (
                    <NavLink to={`${import.meta.env.VITE_APP_CHAT}${friend.email}`} className={'my-2 text-decoration-none text-secondary'} key={friend.id}>
                        <div className="d-flex align-items-center py-2 p-3">
                            {/* image row */}
                            <div>
                                <div style={{ width: '40px', height: '40px', overflow: 'hidden' }} className="rounded-circle">
                                    <img src={friend.avatar ? friend.avatar: UnknownImg} alt={`${import.meta.env.VITE_APP_NAME} avatar`} className="w-100" />
                                </div>
                            </div>
                            <div className="mx-3">
                                <div>
                                    <p className="text-truncate m-0" style={{ width: '140px', fontFamily: 'sans-serif', fontSize: '14px' }}>{friend.firstname + ' ' + friend.lastname}</p>
                                    <small className="d-inline-block text-truncate" style={{ width: '200px', fontSize: '12px' }}>{friend.email}</small>
                                </div>
                            </div>
                        </div>
                    </NavLink>
                ))
            ): (
                <div className="my-5 text-center">
                    <small>No friends found</small>
                </div>
            )}
        </>
    )
}


export default ViewFriends;