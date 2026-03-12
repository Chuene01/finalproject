import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../Header/Header";

const Dealer = () => {
    const { id } = useParams();
    const [dealer, setDealer] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const username = sessionStorage.getItem("username");

    const sentimentIcon = (sentiment) => {
        if (sentiment === "positive") return <span className="badge bg-success">😊 Positive</span>;
        if (sentiment === "negative") return <span className="badge bg-danger">😞 Negative</span>;
        return <span className="badge bg-secondary">😐 Neutral</span>;
    };

    useEffect(() => {
        const fetchDealer = async () => {
            try {
                const res = await fetch(`/api/dealer/${id}/`);
                const json = await res.json();
                setDealer(json.dealer);
            } catch (e) {
                console.error("Error fetching dealer:", e);
            }
        };

        const fetchReviews = async () => {
            try {
                const res = await fetch(`/api/review/dealer/${id}/`);
                const json = await res.json();
                setReviews(json.reviews || []);
            } catch (e) {
                console.error("Error fetching reviews:", e);
            }
            setLoading(false);
        };

        fetchDealer();
        fetchReviews();
    }, [id]);

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
            <Header username={username} />

            <div className="container py-5">
                {dealer && (
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "12px" }}>
                        <div className="card-body p-4">
                            <div className="row align-items-center">
                                <div className="col-md-8">
                                    <h2 className="fw-bold mb-1">{dealer.full_name}</h2>
                                    <p className="text-muted mb-2">
                                        <i className="fas fa-map-marker-alt me-1 text-danger"></i>
                                        {dealer.address}, {dealer.city}, {dealer.state} {dealer.zip}
                                    </p>
                                    <p className="text-muted mb-0">
                                        <i className="fas fa-phone me-1"></i>{dealer.phone || "N/A"} &nbsp;|&nbsp;
                                        <i className="fas fa-globe me-1"></i>
                                        <a href={dealer.website} target="_blank" rel="noreferrer">{dealer.website || "N/A"}</a>
                                    </p>
                                </div>
                                <div className="col-md-4 text-md-end mt-3 mt-md-0">
                                    {username ? (
                                        <a href={`/postreview/${id}`} className="btn btn-danger fw-bold px-4">
                                            <i className="fas fa-pen me-2"></i>Write a Review
                                        </a>
                                    ) : (
                                        <a href="/login" className="btn btn-outline-danger px-4">
                                            Login to Review
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <h4 className="fw-bold mb-4">
                    <i className="fas fa-comments me-2 text-danger"></i>
                    Customer Reviews ({reviews.length})
                </h4>

                {loading ? (
                    <div className="text-center py-4">
                        <div className="spinner-border text-danger"></div>
                    </div>
                ) : reviews.length === 0 ? (
                    <div className="text-center py-5">
                        <i className="fas fa-comment-slash fa-3x text-muted mb-3"></i>
                        <h5 className="text-muted">No reviews yet. Be the first to review!</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {reviews.map((review, index) => (
                            <div key={index} className="col-12">
                                <div className="card border-0 shadow-sm" style={{ borderRadius: "12px" }}>
                                    <div className="card-body p-4">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div>
                                                <h6 className="fw-bold mb-0">{review.name}</h6>
                                                <small className="text-muted">{review.purchase_date}</small>
                                            </div>
                                            {sentimentIcon(review.sentiment)}
                                        </div>
                                        <p className="mb-2">{review.review}</p>
                                        {review.car_make && (
                                            <p className="text-muted small mb-0">
                                                <i className="fas fa-car me-1"></i>
                                                {review.car_make} {review.car_model} ({review.car_year})
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dealer;
