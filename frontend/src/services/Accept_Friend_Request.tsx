export const AcceptRequest = async (id: number) => {
    try {
        const response = await fetch (`${import.meta.env.VITE_APP_API_URL}friend/accept/friend-request`, {
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                id: id
            })
        });

        if (!response.ok) {
            return { success: false, message: 'Server returned with an error' };
        }

        return await response.json();
    }

    catch (e) {
        return { success: false, message: 'Something went wrong: ', e };
    };
}