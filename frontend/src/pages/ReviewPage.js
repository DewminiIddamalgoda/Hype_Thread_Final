import React, { useState, useRef, useEffect } from "react";
import { Api } from "../lib/api.js";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./ReviewPage.css";

export default function ReviewPage({ currentUserId }) {
  const [form, setForm] = useState({
    customerName: "",
    orderId: "",
    rating: 5,
    comment: "",
    productImages: [], // ✅ always array of strings
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const [editingReviewId, setEditingReviewId] = useState(null);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const data = await Api.getReviews();
      setReviews(Array.isArray(data) ? data : []); // ✅ always array
    } catch (error) {
      console.error("Error loading reviews:", error);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  // ✅ Save uploaded images as plain base64 strings
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const validFiles = files.filter(
      (file) =>
        ["image/png", "image/jpeg", "image/jpg"].includes(file.type) &&
        file.size <= 5 * 1024 * 1024
    );
    if (validFiles.length !== files.length) {
      setStatus({
        type: "error",
        message:
          "Some files were rejected. Only PNG/JPG files under 5MB are allowed.",
      });
      return;
    }
    const processFiles = validFiles.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result); // ✅ plain string
          reader.readAsDataURL(file);
        })
    );
    Promise.all(processFiles).then((processedFiles) =>
      setForm((prev) => ({
        ...prev,
        productImages: [...prev.productImages, ...processedFiles], // ✅ array of strings
      }))
    );
  };

  const removeImage = (index) =>
    setForm((prev) => ({
      ...prev,
      productImages: prev.productImages.filter((_, i) => i !== index),
    }));

  const submitReview = async (e) => {
    e.preventDefault();
    setStatus({
      type: "loading",
      message: editingReviewId ? "Updating review..." : "Submitting review...",
    });
    try {
      const reviewData = {
        customerName: form.customerName,
        orderId: form.orderId,
        rating: form.rating,
        comment: form.comment,
        productImages: form.productImages, // ✅ send as strings
        userId: currentUserId,
      };

      if (editingReviewId) {
        const updated = await Api.updateReview(editingReviewId, reviewData);
        setReviews((prev) =>
          prev.map((r) => (r._id === editingReviewId ? updated : r))
        );
        setEditingReviewId(null);
        setStatus({ type: "success", message: "✅ Review updated successfully!" });
      } else {
        await Api.submitReview(reviewData);
        await loadReviews(); // ✅ reload from DB so everyone sees it
        setStatus({ type: "success", message: "✅ Review submitted successfully!" });
      }

      // ✅ reset form
      setForm({
        customerName: "",
        orderId: "",
        rating: 5,
        comment: "",
        productImages: [],
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Failed to submit review. Please try again.",
      });
    }
  };

  const handleEdit = (review) => {
    setForm({
      customerName: review.customerName,
      orderId: review.orderId,
      rating: review.rating,
      comment: review.comment,
      productImages: review.productImages || [], // ✅ already array of strings
    });
    setEditingReviewId(review._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await Api.deleteReview(reviewId);
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      alert("Failed to delete review.");
      console.error(err);
    }
  };

  const renderStars = (rating, interactive = false, onChange = null) =>
    React.createElement(
      "div",
      { className: "star-rating" },
      [1, 2, 3, 4, 5].map((star) =>
        React.createElement(
          "span",
          {
            key: star,
            style: {
              fontSize: "24px",
              color: star <= rating ? "#ffc107" : "#e0e0e0",
              cursor: interactive ? "pointer" : "default",
              marginRight: "4px",
            },
            onClick: () => interactive && onChange && onChange(star),
          },
          "★"
        )
      )
    );

  // ===== RETURN UI =====
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header),
    React.createElement(
      "section",
      { className: "review-page" },

      React.createElement("h1", null, "Product Reviews"),
      // ===== Complaint Button =====
      React.createElement(
        "div",
        { className: "complaint-button-section" },
        React.createElement(
          "a",
          {
            href: "/complaints/new",
            className: "complaint-button",
          },
          "⚠️ File a Complaint"
        )
      ),
      // ===== Review Form =====
      React.createElement(
        "div",
        { className: "review-form-section" },
      React.createElement(
        "h2",
        null,
        editingReviewId ? "Edit Your Review" : "Share Your Experience"
      ),
        React.createElement(
          "form",
          { onSubmit: submitReview, className: "review-form" },

        // Name
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Your Name *"),
          React.createElement("input", {
            type: "text",
            value: form.customerName,
            onChange: (e) => updateForm("customerName", e.target.value),
            required: true,
            placeholder: "Enter your name",
          })
        ),

        // Order ID
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Order ID *"),
          React.createElement("input", {
            type: "text",
            value: form.orderId,
            onChange: (e) => updateForm("orderId", e.target.value),
            required: true,
            placeholder: "Enter your order ID",
          })
        ),

          // Rating
          React.createElement(
            "label",
            { className: "full" },
            React.createElement("span", null, "Rating *"),
            React.createElement(
              "div",
              { className: "rating-container" },
              renderStars(form.rating, true, (rating) => updateForm("rating", rating)),
              React.createElement(
                "span",
                { className: "rating-text" },
                `${form.rating} out of 5 stars`
              )
            )
          ),

        // Comment
        React.createElement(
          "label",
          { className: "full" },
          React.createElement("span", null, "Your Review *"),
          React.createElement("textarea", {
            value: form.comment,
            onChange: (e) => updateForm("comment", e.target.value),
            required: true,
            rows: "4",
            placeholder: "Tell us about your experience...",
          })
        ),

          // Image Upload
          React.createElement(
            "label",
            { className: "full" },
            React.createElement("span", null, "Product Images (Optional)"),
            React.createElement(
              "div",
              { className: "image-upload-area" },
            React.createElement("input", {
              ref: fileInputRef,
              type: "file",
              multiple: true,
              accept: "image/png,image/jpeg,image/jpg",
              onChange: handleImageUpload,
              style: { display: "none" },
            }),
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => fileInputRef.current?.click(),
                  className: "upload-button",
                },
                "📷 Upload Images (PNG/JPG, max 5MB each)"
              )
          ),

            // Previews
            form.productImages.length > 0 &&
              React.createElement(
                "div",
                { className: "image-preview-container" },
                React.createElement("h4", null, "Uploaded Images:"),
                React.createElement(
                  "div",
                  { className: "image-preview-grid" },
                  form.productImages.map((img, index) =>
                    React.createElement(
                      "div",
                      { key: index, className: "image-preview-item" },
                      React.createElement("img", {
                        src: img,
                        alt: `Preview ${index + 1}`,
                      }),
                      React.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeImage(index),
                          className: "remove-image-btn",
                        },
                        "×"
                      )
                    )
                  )
              )
            )
        ),

          // Submit button
          React.createElement(
            "button",
            {
              type: "submit",
              disabled: status.type === "loading",
              className: "submit-button",
            },
          status.type === "loading"
            ? "Submitting..."
            : editingReviewId
            ? "Update Review"
            : "Submit Review"
        ),

          status.type !== "idle" &&
            React.createElement(
              "p",
              { className: `status ${status.type}` },
              status.message
            )
      )
    ),

      // ===== Reviews Display =====
      React.createElement(
        "div",
        { className: "reviews-section" },
      React.createElement("h2", null, "Customer Reviews"),

        loading
          ? React.createElement("p", { className: "loading-state" }, "Loading reviews...")
          : reviews.length === 0
          ? React.createElement(
              "p",
              { className: "empty-state" },
              "No reviews yet. Be the first to share your experience!"
            )
          : React.createElement(
              "div",
              { className: "reviews-list" },
              reviews.map((review) =>
                React.createElement(
                  "div",
                  {
                    key: review._id,
                    className: "review-item",
                  },
                  React.createElement(
                    "div",
                    { className: "review-header" },
                    React.createElement(
                      "div",
                      { className: "review-customer-info" },
                      React.createElement(
                        "h4",
                        null,
                        review.customerName
                      ),
                      React.createElement(
                        "p",
                        { className: "review-order-id" },
                        `Order ID: ${review.orderId}`
                      )
                    ),
                    React.createElement("div", null, renderStars(review.rating))
                  ),

                  React.createElement(
                    "p",
                    { className: "review-comment" },
                    review.comment
                  ),

                  review.productImages &&
                    review.productImages.length > 0 &&
                    React.createElement(
                      "div",
                      { className: "review-images" },
                      React.createElement(
                        "h5",
                        null,
                        "Product Images:"
                      ),
                      React.createElement(
                        "div",
                        { className: "review-images-grid" },
                        review.productImages.map((img, i) =>
                          React.createElement("img", {
                            key: i,
                            src: img,
                            alt: `Product image ${i + 1}`,
                            onClick: () => window.open(img, "_blank"),
                          })
                        )
                      )
                    ),

                  review.userId === currentUserId &&
                    React.createElement(
                      "div",
                      { className: "review-actions" },
                      React.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => handleEdit(review),
                          className: "edit-button",
                        },
                        "✏️ Edit"
                      ),
                      React.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => handleDelete(review._id),
                          className: "delete-button",
                        },
                        "🗑️ Delete"
                      )
                    )
                )
              )
            )
      )
    ),
    React.createElement(Footer)
  );
}
