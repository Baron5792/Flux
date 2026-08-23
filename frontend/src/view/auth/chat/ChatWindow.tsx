import { Send, Paperclip } from "lucide-react";
import { useOutletContext } from "react-router";
import { useEffect } from "react";
import { useSearchParams } from "react-router";

export const ChatWindow = () => {
    const { setBackButton, setChatParams, setData }: any = useOutletContext();
    const [searchParams] = useSearchParams();
    const userId = searchParams.get('user');

    useEffect(() => {
        document.title = `Chat view - ${import.meta.env.VITE_APP_NAME}`;
        setChatParams(true);
        setBackButton(true);
        return () => {
            setBackButton(false);
            setChatParams(false);
            setData(null);
        }
    }, [setBackButton, setChatParams, userId, setData]);

    return (
        <div className="d-flex flex-column" style={{ height: '80vh' }}>
            
            {/* 1. Message Area (Scrollable) */}
            <div className="flex-grow-1 overflow-y-auto px-3 py-4" style={{ scrollbarWidth: 'none' }}>
                
                {/* Receiver Message */}
                <div className="d-flex mb-3">
                    <div className="bg-light p-3 rounded-4 shadow-sm" style={{ maxWidth: '75%', borderRadius: '0 15px 15px 15px' }}>
                        <p className="mb-0 small text-dark">Hey Saed! Have you checked the new database schema I sent earlier? 🚀</p>
                        <small className="text-muted d-block text-end mt-1" style={{ fontSize: '0.65rem' }}>10:42 AM</small>
                    </div>
                </div>

                {/* Sender Message (You) */}
                <div className="d-flex mb-3 justify-content-end">
                    <div className="bg-success text-white p-3 shadow-sm" style={{ maxWidth: '75%', borderRadius: '15px 15px 0 15px' }}>
                        <p className="mb-0 small">Working on it right now. The Node.js controller looks solid. I'll push the changes soon.</p>
                        <small className="text-white-50 d-block text-end mt-1" style={{ fontSize: '0.65rem' }}>10:45 AM</small>
                    </div>
                </div>
            </div>

            {/* 2. Input Area (Fixed at bottom of this container) */}
            <div className="p-3 bg-white border-top">
                <div className="d-flex align-items-center gap-2 bg-light rounded-pill px-3 py-2">
                    {/* <button className="btn p-0 text-muted"><Smile size={22} /></button> */}
                    <button className="btn p-0 text-muted"><Paperclip size={20} /></button>
                    
                    <input 
                        type="text" 
                        className="form-control border-0 bg-transparent shadow-none" 
                        placeholder="Type a message..." 
                        style={{ fontSize: '0.9rem' }}
                    />
                    
                    <button className="btn btn-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px' }}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}