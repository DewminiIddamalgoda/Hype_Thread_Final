import React from "react";
import ProductTemplate from "../ProductTemplate";
import shirtImg from "../components/FP3.JPG";
import TSHIRT1 from "./T-SHIRT1.jpeg";
import TSHIRT2 from "./T-SHIRT2.jpeg";
import TSHIRT3 from "./T-SHIRT3.jpeg";
import TSHIRT4 from "./T-SHIRT4.jpeg";

function GrayShirt() {
  return (
    <ProductTemplate
      title="Gray T-shirt"
      price={87}
      description="Elegant gray shirt with premium stitching."
      stock={8}
      image={shirtImg}
      category="Men Fashion"
      rating={4.6}
      totalReviews={42}
      reviews={[
        {
          reviewer: "Ethan Brown",
          date: "05 Oct 2024",
          rating: 5,
          comment: "Perfect for office wear, fabric is soft.",
        },
        {
          reviewer: "Chris Lee",
          date: "07 Oct 2024",
          rating: 4,
          comment: "Fit is great, color looks classy.",
        },
      ]}
      recommendedProducts={[
        {
          id: 1,
          name: "Shadow Thread",
          price: 95,
          oldPrice: 120,
          discount: "-21%",
          rating: 4.5,
          category: "Men Fashion",
          image: TSHIRT1,
        },
        {
          id: 2,
          name: "Skull & Rose",
          price: 30,
          rating: 4.8,
          category: "Accessories",
          image: TSHIRT2,
        },
        {
          id: 3,
          name: "Midnight Ink",
          price: 95,
          oldPrice: 120,
          discount: "-21%",
          rating: 4.5,
          category: "Men Fashion",
          image: TSHIRT3,
        },
        {
          id: 4,
          name: "Phantom Tee",
          price: 30,
          rating: 4.8,
          category: "Accessories",
          image: TSHIRT4,
        },
      ]}
    />
  );
}

export default GrayShirt;
