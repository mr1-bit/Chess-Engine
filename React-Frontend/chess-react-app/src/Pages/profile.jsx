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
        <div className="addUser" id="profile-container">
            <h3>Profile</h3>
            <p><b>Name:</b> {profile.name}</p>
            <p><b>Wins:</b> {profile.wins}</p>
            <p><b>Losses:</b> {profile.losses}</p>
		  <p><b>Games Played:</b> {profile.wins + profile.losses}</p>
		  <p><b>Win Rate:</b> {profile.wins + profile.losses > 0 ? ((profile.wins / (profile.wins + profile.losses)) * 100).toFixed(2) + '%' : 'N/A'}</p>
		  <p><b>Loss Rate:</b> {profile.wins + profile.losses > 0 ? ((profile.losses / (profile.wins + profile.losses)) * 100).toFixed(2) + '%' : 'N/A'}</p>
        </div>
    );
}

export default Profile;