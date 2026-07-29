import { useState } from "react";
import { registerUser } from "../../api/authService";


function Register() {

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
        role: "customer",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await registerUser(form);

            alert("Registration Successful");

            console.log(res.data);

        } catch (err) {

            console.log(err.response.data);

            alert("Registration Failed");
        }
    };

    return (
        <div className="container mt-5">

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <button className="btn btn-primary">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;