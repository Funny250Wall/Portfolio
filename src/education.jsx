
import React, { useState, useEffect } from 'react';

export default function Education() {
    const [educations, setEducations] = useState([]);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        firstname: '',
        lastname: '',
        email: '',
        completion: '',
        description: ''
    });

    const token = localStorage.getItem('token');

    let isAdmin = false;

    try {
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            isAdmin = payload.role === 'admin';
        }
    } catch (err) {
        isAdmin = false;
    }

    useEffect(() => {
        const fetchEducations = async () => {
            try {
                const response = await fetch(
                    'http://https://myportfolio-lkns.onrender.com/api/qualifications'
                );

                if (!response.ok) {
                    throw new Error('Unable to load education records');
                }

                const data = await response.json();
                setEducations(data);

            } catch (err) {
                setError(err.message);
            }
        };

        fetchEducations();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch(
    editingId
        ? `http://https://myportfolio-lkns.onrender.com/api/qualifications/${editingId}`
        : 'http://https://myportfolio-lkns.onrender.com/api/qualifications',
    {
        method: editingId ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Could not create education record');
            }

            if (editingId) {
                setEducations(current =>
                    current.map(education =>
                        education._id === editingId ? data : education
                    )
                );
            } else {
                setEducations(current => [...current, data]);
            }

            setEditingId(null);

            setFormData({
                title: '',
                firstname: '',
                lastname: '',
                email: '',
                completion: '',
                description: ''
            });

            setError('');

        } catch (err) {
            setError(err.message);
        }
    };
        const handleEdit = (education) => {
    setEditingId(education._id);

    setFormData({
        title: education.title,
        firstname: education.firstname,
        lastname: education.lastname,
        email: education.email,
        completion: education.completion
            ? new Date(education.completion).toISOString().split('T')[0]
            : '',
        description: education.description
    });
};

const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this education record?')) {
        return;
    }

    try {
        const response = await fetch(
            `http://https://myportfolio-lkns.onrender.com/api/qualifications/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || 'Could not delete education record');
        }

        setEducations(current =>
            current.filter(education => education._id !== id)
        );

    } catch (err) {
        setError(err.message);
    }
};
    return (
        <div>
            <h2>My Education</h2>
                        {isAdmin && (
                <section>
                    <h3>{editingId ? 'Edit Education' : 'Add Education'}</h3>

                    <form onSubmit={handleSubmit}>
                        <input
                            name="title"
                            placeholder="Education Title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="firstname"
                            placeholder="First Name"
                            value={formData.firstname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="lastname"
                            placeholder="Last Name"
                            value={formData.lastname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Completion Date:</label>
                        <input
                            name="completion"
                            type="date"
                            value={formData.completion}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Education Description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            {editingId ? 'Save Changes' : 'Add Education'}
                        </button>
                        {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setFormData({
                                    title: '',
                                    firstname: '',
                                    lastname: '',
                                    email: '',
                                    completion: '',
                                    description: ''
                                });
                            }}
                        >
                            Cancel
                        </button>
                    )}
                    </form>
                </section>
            )}
            {error && <p>{error}</p>}

            {educations.map((education) => (
                <div key={education._id}>
                    <h3>{education.title}</h3>
                    <p>{education.description}</p>
                    <p>
                        Completion Date: {
                            education.completion
                                ? new Date(education.completion).toLocaleDateString()
                                : 'Not specified'
                        }
                    </p>
                    {isAdmin && (
    <>
                            <button onClick={() => handleEdit(education)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(education._id)}>
                                Delete
                            </button>
                        </>
                    )}
                </div>
            ))}

            {educations.length === 0 && !error && (
                <p>No education records have been added yet.</p>
            )}
        </div>
    );
}