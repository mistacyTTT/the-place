import { useState } from "react";
import { login } from "../api/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const[ formData, setFormData] = useState({ username: "", password: "" });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await login(formData);
            localStorage.setItem("User", JSON.stringify(res.data.user));
            navigate("/Cars");
        } catch (err) {
            alert("Invalid  Username or Password")
        }
    };

    return(
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className=" bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">SmartPark Login</h2>
                <input 
                type="text"
                placeholder="Username"
                className="w-full border p-2 rounded mb-4"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value})} 
                />
                <input 
                type="password"
                placeholder="Password"
                className="w-full border p-2 rounded mb-4"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value})} 
                />
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login
