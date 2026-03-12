import React from "react";

const Header = ({ username }) => {
    const logout = async () => {
        const res = await fetch("/api/logout/", { method: "GET" });
        const json = await res.json();
        if (json.userName === "") {
            sessionStorage.removeItem("username");
            window.location.href = "/";
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#1a1a2e" }}>
            <div className="container">
                <a className="navbar-brand fw-bold" href="/">
                    <i className="fas fa-car me-2"></i>Cars Dealership
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <a className="nav-link" href="/">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/about/">About Us</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/contact/">Contact Us</a>
                        </li>
                        {username ? (
                            <>
                                <li className="nav-item">
                                    <span className="nav-link text-warning fw-bold">
                                        <i className="fas fa-user me-1"></i>{username}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button className="btn btn-outline-light btn-sm ms-2" onClick={logout}>
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <a className="nav-link" href="/login">Login</a>
                                </li>
                                <li className="nav-item">
                                    <a className="btn btn-danger btn-sm ms-2 nav-link text-white" href="/register">
                                        Register
                                    </a>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Header;
