import React from "react";
import ProductTemplate from "../ProductTemplate";
import dressImg from "../components/FP1.JPG";
import FROCK1 from "./FROCK1.jpeg"; // import the image properly
import FROCK2 from "./FROCK2.jpeg";
import FROCK3 from "./FROCK3.jpeg"; 
import FROCK4 from "./FROCK4.jpeg"; 

function AutumnDress() {
  return (
    <ProductTemplate
      title="Autumn Dress"
      price={58}
      description="Premium autumn dress."
      stock={12}
      image={dressImg}
      category="Women's Fashion"
      rating={4.5}
      totalReviews={50}
      reviews={[
        {
          reviewer: "Alex Mathio",
          date: "13 Oct 2024",
          rating: 5,
          comment:
            "NextGen's dedication to sustainability and ethical practices resonates strongly with today’s consumers.",
        },
        {
          reviewer: "Sarah Lee",
          date: "14 Oct 2024",
          rating: 4,
          comment: "Great fabric quality but size runs a bit small.",
        },
      ]}
      recommendedProducts={[
        {
          id: 1,
          name: "Snow Petal",
          price: 120,
          oldPrice: 160,
          discount: "-25%",
          rating: 5,
          category: "Winter Wear",
          image: FROCK1, // pass the imported image variable, not a string
        },
        {
          id: 2,
          name: "White Rose Frock",
          price: 80,
          rating: 4,
          category: "Unisex",
          image: FROCK2,
        },
        {
          id: 3,
          name: "Dove Song",
          price: 90,
          oldPrice: 150,
          discount: "-40%",
          rating: 4.8,
          category: "Unisex",
          image: FROCK3,
        },
        {
          id: 4,
          name: "Lily Veil",
          price: 100,
          rating: 4.4,
          category: "Unisex",
          image: FROCK4,
        },
      ]}
    />
  );
}

export default AutumnDress;
