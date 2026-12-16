import React from 'react';
import { useState } from 'react';
import axios from 'axios'
import { useEffect } from 'react';

const RecordedFeedback = () => {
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
        <>
            <div className='grid grid-cols-1 gap-4 place-items-center md:grid-cols-3'>
                {feedback.length > 0 ? feedback.map((fb) => (
                    <div key={fb._id} className="card card-dash bg-base-100 w-96">
                        <div className="card-body">
                            <h2 className="card-title">{fb.name}</h2>
                            <p>{fb.message}</p>
                            <p>{fb.email}</p>
                            <div className="card-actions justify-end">
                                <button className="btn btn-primary">Buy Now</button>
                            </div>
                        </div>
                    </div>
                )) : <p>No Feddbacks</p>}

            </div>
        </>
    );
}

export default RecordedFeedback;
