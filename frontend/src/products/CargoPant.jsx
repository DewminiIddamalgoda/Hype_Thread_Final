import React from "react";
import ProductTemplate from "../ProductTemplate";
import pantImg from "../components/FP4.JPG";
import CARGOPANT1 from "./CARGOPANT1.jpeg";
import CARGOPANT2 from "./CARGOPANT2.jpeg"; 
import CARGOPANT3 from "./CARGOPANT3.jpeg"; 
import CARGOPANT4 from "./CARGOPANT4.jpeg"; 

function CargoPant() {
  return (
    <ProductTemplate
      title="Cargo Pant"
      price={74}
      description="Versatile and durable cargo pants for daily wear."
      stock={5}
      image={pantImg}
      category="Men Fashion"
      rating={4.3}
      totalReviews={38}
      reviews={[
        {
          reviewer: "John Doe",
          date: "10 Sep 2024",
          rating: 4,
          comment: "Very comfortable and pockets are super handy.",
        },
        {
          reviewer: "Michael Smith",
          date: "12 Sep 2024",
          rating: 5,
          comment: "Perfect fit and quality fabric.",
        },
      ]}
      recommendedProducts={[
        {
          id: 1,
          name: "Noir Line Pants",
          price: 110,
          oldPrice: 140,
          discount: "-21%",
          rating: 4.7,
          category: "Men Fashion",
          image: CARGOPANT1,
        },
        {
          id: 2,
          name: "Eclipse Straight",
          price: 85,
          rating: 4.2,
          category: "Men Fashion",
          image: CARGOPANT2,
        },
        {
          id: 3,
          name: "Stone Drift Cargo",
          price: 85,
          rating: 4.2,
          category: "Men Fashion",
          image: CARGOPANT3,
        },
        {
          id: 4,
          name: "Midnight Trail Cargo",
          price: 110,
          oldPrice: 140,
          discount: "-21%",
          rating: 4.7,
          category: "Men Fashion",
          image: CARGOPANT4,
        },
      ]}
    />
  );
}

export default CargoPant;
