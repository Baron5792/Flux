import { toast } from "sonner"

export const chatOpenAuthentication = async(chatId: string, onFailure: () => void) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_APP_API_URL}verify/chat-authentication`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: chatId
            })
        })

        const request = await response.json();
        if (!response.ok || request.success === false) {
            toast.error(request.message || 'Something went wrong', {id: 'something-error'});
            onFailure();
            return null;
        }
        return request.data;
    }

    catch (error) {
        toast.error('Something went wrong', {id: 'network-error'});
    }
}