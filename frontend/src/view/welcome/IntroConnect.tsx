import styles from '../../assets/css/Welcome.module.css';
import { FluxButton } from '../../components/ui/SubmitButton';
import { NavLink } from 'react-router';

export const IntroConnect = () => {
    return (
        <>
            <div className={'text-center'}>
                <div className={styles['preview-text-container']}>
                    <p>Connect Instantly</p>
                    <p>Reach out to friends and colleagues across the globe. Join rooms, share ideas, and keep the conversation alive.</p>
                </div>
                <div>
                    <NavLink to={'/get-started'}>
                        <FluxButton text="Proceed" />
                    </NavLink>
                </div>
            </div>
        </>
    )
}