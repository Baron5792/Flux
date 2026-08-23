import { Routes, Route } from 'react-router-dom';
import Welcome from './components/layout/Welcome';
import { IntroSpeed } from './view/welcome/IntroSpeed';
import MobileOnlyOverlay from './components/layout/MobileOnlyOverlay';
import { IntroConnect } from './view/welcome/IntroConnect';
import { IntroGetStarted } from './view/welcome/IntroGetStarted';
import AccountLayout from './components/layout/Account';
import { Login } from './view/account/Login';
import { Toaster } from 'sonner';
import Register from './view/account/Register';
import Dashboard from './view/auth/dashboard';
import { AuthLayout } from './components/layout/authLayout';
import { ChatWindow } from './view/auth/chat/ChatWindow';
import NewContact from './view/auth/contact/newContact';
import Profile from './view/auth/profile';
import ViewFriends from './view/auth/contact/viewFriends';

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
                    <Route element={<Profile />} path='profile' />
                    <Route element={<ViewFriends />} path='view-friends' />
                </Route>
            </Routes>

            <Toaster duration={2000} position='top-center' />
        </>
    )
}

export default App;