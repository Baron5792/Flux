import { useNavigate } from 'react-router';
import styles from '../../assets/css/Welcome.module.css';
import { FluxButton } from '../../components/ui/SubmitButton';
import Cookies from 'js-cookie';

export const IntroGetStarted = () => {
    const navigate = useNavigate();
    const handleWelcomeCompletion = () => {
        Cookies.set('flux_welcome_completed', 'true', { expires: 365 });
        navigate('/account/login');
    }
    return (
        <>
            <div className={'text-center'}>
                <div className={styles['preview-text-container']}>
                    <p>Hello, Let's Chat</p>
                    <p>Having lots of friends will make your life more colorful.</p>
                </div>
                <div>
                    <FluxButton onClick={handleWelcomeCompletion} type='button' text="Get Started" />
                </div>
            </div>
        </>
    )
}