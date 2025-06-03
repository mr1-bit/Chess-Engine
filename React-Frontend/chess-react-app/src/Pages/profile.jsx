import "./profile.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:3001/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (response.data.success) {
                    setProfile(response.data.profile);
                } else {
                    setMessage("Kon profiel niet ophalen.");
                }
            } catch (error) {
                setMessage("Niet ingelogd of server niet bereikbaar.");
            }
        };
        fetchProfile();
    }, []);

    if (message) return <div>{message}</div>;
    if (!profile) return <div>Loading...</div>;

    return (
        <div className="profile-container">
            <h3>Profiel</h3>
            <p><b>Naam:</b> {profile.name}</p>
            <p><b>Gewonnen:</b> {profile.wins}</p>
            <p><b>Verloren:</b> {profile.losses}</p>
        </div>
    );
}

export default Profile;