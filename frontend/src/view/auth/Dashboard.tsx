import { useNavigate } from "react-router";
import ChatRow from "./chat/ChatRow";

const Dashboard = () => {
    const navigate = useNavigate();
    const navigateChat = () => {
        navigate('/auth/chat-window');
    }
    return (
        <div className="container-fluid px-0">
            {/* Chat List */}
            <div className="list-group list-group-flush">
                <ChatRow 
                    name="Project Group" 
                    lastMsg="Saad: The build is passing!" 
                    time="Monday" 
                    isUnread={false} 
                    profilePic="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvdXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
                    onClick={navigateChat}
                />
            </div>
        </div>
    );
};

export default Dashboard;