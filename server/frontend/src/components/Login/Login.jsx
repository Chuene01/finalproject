import React, { useState } from "react";

const LoginPanel = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        const res = await fetch("/api/login/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userName: username, password }),
        });
        const json = await res.json();

        if (json.status === "Authenticated") {
            sessionStorage.setItem("username", username);
            window.location.href = "/";
        } else {
            setError("Invalid username or password. Please try again.");
        }
    };

    return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
            className="d-flex align-items-center justify-content-center">
            <div className="card shadow-lg" style={{ width: "420px", borderRadius: "15px", border: "none" }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <i className="fas fa-car fa-3x text-danger mb-3"></i>
                        <h3 className="fw-bold">Welcome Back</h3>
                        <p className="text-muted">Sign in to your account</p>
                    </div>

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            <i className="fas fa-exclamation-triangle me-2"></i>{error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Username</label>
                            <input
                                type="text"
                                className="form-control form-control-lg"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control form-control-lg"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-danger btn-lg w-100 fw-bold mb-3"
                        >
                            <i className="fas fa-sign-in-alt me-2"></i>Login
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-muted mb-0">
                            Don't have an account?{" "}
                            <a href="/register" className="text-danger fw-semibold text-decoration-none">
                                Register here
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPanel;
