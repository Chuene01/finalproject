import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../Header/Header";

const PostReview = () => {
    const { id } = useParams();
    const [dealer, setDealer] = useState(null);
    const [cars, setCars] = useState([]);
    const [review, setReview] = useState("");
    const [purchaseDate, setPurchaseDate] = useState("");
    const [purchaseMake, setPurchaseMake] = useState("");
    const [purchaseModel, setPurchaseModel] = useState("");
    const [purchaseYear, setPurchaseYear] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const username = sessionStorage.getItem("username");

    useEffect(() => {
        if (!username) {
            window.location.href = "/login";
            return;
        }

        const fetchDealer = async () => {
            const res = await fetch(`/api/dealer/${id}/`);
            const json = await res.json();
            setDealer(json.dealer);
        };

        const fetchCars = async () => {
            const res = await fetch("/api/get_cars/");
            const json = await res.json();
            setCars(json.CarModels || []);
        };

        fetchDealer();
        fetchCars();
    }, [id, username]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const reviewData = {
            name: username,
            dealership: parseInt(id),
            review,
            purchase: true,
            purchase_date: purchaseDate,
            car_make: purchaseMake,
            car_model: purchaseModel,
            car_year: parseInt(purchaseYear),
        };

        const res = await fetch("/api/add_review/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(reviewData),
        });

        const json = await res.json();
        if (json.status === 200) {
            setSubmitted(true);
            setTimeout(() => {
                window.location.href = `/dealer/${id}`;
            }, 2000);
        }
    };

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
            <Header username={username} />

            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        {submitted ? (
                            <div className="text-center py-5">
                                <i className="fas fa-check-circle fa-4x text-success mb-3"></i>
                                <h4 className="fw-bold text-success">Review Submitted!</h4>
                                <p className="text-muted">Redirecting to dealer page...</p>
                            </div>
                        ) : (
                            <div className="card border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                                <div className="card-body p-5">
                                    <h3 className="fw-bold mb-1">Write a Review</h3>
                                    {dealer && (
                                        <p className="text-muted mb-4">
                                            <i className="fas fa-building me-1 text-danger"></i>
                                            {dealer.full_name} — {dealer.city}, {dealer.state}
                                        </p>
                                    )}

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Your Review *</label>
                                            <textarea
                                                className="form-control"
                                                rows="5"
                                                placeholder="Share your experience with this dealership..."
                                                value={review}
                                                onChange={(e) => setReview(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Purchase Date</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={purchaseDate}
                                                onChange={(e) => setPurchaseDate(e.target.value)}
                                            />
                                        </div>

                                        <div className="row g-3 mb-3">
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">Car Make</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="e.g. Toyota"
                                                    value={purchaseMake}
                                                    onChange={(e) => setPurchaseMake(e.target.value)}
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">Car Model</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="e.g. Camry"
                                                    value={purchaseModel}
                                                    onChange={(e) => setPurchaseModel(e.target.value)}
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">Car Year</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    placeholder="e.g. 2023"
                                                    value={purchaseYear}
                                                    onChange={(e) => setPurchaseYear(e.target.value)}
                                                    min="1990"
                                                    max="2025"
                                                />
                                            </div>
                                        </div>

                                        <div className="d-flex gap-3">
                                            <button type="submit" className="btn btn-danger fw-bold px-4">
                                                <i className="fas fa-paper-plane me-2"></i>Submit Review
                                            </button>
                                            <a href={`/dealer/${id}`} className="btn btn-outline-secondary px-4">
                                                Cancel
                                            </a>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostReview;
