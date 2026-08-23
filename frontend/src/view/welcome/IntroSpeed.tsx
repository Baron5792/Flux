import { useEffect } from "react"
import { NavLink } from "react-router";
import { FluxButton } from "../../components/ui/SubmitButton";
import styles from '../../assets/css/Welcome.module.css'

export const IntroSpeed = () => {
    useEffect(() => {
        document.title = `Stay in the Flow - ${import.meta.env.VITE_APP_NAME}`;
    }, [])

    return (
        <>
            <div className={'text-center'}>
                <div className={styles['preview-text-container']}>
                    <p>Stay in the flow</p>
                    <p>Experience real-time messaging that moves as fast as you do. No delays, just instant connection with {import.meta.env.VITE_APP_NAME}</p>
                </div>
                <div>
                    <NavLink to={'/connect'}>
                        <FluxButton text="Proceed" />
                    </NavLink>
                </div>
            </div>
        </>
    )
}