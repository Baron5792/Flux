const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');

const acceptFriendRequest = async (req, res) => {
    try {
        const { id } = req.body;
        const userId = req.user.userId;

        // verify that that the user still exist
        const [verifyId] = await connection.execute('SELECT id FROM users WHERE id = ?', [id]);
        if (verifyId.length === 0) {
            console.error("User doesn't exist in the accept-friend-request");
            return res.status(404).json({ success: false, message: 'Something went wrong' });
        }

        // verify that the request still exist
        const [verifyRequest] = await connection.execute('SELECT * FROM friend_requests WHERE sender_id = ? AND receiver_id = ?', [id, userId]);
        if (verifyRequest.length === 0) {
            return res.status(400).json({ success: false, message: 'An error occured while processing your request' });
        }

        // fecth users name with ID
        const [fetchInfo] = await connection.execute('SELECT firstname, lastname FROM users WHERE id = ?', [id]);
        const info = fetchInfo[0];

        // check if they're friends already
        const [verifyRelationship] = await connection.execute('SELECT id FROM friends WHERE (your_id = ? AND friend_id  = ?) OR (your_id = ? AND friend_id) = ?', [userId, id, id, userId]);
        if (verifyRelationship.length === 1) {
            return res.status(400).json({ success: false, message: `You are already friends with ${info.firstname + ' ' + info.lastname}.` })
        }

        // create a new friend
        const [updateFriendsList] = await connection.execute('INSERT INTO friends (your_id, friend_id) VALUES (?, ?)', [userId, id]);
        if (updateFriendsList.affectedRows === 0) {
            console.error('An error occured while updating the friends table')
            return res.status(400).json({ success: false, message: 'An error occured during the  process' });
        }

        // delete from friend request if successful
        const [deleteRequest] = await connection.execute('DELETE FROM friend_requests WHERE (sender_id = ? AND receiver_id = ?) OR (receiver_id = ? AND sender_id = ?)', [userId, id, userId, id]);

        if (deleteRequest.affectedRows === 0) {
            console.error('An error occured while deleting request from the friend request table');
            return res.status(400).json({ success: false, message: 'Something went wrong' });
        }

        return res.status(200).json({ success: true, message: 'Success' });
    }

    catch (error) {
        console.error('Accept friend request', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}



/**
 * Fetch all friends
 */
const fetchAllFriends = async (req, res) => {
    try {
        const userId = req.user.userId;
        const [fetchUsers] = await connection.execute('SELECT your_id, friend_id FROM friends WHERE your_id = ? OR friend_id = ? ORDER BY created_at DESC', [userId, userId]);
        if (fetchUsers.length === 0) {
            return res.status(200).json({ success: true, data: [] });
        }

        // fetch sender id in array of values
        const friendIds = fetchUsers.map(u => u.friend_id);

        // assign each of them to their relative placeholders
        const placeholder = friendIds.map(() => '?').join(',');

        // SQL query
        const [friends] = await connection.execute(`
            SELECT id, firstname, lastname, email, avatar FROM users WHERE id IN (${placeholder})
        `, friendIds);

        /**
         * Fetch last message sent from the sender
         */
        // const [lastMessage] = await connection.execute(`
        //     SELECT 
        // `)

        return res.status(200).json({ success: true, data: friends });
    }

    catch (error) {
        console.error('Fetch all users error: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}



/**
 * Decline Friends request
 */
const deleteRequest = async (req, res) => {
    const { sender_id } = req.body;
    const userId = req.user.userId;
    if (!sender_id) {
        return res.status(400).json({ success: false, message: 'Invalid JSON format' });
    }

    try {
        // verify that request exist
        const [verifyRequest] = await connection.execute('SELECT id FROM friend_requests WHERE receiver_id = ? AND sender_id = ?', [userId, sender_id]);
        if (verifyRequest.length === 0) {
            return res.status(404).json({ success: false, message: 'No request found' });
        }

        // delete the request
        const [deleteRequest] = await connection.execute('DELETE FROM friend_requests WHERE receiver_id = ? AND sender_id = ?', [userId, sender_id]);
        if (deleteRequest.affectedRows === 0) {
            console.error('An error occured while deleting friend request');
            return res.status(400).json({ success: false, message: 'An error occured while processing request' });
        }

        return res.status(200).json({ success: true, message: 'Success' });
    }

    catch (error) {
        console.error('Internal server error: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}


/**
 * Fetch all friend request
 */
const fetchAllRequest = async (req, res) => {
    const userId = req.user.userId;
    try {
        // FETCH USERS DATA FROM THE SEND REQUEST TABLE USING ID
        const [request] = await connection.execute('SELECT sender_id FROM friend_requests WHERE receiver_id = ?', [userId]);
        if (request.length === 0) {
            return res.status(200).json({ success: true, data: [] })
        }

        // map just the sender id into an array
        const senderIds = request.map(r => r.sender_id);

        // fetch the users profiles for those specific IDs
        const placeholders = senderIds.map(() => '?').join(',');

        const [users] = await connection.execute(`
            SELECT id, firstname, lastname, email, avatar FROM users WHERE id IN (${placeholders})    
        `, senderIds);

        return res.status(200).json({ success: true, data: users });
    }

    catch (error) {
        console.error('Internal server error', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}



/**
 * Send friend request
 * @param
 */
const sendFriendRequest = async (req, res) => {
    const { userId } = req.body;
    const senderId = req.user.userId;
    try {
        if (!userId) {
            return res.status(400).json({ success: false, message: 'Invalid JSON format' });
        }

        // verify user exist
        const [verifyExistence] = await connection.execute('SELECT id FROM users WHERE id = ?', [userId]);
        if (verifyExistence.length === 0) {
            return res.status(400).json({ success: false, message: 'User does not exist' });
        }

        // verify if request has been sent already
        const [checkRequests] = await connection.execute('SELECT * FROM friend_requests WHERE sender_id = ? AND receiver_id = ? LIMIT 1', [senderId, userId]);
        if (checkRequests.length === 1) {
            return res.status(400).json({ success: false, message: 'Request has been sent already' });
        }

        // send a new request
        const [sendNewRequest] = await connection.execute('INSERT INTO friend_requests (sender_id, receiver_id) VALUES (?, ?)', [senderId, userId]);

        if (sendNewRequest.affectedRows === 1) {
            return res.status(201).json({ success: true, message: 'Success' });
        }

        return res.status(500).json({ success: false, message: 'An internal server error occured.' })
    }

    catch (error) {
        console.error(`Internal error: `, error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}


/**
 * Verify friends existence
 */
const confirmFriendsExistence = async (req, res) => {
    const { add_user_input } = req.body;

    try {
        // verify email exist
        const userId = req.user.userId;
        const [verifyEmail] = await connection.execute("SELECT * FROM users WHERE id != ? AND email = ?", [userId, add_user_input]);
        if (verifyEmail.length === 0) {
            return res.status(404).json({ success: false, message: 'No user found.' });
        }

        const user = verifyEmail[0];
        const userData = {
            id: user.id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            avatar: user.avatar,
        }

        return res.status(200).json({ success: true, data: userData })
    }

    catch (error) {
        console.error('Internal server error: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}




module.exports = { acceptFriendRequest, fetchAllFriends, deleteRequest, fetchAllRequest, sendFriendRequest, confirmFriendsExistence }