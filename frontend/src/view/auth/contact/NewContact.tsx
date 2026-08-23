import React, { useCallback, useEffect, useState } from "react";
import { NewContactComponent } from "../../../common/NewContactComponent"
import { User } from "lucide-react";
import { Modal } from "react-bootstrap";
import { Inputs } from "../../../components/ui/Inputs";
import { toast } from "sonner";
import { FluxButton } from "../../../components/ui/SubmitButton";
import Swal from "sweetalert2";
import { useOutletContext } from "react-router";
import { AcceptRequest } from "../../../services/Accept_Friend_Request";
import { VerifyExistence } from "../../../services/Verify-Existence";
import { AddNewUser } from "../../../services/add-new-user";

interface addUserProps {
    add_user_input: string;
}

interface userDataProp {
    id: number;
    firstname: string;
    lastname: string;
    avatar: string;
    email: string;
}


const NewContact = () => {
    const { setBackButton }: any = useOutletContext();

    /**
     * function to approve request here
     * @param id 
     * @returns {Promise<Object>}
     */
    const acceptRequest = async(id: number) => {
        if (!id) return;
        const swalAlert = await Swal.fire({
            title: 'Are you sure?',
            icon: 'warning',
            showCancelButton: true,
            cancelButtonColor: 'lightcoral',
            confirmButtonText: 'Accept',
            cancelButtonText: 'Cancel',
            confirmButtonColor: 'lightgreen'
        })

        if (swalAlert.isConfirmed) {
            const toasterId = toast.loading('Processing...', {id: 'accept'});
            try {
                const request = await AcceptRequest(id);
                if (request.success === false) {
                    toast.error(request.message || 'Something went wrong', {id: toasterId});
                    return;
                }
                fetchRequest();
            }

            catch (error) {
                toast.error('Something went wrong', {id: toasterId});
            }
        }
    }   

    const declineRequest = async(id: any) => {
        if (!id) return;
        const SwalAlert = await Swal.fire({
            title: 'Are you sure?',
            html: `<small style='color: red; font-size: 12px'>Request would be deleted!</small>`,
            icon: 'warning',
            showCancelButton: true,
            cancelButtonColor: 'lightcoral',
            cancelButtonText: 'Cancel',
            confirmButtonColor: 'lightgreen',
            confirmButtonText: 'Proceed'
        })

        if (SwalAlert.isConfirmed) {
            try {
                const response = await fetch(`${import.meta.env.VITE_APP_API_URL}decline/friend-request`, {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        sender_id: id
                    })
                })

                const request = await response.json();
                if (!response.ok || request.success === false) {
                    toast.error(request.message || 'Something went wrong', {id: 'something-error'});
                    return;
                }

                toast.success('Request has been deleted successfully', {id: 'success'});
                fetchRequest();
            }

            catch (error) {
                toast.error('Something went wrong', {id: 'error'});
            }
        }
    }

    const [modal, setModal] = useState(false);
    const handleAddUserModal = () => {
        setModal(true);
    }

    const [formData, setFormData] = useState<addUserProps>({
        add_user_input: ''
    })

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }       

    /**
     * validate if user exist
     */
    const [data, setData] = useState<userDataProp | null >(null);
    const submitAddUserRequest = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const toastId = toast.loading('Processing request...', {id: 'something-error'});
        if (!formData.add_user_input) {
            toast.warning('A valid email address is required.', {id: toastId});
            return false;
        }

        try {
            const request = await VerifyExistence(formData);
            if (request.success === false) {
                toast.error(request.message || "Something went wrong", {id: toastId});
                return false;
            }
            setData(request.data);
            console.log(request.data);
            toast.success('User has been found.', {id: toastId});
        }

        catch (error) {
            toast.error('Something went wrong', {id: toastId});
        }
    }


    // function to add a new user
    const addUser = async(userId: number) => {
        const toastId = toast.loading('Processing request...', {id: 'processing'});
        if (!userId) return;
        try {
            const request = await AddNewUser(userId);
            if (request.success === false) {
                toast.error(request.message || "Something went wrong", {id: toastId});
                return;
            }
            toast.success("Friend request sent...", {id: toastId});
            setModal(false);
            setFormData({
                add_user_input: ''
            })
            setData(null);
            console.log('Success');
        }

        catch (error) {
            toast.error('Something went wrong', {id: toastId});
        }
    }

    interface FriendRequest {
        id: number;
        firstname: string;
        lastname: string;
        email: string;
        avatar: string;
    }

    const [requestData, setRequestData] = useState<FriendRequest []>([]);
    const [loading, setLoading] = useState(true);
    const fetchRequest =  useCallback(async () => {
        try {
            const response = await fetch (`${import.meta.env.VITE_APP_API_URL}friend/fetch/all-friend-request`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            const request = await response.json();
            if (!response.ok || request.success === false) {
                toast.error(request.message || 'Something went wrong.');
                return;
            }

            setRequestData(request.data);
        }

        catch (error) {
            toast.error('Something went wrong', {id: 'something-error'});
        }

        finally {
            setLoading(false);
        }   
    }, [])

    /**
     * Hide written inputes when the modal is closed
     */
    const hideNewContactModal = () => {
        setModal(false);
        setFormData({
            add_user_input: ''
        });
        setData(null);
    }

    useEffect(() => {
        document.title = `Friend Request - ${import.meta.env.VITE_APP_NAME}`;
        fetchRequest();
        setBackButton(true);
        return () => setBackButton(false);
    }, [fetchRequest])

    if (loading) {
        return (
            <>
                <div className="text-center small text-secondary">
                    <span className="fa fa-spinner fa-spin mx-1"></span>
                    Processing
                </div>
            </>
        )
    }

    return (
        <>
            {/* intro of see friend request and add new friends */}
            <div className="d-flex justify-content-between my-4">
                <div>
                <p style={{ fontFamily: 'sans-serif', fontSize: '18px' }}>See friend requests</p>
                </div>
                <div>
                    <button type="button" className="btn btn-light btn-sm" onClick={handleAddUserModal}>
                        <span className="bi bi-plus"></span>
                        <span>Add</span>
                    </button>
                </div>
            </div>

            {/* map requests here */}
            <div>
                {requestData && (
                    requestData.length > 0 ? (
                        requestData.map((item) => (
                            <NewContactComponent 
                                key={item.id}
                                name={item.firstname + ' ' + item.lastname}
                                avatar={item.avatar ? (
                                    import.meta.env.VITE_APP_PROFILE_AVATAR + item.avatar
                                ): (
                                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvdXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
                                )}
                                email={item.email}
                                confirmUser={() => acceptRequest(item.id)}
                                declineRequest={() => declineRequest(item.id)}
                            />
                        ))
                    ): (
                        <>
                            <div className="text-center my-5">
                                <small>No request found</small>
                            </div>
                        </>
                    )
                )}
                
            </div>


            {/* modal for adding a new user */}
            <Modal show={modal} onHide={hideNewContactModal} centered>
                <div className="py-5 px-2">
                    <form onSubmit={submitAddUserRequest}>
                        <Inputs
                            type="text"
                            value={formData.add_user_input}
                            name="add_user_input"
                            onChange={handleInput}
                            placeholder="Enter recipient's email address"
                        />
                    </form>

                    {/* add user preview */}
                    {data && (
                        <div className="container text-center">
                            <div className="py-4">
                                <div className="rounded-circle border" style={{ width: '40px', height: '40px', overflow: 'hidden', margin: 'auto' }}>
                                    {data.avatar ? (
                                        <img src={data.avatar} alt={'avatar'} className="w-100" />
                                    ): (
                                        <span>
                                            <User />
                                        </span>
                                    )}
                                </div>
                                <div className="my-3" style={{ fontFamily: 'sans-serif' }}>
                                    <p className="m-0">{data.firstname + ' ' + data.lastname}</p>
                                    <small>{data.email}</small>
                                </div>
                                <div>
                                    <FluxButton type="button" text="Send Request" onClick={() => addUser(data.id)} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </Modal>
        </>
    )
}

export default NewContact