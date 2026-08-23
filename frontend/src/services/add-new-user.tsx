export const AddNewUser = async(userId: number) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_APP_API_URL}friend/send/friend-request`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: userId
            })
        })

        if (!response.ok) {
            console.log("Add user server API responded wrongly");
            return { success: false, message: 'Something went wrong' };
        }

        return await response.json();
    }

    catch (e) { 
        console.log(e);
        return { success: false, message: 'Something went wrong' };
    }
}