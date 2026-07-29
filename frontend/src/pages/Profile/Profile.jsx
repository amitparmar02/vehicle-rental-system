import { useEffect, useState } from "react";
import { getProfile } from "../../api/authService";

function Profile() {

    const [user, setUser] = useState({});

    useEffect(() => {

        const token = localStorage.getItem("access");

        getProfile(token)
            .then((res) => {
                setUser(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);

    return (

        <div className="container mt-5">

            <h2>Profile</h2>

            <h5>Username : {user.username}</h5>

            <h5>Email : {user.email}</h5>

            <h5>Phone : {user.phone}</h5>

            <h5>Role : {user.role}</h5>

        </div>

    );
}

export default Profile;