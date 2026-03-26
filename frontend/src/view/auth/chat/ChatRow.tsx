    import { User } from "lucide-react";

    const ChatRow = ({ name, lastMsg, time, isUnread, profilePic, onClick }: any) => {
        return (

            <>
                {/* chat row here */}
                <div className="d-flex align-items-center p-3 list-group-item-action cursor-pointer" 
                style={{ cursor: 'pointer', transition: 'background 0.2s' }} onClick={onClick}>
                    
                    {/* 1. Avatar with Online Status */}
                    <div className="position-relative me-3">
                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center border"
                            style={{ width: '40px', height: '40px', overflow: 'hidden' }}>
                            {profilePic ? <img src={profilePic} alt={name} className="w-100" /> : <User size={24}className="text-muted" />}
                        </div>
                        <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-light rounded-circle" 
                            style={{ width: '12px', height: '12px' }}></span>
                    </div>

                    {/* 2. Chat Info */}
                    <div className="flex-grow-1 min-width-0">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="mb-0 fw-bold text-truncate" style={{ maxWidth: '150px', fontFamily: 'sans-serif' }}>{name}</h6>
                            <small className={isUnread ? "text-success fw-bold" : "text-muted"}>{time}</small>
                        </div>
                        
                        <div className="d-flex justify-content-between align-items-center">
                            <p className={`mb-0 text-truncate small ${isUnread ? "text-dark fw-semibold" : "text-muted"}`} 
                            style={{ maxWidth: '200px' }}>
                                {lastMsg}
                            </p>
                            {isUnread && (
                                <span className="badge rounded-pill bg-success" style={{ fontSize: '0.7rem' }}>2</span>
                            )}
                        </div>
                    </div>
                </div>
            </>
        )
    }

    export default ChatRow;