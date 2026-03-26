import { Routes, Route } from 'react-router';
import Welcome from './view/Welcome';
import { IntroSpeed } from './view/welcome/IntroSpeed';
import MobileOnlyOverlay from './view/MobileOnlyOverlay';
import { IntroConnect } from './view/welcome/IntroConnect';
import { IntroGetStarted } from './view/welcome/IntroGetStarted';
import AccountLayout from './view/Account';
import { Login } from './view/account/Login';
import { Toaster } from 'sonner';
import Register from './view/account/Register';
import Dashboard from './view/auth/Dashboard';
import { AuthLayout } from './view/authLayout';
import { ChatWindow } from './view/auth/chat/ChatWindow';
import NewContact from './view/auth/contact/NewContact';

const App = () => {
    return (
        <>
            <MobileOnlyOverlay />
            <Routes>
                <Route element={<Welcome />} path='/'>
                    <Route element={<IntroSpeed />} index />
                    <Route element={<IntroConnect />} path='connect' />
                    <Route element={<IntroGetStarted />} path='get-started' />
                </Route>

                {/* account route */}
                <Route element={<AccountLayout />} path='account'>
                    <Route element={<Login />} path='login' />
                    <Route element={<Register />} path='register' />
                </Route>

                {/* authenticated route */}
                <Route element={<AuthLayout />} path='auth'>
                    <Route element={<Dashboard />} path='dashboard' />
                    <Route element={<ChatWindow />} path='chat-window' />
                    <Route element={<NewContact />} path='new-contact' />
                </Route>
            </Routes>

            <Toaster richColors duration={2000} position='top-center' />
        </>
    )
}

export default App;