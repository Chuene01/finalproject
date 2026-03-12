import React, { useState, useEffect } from "react";
import Header from "../Header/Header";

const Dealers = () => {
    const [dealersList, setDealersList] = useState([]);
    const [filteredDealers, setFilteredDealers] = useState([]);
    const [states, setStates] = useState([]);
    const [selectedState, setSelectedState] = useState("All");
    const [loading, setLoading] = useState(true);
    const username = sessionStorage.getItem("username");

    const fetchDealers = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/get_dealers/");
            const json = await res.json();
            if (json.dealers) {
                setDealersList(json.dealers);
                setFilteredDealers(json.dealers);
                const uniqueStates = [...new Set(json.dealers.map((d) => d.state))].sort();
                setStates(uniqueStates);
            }
        } catch (e) {
            console.error("Error fetching dealers:", e);
        }
        setLoading(false);
    };

    const fetchDealersByState = async (state) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/get_dealers/${state}/`);
            const json = await res.json();
            if (json.dealers) {
                setFilteredDealers(json.dealers);
            }
        } catch (e) {
            console.error("Error:", e);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchDealers();
    }, []);

    const handleStateChange = (e) => {
        const state = e.target.value;
        setSelectedState(state);
        if (state === "All") {
            setFilteredDealers(dealersList);
        } else {
            fetchDealersByState(state);
        }
    };

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
            <Header username={username} />

            {/* Hero */}
            <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", color: "white", padding: "60px 0" }}>
                <div className="container text-center">
                    <h1 className="display-5 fw-bold mb-3">Find a Dealership Near You</h1>
                    <p className="lead">Browse our nationwide network of trusted car dealerships</p>
                </div>
            </div>

            {/* Filter */}
            <div className="container py-4">
                <div className="row align-items-center mb-4">
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Filter by State</label>
                        <select className="form-select" value={selectedState} onChange={handleStateChange}>
                            <option value="All">All States</option>
                            {states.map((state) => (
                                <option key={state} value={state}>{state}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-8 text-md-end mt-3 mt-md-0">
                        <span className="text-muted">
                            Showing <strong>{filteredDealers.length}</strong> dealership{filteredDealers.length !== 1 ? "s" : ""}
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-danger" role="status"></div>
                        <p className="mt-3 text-muted">Loading dealerships...</p>
                    </div>
                ) : (
                    <div className="row g-4">
                        {filteredDealers.map((dealer) => (
                            <div key={dealer.id} className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: "12px", transition: "transform 0.2s" }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div style={{
                                                width: "45px", height: "45px",
                                                background: "linear-gradient(135deg, #e94560, #0f3460)",
                                                borderRadius: "10px", display: "flex", alignItems: "center",
                                                justifyContent: "center", marginRight: "12px"
                                            }}>
                                                <i className="fas fa-car text-white"></i>
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-0">{dealer.full_name}</h6>
                                                <small className="text-muted">{dealer.city}, {dealer.state}</small>
                                            </div>
                                        </div>

                                        <p className="text-muted small mb-3">
                                            <i className="fas fa-map-marker-alt me-1 text-danger"></i>
                                            {dealer.address}, {dealer.city}, {dealer.state} {dealer.zip}
                                        </p>

                                        <div className="d-flex gap-2">
                                            <a href={`/dealer/${dealer.id}`} className="btn btn-sm btn-outline-primary flex-fill">
                                                <i className="fas fa-star me-1"></i>View Reviews
                                            </a>
                                            {username && (
                                                <a href={`/postreview/${dealer.id}`} className="btn btn-sm btn-danger flex-fill">
                                                    <i className="fas fa-pen me-1"></i>Review Dealer
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filteredDealers.length === 0 && (
                    <div className="text-center py-5">
                        <i className="fas fa-search fa-3x text-muted mb-3"></i>
                        <h5 className="text-muted">No dealerships found for the selected state.</h5>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dealers;
