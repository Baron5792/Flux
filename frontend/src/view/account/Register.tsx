import { LockKeyhole, Mail, User } from "lucide-react"
import { Inputs } from "../../components/Inputs"
import { WelcomePageTitle } from "../../components/WelcomeIntroTitle"
import { FluxButton } from "../../components/SubmitButton"
import { NavLink, useNavigate } from "react-router"
import { useState } from "react"
import React from "react"
import { toast } from "sonner"

interface RegisterProps {
    fullname: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const Register = () => {
    const [formData, setFormData] = useState<RegisterProps>({
        fullname: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const navigate = useNavigate();

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const toastId = toast.loading('Creating your account...', {id: 'creating-account'});
        try {
            const response = await fetch(`${import.meta.env.VITE_APP_API_URL}account/register`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const request = await response.json();
            if (!response.ok || request.success === false) {
                toast.error(request.message || 'Registration failed', { id: toastId });
                return;
            }

            toast.success('Registration successful...', {id: toastId});
            navigate('/account/login');

        }

        catch (error: any) {
            toast.error(error.message || 'Something went wrong', {id: toastId});
        }
    }

    return (
        <>
            <div>
                <WelcomePageTitle title="Create Account" />

                {/* form */}
                <div className="my-5">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="form-group col-12">
                                <div className="input-group my-4">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <User />
                                    </button>
                                    <Inputs value={formData.fullname} type="text" name="fullname" onChange={handleInput} placeholder="Full Name *" />
                                </div>

                                <div className="input-group">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <Mail />
                                    </button>
                                    <Inputs value={formData.email} type="email" name="email" onChange={handleInput} placeholder="Email *" />
                                </div>

                                {/* password */}
                                <div className="input-group my-4">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <LockKeyhole />
                                    </button>
                                    <Inputs value={formData.password} type="password" name="password" onChange={handleInput} placeholder="Password *" />
                                </div>

                                <div className="input-group my-4">
                                    <button type="button" className="btn btn-normal border rounded-pill">
                                        <LockKeyhole />
                                    </button>
                                    <Inputs value={formData.confirmPassword} type="password" name="confirmPassword" onChange={handleInput} placeholder="Confirm Password *" />
                                </div>

                                <div className="input-group my-5">
                                    <FluxButton type="submit" text="Create Account"/>
                                </div>
                            </div>


                            {/* dont have an account yet */}
                            <div>
                                <p>Already have an account? <NavLink to={'/account/login'} className={'text-success small'}>Login</NavLink></p>
                            </div>

                            {/* forgot password */}
                            {/* <div>
                                <NavLink to={'/account/forgot-account'} className={'text-success small'}>Forgot Password?</NavLink>
                            </div> */}
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Register;