export const FetchAllFriendsServive = async () => {
    try {
        const response = await fetch (`${import.meta.env.VITE_APP_API_URL}fetch-all-friends`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        if (!response.ok) {
            return ({ status: false, message: 'An unexpected error has occured' });
        }

        return await response.json();
    }

    catch (error) {
        return ({ success: false, message: 'Something went wrong' });
    }
}