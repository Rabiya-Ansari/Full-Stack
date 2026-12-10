import axios from 'axios';
import React, { useEffect, useState } from 'react';

const AdminListing = () => {
    const [feedback, setFeedback] = useState([]);
    const BASE_URL = "http://localhost:3000"

    const fetchFeedback = async () => {
        try {

            const response = await axios.get(`${BASE_URL}/feedbacks`);
            console.log(response.data.feedbacks);
            setFeedback(response.data.feedbacks)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchFeedback()
    }, []);
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Index</th>
                            <th>Name</th>
                            <th>Job</th>
                            <th>Favorite Color</th>
                        </tr>
                    </thead>
                    <tbody>
                       
                        <tr>
                            <th>1</th>
                            <td>Cy Ganderton</td>
                            <td>Quality Control Specialist</td>
                            <td>Blue</td>
                        </tr>
                      
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminListing;
