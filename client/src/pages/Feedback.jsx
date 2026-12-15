import React from 'react'
import axios from 'axios'
import { useState } from 'react';
import toast from 'react-hot-toast'

const Feedback = () => {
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
            toast.success(response.data.message)
            setName("");
            setEmail("");
            setMessage("");
        }
        catch (err) {
            console.log(err);
        }
    }
    const editFeedback=async()=>{
        try {
            
        } catch (error) {
            
        }
    }
    return (
        <>
            <div>
                <div
                    className="hero hight[20]"
                    style={{
                        backgroundImage:
                            "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                    }}
                >
                    <div className="hero-overlay"></div>
                    <div className="hero-content text-neutral-content text-center">
                        <div className="max-w-md">
                            <h1 className="mb-5 text-5xl font-bold">FeedBack</h1>
                            <p className="mb-5">
                                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                                quasi. In deleniti eaque aut repudiandae et a id nisi.
                            </p>
                            <button className="btn btn-primary">Get Started</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 items-center min-h-screen gap-6 p-4'>
                <div className="image-container">
                    <img src="./feedback.jpg" alt="" />
                </div>
                <div className='display flex justify-self-center flex-col w-[400px]'>
                    <h1 className='font-bold text-2xl '>Feedback Form</h1>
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

            </div>
        </>
    )
}

export default Feedback