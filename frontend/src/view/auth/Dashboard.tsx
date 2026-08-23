import { useNavigate } from "react-router";
import ChatRow from "./chat/ChatRow";
import { useEffect, useState } from "react";
import { fetchAllFriends } from "../../services/friendsService";

const Dashboard = () => {
    const navigate = useNavigate();
    const navigateChat = (email: any) => {
        navigate(`/auth/chat-window?user=${email}`);
    }

    /**
     * Fetch all friends
     * include for last message sent
     */
    interface FriendProps {
        firstname: string;
        lastname: string;
        email: string;
        id: number;
        avatar: string;
        length: any;
        map: any;
    }

    const [friends, setFriends] = useState<FriendProps | null>(null);
    const fetchFriends = async() => {
        try {
            const friends = await fetchAllFriends();
            if (friends) {
                setFriends(friends);
            }
        }

        catch (error) {
            console.log('An error occured while fetching all friends from: Dashboard');
        }
    }

    useEffect(() => {
        fetchFriends();
        document.title = `Dashboard - ${import.meta.env.VITE_APP_NAME}`;
    }, [])

    return ( 
        <div className="container-fluid px-0">
            {/* Chat List */}
            {friends && friends.length > 0 ? (
                friends.map((item: any) => (
                    <div className="list-group list-group-flush">
                        <ChatRow 
                            name={item.firstname + ' ' + item.lastname}
                            lastMsg="Saad: The build is passing!"
                            time="Monday" 
                            isUnread={true} 
                            profilePic="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvdXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
                            onClick={() => navigateChat(item.email)}
                        />
                    </div>
                ))
            ): (
                <>
                    <p>No friends found</p>
                </>
            )}

            
        </div>
    );
};

export default Dashboard;