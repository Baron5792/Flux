import { useEffect } from "react"
import { useOutletContext } from "react-router"

export const NewContactComponent = ({ avatar, name, email, confirmUser, declineRequest }: any) => {
    
    const { setBackButton }: any = useOutletContext();
    useEffect(() => {
        setBackButton(true);
        return () => setBackButton(false);
    }, [setBackButton])

    return (
        <>
            <div className="my-2">
                {/* create for newContacts */}
                <div className="d-flex justify-content-between py-2 p-3">
                    {/* image row */}
                    <div>
                        <div style={{ width: '40px', height: '40px', overflow: 'hidden' }} className="rounded-circle">
                            <img src={avatar} alt={`${import.meta.env.VITE_APP_NAME} user avatar`} className="w-100" />
                        </div>
                    </div>
                    <div>
                        <div>
                            <p className="text-truncate m-0" style={{ width: '140px', fontFamily: 'sans-serif', fontSize: '14px' }}>{name}</p>
                            <small className="d-inline-block text-truncate" style={{ width: '80px', fontSize: '12px' }}>{email}</small>
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-success btn-sm small mx-1" style={{ fontSize: '12px' }} onClick={confirmUser}>Confirm</button>
                        <button className="btn btn-danger btn-sm small" onClick={declineRequest} style={{ fontSize: '12px' }}>Reject</button>
                    </div>
                </div>
            </div>
        </>
    )
}