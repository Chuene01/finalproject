import React, { useState } from "react";

const Register = () => {
    const [username, setUsername] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const res = await fetch("/api/register/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userName: username,
                firstName,
                lastName,
                email,
                password,
            }),
        });
        const json = await res.json();

        if (json.status === "Authenticated") {
            sessionStorage.setItem("username", username);
            setSuccess("Registration successful! Redirecting...");
            setTimeout(() => {
                window.location.href = "/";
            }, 1500);
        } else if (json.error === "Already Registered") {
            setError("Username already taken. Please choose a different one.");
        } else {
            setError("Registration failed. Please try again.");
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
            }}
            className="d-flex align-items-center justify-content-center py-5"
        >
            <div className="card shadow-lg" style={{ width: "480px", borderRadius: "15px", border: "none" }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <i className="fas fa-car fa-3x text-danger mb-3"></i>
                        <h3 className="fw-bold">Create Account</h3>
                        <p className="text-muted">Join Cars Dealership today</p>
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            <i className="fas fa-exclamation-triangle me-2"></i>{error}
                        </div>
                    )}
                    {success && (
                        <div className="alert alert-success" role="alert">
                            <i className="fas fa-check-circle me-2"></i>{success}
                        </div>
                    )}

                    <form onSubmit={handleRegister}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Username</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Choose a username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="row g-3 mb-3">
                            <div className="col-6">
                                <label className="form-label fw-semibold">First Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="First name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="col-6">
                                <label className="form-label fw-semibold">Last Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Last name"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-danger btn-lg w-100 fw-bold mb-3">
                            <i className="fas fa-user-plus me-2"></i>Register
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-muted mb-0">
                            Already have an account?{" "}
                            <a href="/login" className="text-danger fw-semibold text-decoration-none">
                                Login here
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
