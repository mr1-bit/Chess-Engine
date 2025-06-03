import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminPanel() {
    const [userId, setUserId] = useState('');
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
        axios.get('http://localhost:3001/profile', {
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

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:3001/admin/update-user', {
                userId, wins, losses
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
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
                    <label>User ID:</label>
                    <input value={userId} onChange={e => setUserId(e.target.value)} required />
                    <label>Wins:</label>
                    <input value={wins} onChange={e => setWins(e.target.value)} required />
                    <label>Losses:</label>
                    <input value={losses} onChange={e => setLosses(e.target.value)} required />
                    <button type="submit" className="btn btn-success">Update</button>
                </div>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default AdminPanel;