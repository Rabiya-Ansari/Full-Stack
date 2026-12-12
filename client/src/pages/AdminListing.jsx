import axios from 'axios';
import React, { useEffect, useState } from 'react';

const AdminListing = () => {
    const [feedback, setFeedback] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editFeedback, setEditFeedback] = useState({
        name: "",
        email: "",
        message: ""
    });
    const BASE_URL = "http://localhost:3000";

    const fetchFeedback = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/feedbacks`);
            setFeedback(response.data.feedbacks);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchFeedback();
    }, []);
    const handleEditClick = (ef) => {
        setEditingId(ef._id);
        setEditFeedback({
            name: ef.name,
            email: ef.email,
            message: ef.message
        });
    };
    console.log(editFeedback);

    // const handleUpdate = async (id) => {
    //     try {
    //         await axios.put(`${BASE_URL}/feedbacks/${id}`, editFeedback);
    //         setEditingId(null);
    //         fetchFeedback();
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>Index</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {feedback.length > 0 ? feedback.map((ef, index) => (
                            <tr key={ef._id}>
                                <th>{index + 1}</th>
                                <td>
                                    {editingId === ef._id ? (
                                        <input
                                            type="text"
                                            className="border border-gray-300 p-1 rounded"
                                            value={editFeedback.name}
                                            onChange={(e) => setEditFeedback({ ...editFeedback, name: e.target.value })}
                                        />
                                    ) : (
                                        ef.name
                                    )}
                                </td>
                                <td>
                                    {editingId === ef._id ? (
                                        <input
                                            type="text"
                                            className="border border-gray-300 p-1 rounded"
                                            value={editFeedback.email}
                                            onChange={(e) => setEditFeedback({ ...editFeedback, email: e.target.value })}
                                        />
                                    ) : (
                                        ef.email
                                    )}
                                </td>
                                <td>
                                    {editingId === ef._id ? (
                                        <input
                                            type="text"
                                            className="border border-gray-300 p-1 rounded"
                                            value={editFeedback.message}
                                            onChange={(e) => setEditFeedback({ ...editFeedback, message: e.target.value })}
                                        />
                                    ) : (
                                        ef.message
                                    )}
                                </td>
                                <td className="space-x-2">
                                    {editingId === ef._id ? (
                                        <>
                                            <button 
                                                className="btn btn-soft btn-success" 
                                                onClick={() => handleUpdate(ef._id)}
                                            >
                                                Save
                                            </button>
                                            <button 
                                                className="btn btn-soft btn-warning" 
                                                onClick={() => setEditingId(null)}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button 
                                                className="btn btn-soft btn-warning" 
                                                onClick={() => handleEditClick(ef)}
                                            >
                                                Edit
                                            </button>
                                            <button className="btn btn-soft btn-error">
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="text-center">No feedback</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminListing;
