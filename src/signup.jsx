
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        try {
            const response = await fetch('http://https://myportfolio-lkns.onrender.com/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed');
            }

            navigate('/signin');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Sign Up</h1>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input name="name" value={formData.name}
                        onChange={handleChange} required />
                </div>

                <div>
                    <label>Email:</label>
                    <input type="email" name="email"
                        value={formData.email}
                        onChange={handleChange} required />
                </div>

                <div>
                    <label>Password:</label>
                    <input type="password" name="password"
                        value={formData.password}
                        onChange={handleChange} required />
                </div>

                <button type="submit">Create Account</button>
            </form>
        </div>
    );
}

export default Signup;
