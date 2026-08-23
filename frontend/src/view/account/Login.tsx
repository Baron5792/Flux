import { LockKeyhole, Mail } from "lucide-react"
import { Inputs } from "../../components/ui/Inputs"
import { WelcomePageTitle } from "../../components/ui/WelcomeIntroTitle"
import { FluxButton } from "../../components/ui/SubmitButton"
import { NavLink } from "react-router"
import React, { useState, type ChangeEvent } from "react"
import { toast } from "sonner"

interface loginInputProps {
    email: string;
    password: string;
}

export const Login = () => {
    // const navigate = useNavigate();

    const [formData, setFormData] = useState<loginInputProps>({
        email: '',
        password: ''
    })

    const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmission = async(event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const toastId = toast.loading('Procesing your request...', {id: 'loggin in'});

        if (!formData.email || !formData.password) {
            toast.warning('All fields are required.', {id: toastId});
            return false;
        }

        try {
            const response = await fetch (`${import.meta.env.VITE_APP_API_URL}auth/login`, {
                method: 'POST',
                credentials: 'include',
                body: JSON.stringify(formData),
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            const request = await response.json();

            if (!response.ok || request.success === false) {
                toast.warning(request.message || 'Something went wrong', {id: toastId});
                return;
            }

            // navigate('/auth/dashboard');
            toast.success('success', {id: toastId});
            window.location.href = "/auth/dashboard";
        }

        catch (error: any) {
            toast.error(error.message, {id: toastId});
        }
    }

    return (
        <>
            <div>
                <WelcomePageTitle title="Log in to your account" />

                {/* form */}
                <div className="my-5">
                    <form onSubmit={handleSubmission}>
                        <div className="row">
                            <div className="form-group col-12">
                                <div className="input-group">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <Mail />
                                    </button>
                                    <Inputs value={formData.email} name="email" onChange={handleInput} type="email" placeholder="Email *" />
                                </div>

                                {/* password */}
                                <div className="input-group my-4">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <LockKeyhole />
                                    </button>
                                    <Inputs value={formData.password} name="password" onChange={handleInput} type="password" placeholder="Password *" />
                                </div>

                                <div className="input-group my-5">
                                    <FluxButton type="submit" text="Login" />
                                </div>
                            </div>


                            {/* dont have an account yet */}
                            <div>
                                <p>Don't have an account yet? <NavLink to={'/account/register'} className={'text-success small'}>Register</NavLink></p>
                            </div>

                            {/* forgot password */}
                            <div>
                                <NavLink to={'/account/forgot-account'} className={'text-success small'}>Forgot Password?</NavLink>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}