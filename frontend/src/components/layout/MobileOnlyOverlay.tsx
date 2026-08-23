import { Smartphone } from 'lucide-react';
import styles from '../../assets/css/MobileOnly.module.css';
import { NavLink } from 'react-router-dom';
import QRCode from 'react-qr-code';

const MobileOnlyOverlay = () => {
    const QR = (QRCode as any).QRCode || QRCode;
    return (
        <div className={`${styles['desktop-overlay']} d-none d-lg-flex flex-column align-items-center justify-content-center text-center p-5`}>
            <div className="bg-white p-5 rounded-4">
                <Smartphone size={64} className="text-success mb-4" />
                <h2 className="fw-bold fs-4">Mobile Experience Only</h2>
                <p className="text-muted small">
                    Flux is designed specifically for mobile devices. <br />
                    Please scan the QR code or open this link on your phone.
                </p>
                <div className="mt-4 p-3 bg-light rounded">
                    {/* You can put a placeholder for a QR code here later */}
                    <div className='bg-white p-3 rounded-4 bg-white block'>
                        <QR value={import.meta.env.VITE_APP_BASE_URL || "https://flux-chat.app"} size={200} />
                    </div>
                    <span className="text-uppercase fw-bold small">
                        <NavLink className={'text-decoration-none'} to={import.meta.env.VITE_APP_BASE_URL}>{import.meta.env.VITE_APP_DESKTOP_URL_NAME}</NavLink>
                    </span>
                </div>
            </div>  
        </div>
    );
};

export default MobileOnlyOverlay;