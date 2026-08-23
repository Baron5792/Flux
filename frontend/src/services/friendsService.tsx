export const fetchAllFriends = async() => {
    try {
        const response = await fetch (`${import.meta.env.VITE_APP_API_URL}friend/fetch/all-friends`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const request = await response.json();
        if (!response.ok || request.status === false) {
            console.log(request.message);
            return; 
        }

        return request.data;
    }

    catch (error) {
        console.log("Internal server error: ", error);
        return null;
    }
}