
import React, { useState, useEffect } from 'react';
import placeImage from './assets/project/placeholder.png';
import pdashImage from './assets/project/pixelDash.png';

export default function Project() {
    const [projects, setProjects] = useState([]);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        firstname: '',
        lastname: '',
        email: '',
        completionDate: '',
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
        const fetchProjects = async () => {
            try {
                const response = await fetch('http://https://myportfolio-lkns.onrender.com/api/projects');

                if (!response.ok) {
                    throw new Error('Unable to load projects');
                }

                const data = await response.json();
            setProjects(data);

            setEditingId(null);
                setProjects(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProjects();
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
            ? `http://https://myportfolio-lkns.onrender.com/api/projects/${editingId}`
            : 'http://https://myportfolio-lkns.onrender.com/api/projects',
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
                throw new Error(
            data.message || data.error || `Request failed: ${response.status}`
    );
}

            if (editingId) {
                setProjects(current =>
                    current.map(project =>
                        project._id === editingId ? data : project
                    )
                );
            } else {
                setProjects(current => [...current, data]);
            }

            setEditingId(null);

            setFormData({
                title: '',
                firstname: '',
                lastname: '',
                email: '',
                completionDate: '',
                description: ''
            });

            setError('');
        } catch (err) {
            setError(err.message);
        }
    };
    const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
        return;
    }

    try {
        const response = await fetch(`http://https://myportfolio-lkns.onrender.com/api/projects/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Could not delete project');
        }

        setProjects(current =>
            current.filter(project => project._id !== id)
        );

    } catch (err) {
        setError(err.message);
    }
};
const handleEdit = (project) => {
    setEditingId(project._id);

    setFormData({
        title: project.title,
        firstname: project.firstname,
        lastname: project.lastname,
        email: project.email,
        completionDate: project.completionDate
            ? new Date(project.completionDate).toISOString().split('T')[0]
            : '',
        description: project.description
    });
};

    return (
        <div>
            <h1>My Projects</h1>

            {isAdmin && (
                <section>
                    <h2>{editingId ? 'Edit Project' : 'Add a Project'}</h2>

                    <form onSubmit={handleSubmit}>
                        <input name="title" placeholder="Project Title"
                            value={formData.title} onChange={handleChange} required />

                        <input name="firstname" placeholder="First Name"
                            value={formData.firstname} onChange={handleChange} required />

                        <input name="lastname" placeholder="Last Name"
                            value={formData.lastname} onChange={handleChange} required />

                        <input name="email" type="email" placeholder="Email"
                            value={formData.email} onChange={handleChange} required />

                        <label>Completion Date:</label>
                        <input name="completionDate" type="date"
                            value={formData.completionDate} onChange={handleChange} required />

                        <textarea name="description" placeholder="Project Description"
                            value={formData.description} onChange={handleChange} required />

                        <button type="submit">
                            {editingId ? 'Save Changes' : 'Add Project'}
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
                                    completionDate: '',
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

            {projects.map((project) => (
                <div key={project._id}>
                    <p>
                        <img
                            src={project.title === 'Pixel Dash' ? pdashImage : placeImage}
                            alt={project.title}
                        />
                        <strong>{project.title}</strong>
                        {' - '}
                        {project.description}

                        {isAdmin && (
                    <>
                        <button onClick={() => handleEdit(project)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(project._id)}>
                            Delete
                        </button>
                    </>
)}
                    </p>

                    <p>
                        Completion Date: {
                            project.completionDate
                                ? new Date(project.completionDate).toLocaleDateString()
                                : 'Not specified'
                        }
                    </p>
                    <br />
                </div>
            ))}

            {projects.length === 0 && !error && (
                <p>No projects have been added yet.</p>
            )}
        </div>
    );
}
