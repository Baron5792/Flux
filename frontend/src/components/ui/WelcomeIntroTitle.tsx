import styles from '../../assets/css/WelcomeTitle.module.css';

interface WelcomePageProps {
    title: string;
    subtitle?: string;
}

export const WelcomePageTitle = (props: WelcomePageProps) => {
    return (
        <>
            <div>
                <p className={styles['welcome-title']}>{props.title}</p>
                <p className={styles['welcome-subtitle']}>{props.subtitle}</p>
            </div>
        </>
    )
}