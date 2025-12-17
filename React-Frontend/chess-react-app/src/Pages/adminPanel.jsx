import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance.jsx";
import axios from "axios";

function AdminPanel() {
    const [name, setName] = useState('');
    const [rating, setRating] = useState('');
    const [wins, setWins] = useState('');
    const [losses, setLosses] = useState('');
    const [message, setMessage] = useState('');
    const [isAdmin, setIsAdmin] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        api.get('http://localhost:3001/profile', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => {
            if (res.data.profile.is_admin !== 1) {
                navigate('/');
            } else {
                setIsAdmin(true);
            }
        }).catch(() => navigate('/login'));
    }, [navigate]);

    if (isAdmin === null) return <div>Loading...</div>;

    const handleUpdate = async (e, mode) => {
        e.preventDefault();
        if (!name.trim()) {
            setMessage("Error: user name is empty.");
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const endpoint = 
		  mode ==="add"
		 	? "http://localhost:3001/admin/add-user-stats"
               : "http://localhost:3001/admin/update-user";
            const response = await api.post(
                endpoint,
                { name, rating, wins, losses },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(response.data.message);
        } catch (err) {
            setMessage("Fout bij bijwerken gebruiker");
        }
    };

    return (
        <div className="addUser">
            <h3>Admin Panel</h3>
            <form onSubmit={handleUpdate} className="addUserForm">
                <div className="inputGroup">
                    <label>user name:</label>
                    <input value={name} onChange={e => setName(e.target.value)} required />
                    <label>Rating:</label>
                    <input value={rating} onChange={e => setRating(e.target.value)} placeholder="0" />
                    <label>Wins:</label>
                    <input value={wins} onChange={e => setWins(e.target.value)} placeholder="0" />
                    <label>Losses:</label>
                    <input value={losses} onChange={e => setLosses(e.target.value)} placeholder="0" />
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={e => handleUpdate(e, "set")}
                    >
                        Set values
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={e => handleUpdate(e, "add")}
                    >
                        Add values
                    </button>
                </div>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default AdminPanel;