export const VerifyExistence = async (formData: any) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_APP_API_URL}friend/verify/friend-existence`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            return { success: false, message: 'Something went wrong' };
        }
    
        return await response.json();
    }

    catch (e) {
        return { success: false, message: 'Something went wrong' };
    }
}