import React from 'react'
import axios from 'axios'
import { useState } from 'react';

const FeedbackForm = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('')
    const BASE_URL = "http://localhost:3000"


    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(`${BASE_URL}/addfeedback`, {
                name,
                email,
                message
            });
            console.log(response);
            setName("");
            setEmail("");
            setMessage("");
        }
        catch (err) {
            console.log(err);
        }
    }
    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="text" className="input" placeholder="My awesome page" value={name} onChange={(e) => setName(e.target.value)} />
                        <p className="label">You can edit page title later on from settings</p>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email</legend>
                        <input type="text" className="input" placeholder="My awesome page" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <p className="label">You can edit page title later on from settings</p>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Message</legend>
                        <textarea className="textarea" placeholder="Bio" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                        <p className="label">You can edit page title later on from settings</p>
                    </fieldset>
                    <button type="submit" className="btn btn-primary">SUBMIT</button>

                </form>
            </div>
        </>
    )
}

export default FeedbackForm