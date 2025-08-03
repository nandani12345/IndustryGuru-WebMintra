import React, { useState } from "react";
import { Link } from "react-router-dom";
import UserLoginForm from "../Auth/UserLogin";
import VendorLoginForm from "../Vendor/VendorLogin";

const Login = () => {
    const [activeTab, setActiveTab] = useState("user");
    const [userCredentials, setUserCredentials] = useState({ email: "", password: "" });
    const [vendorCredentials, setVendorCredentials] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setErrors({});
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (activeTab === "vendor") {
            setVendorCredentials((prev) => ({ ...prev, [name]: value }));
        } else {
            setUserCredentials((prev) => ({ ...prev, [name]: value }));
        }
    };

    const validate = () => {
        const current = activeTab === "vendor" ? vendorCredentials : userCredentials;
        const errs = {};
        if (!current.email) errs.email = "Email is required";
        if (!current.password) errs.password = "Password is required";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        const data = activeTab === "vendor" ? vendorCredentials : userCredentials;
        console.log("Submitting login for", activeTab, data);
    };

    const handleGoogleLogin = () => {
        console.log("Google login for:", activeTab);
    };

    const currentCreds = activeTab === "vendor" ? vendorCredentials : userCredentials;

    return (
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#f5f3f0" }}>
            <div className="max-w-md w-full bg-white rounded-2xl shadow-md p-8">
                {/* Tabs */}
                <div className="flex justify-center mb-6 border-b pb-2">
                    <button
                        className={`px-4 py-2 font-medium ${activeTab === "user" ? "text-[#1c1b19] border-b-2 border-[#d4af37]" : "text-gray-500"}`}
                        onClick={() => handleTabChange("user")}
                    >
                        User Login
                    </button>
                    <button
                        className={`ml-4 px-4 py-2 font-medium ${activeTab === "vendor" ? "text-[#1c1b19] border-b-2 border-[#d4af37]" : "text-gray-500"}`}
                        onClick={() => handleTabChange("vendor")}
                    >
                        Vendor Login
                    </button>
                </div>

                <h2 className="text-xl font-bold text-center mb-2 " style={{ color: "#1c1b19" }}>
                    Login To Your Account
                </h2>
                <p className="text-sm text-center mb-6" style={{ color: "#4a403b" }}>
                    Login to your account to continue
                </p>

                {/* Render appropriate login form */}
                {activeTab === "user" ? (
                    <UserLoginForm
                        credentials={currentCreds}
                        onChange={handleChange}
                        onSubmit={handleSubmit}
                        errors={errors}
                    />
                ) : (
                    <VendorLoginForm
                        credentials={currentCreds}
                        onChange={handleChange}
                        onSubmit={handleSubmit}
                        errors={errors}
                    />
                )}

                {/* Registration & Reset links */}
                <div className="text-center text-sm mt-4">
                    <p>
                        Don’t have an account?{" "}
                        <Link
                            to={activeTab === "user" ? "/user/signup" : "/vendor/signup"}
                            className="font-semibold text-indigo-600"
                            style={{ textDecoration: "none" }}
                        >
                            Register
                        </Link>
                    </p>
                    <p className="mt-1">
                        Facing issues?{" "}
                        <Link
                            to={activeTab === "user" ? "/reset/user" : "/reset/vendor"}
                            className="font-semibold text-indigo-600"
                            style={{  textDecoration: "none" }}
                        >
                            Reset
                        </Link>
                    </p>
                </div>

                {/* Google Login */}
                <button
                    onClick={handleGoogleLogin}
                    className="mt-6 w-full py-2 rounded-md border font-medium"
                    style={{ borderColor: "#c0b4a3", color: "#2b2623", backgroundColor: "white" }}
                >
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login;
