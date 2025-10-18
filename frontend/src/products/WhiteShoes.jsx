import React from "react";
import ProductTemplate from "../ProductTemplate";
import shoesImg from "../components/FP2.JPG";
import SHOE1 from "./SHOE1.jpeg";
import SHOE2 from "./SHOE2.jpeg";
import SHOE3 from "./SHOE3.jpeg";
import SHOE4 from "./SHOE4.jpeg";

function WhiteShoes() {
  return (
    <ProductTemplate
      title="White Shoe 07"
      price={32}
      description="Minimalist white sneakers perfect for casual wear."
      stock={0}
      image={shoesImg}
      category="Men Fashion"
      rating={4.1}
      totalReviews={25}
      reviews={[
        {
          reviewer: "Liam Johnson",
          date: "20 Sep 2024",
          rating: 4,
          comment: "Comfortable but sizing is slightly smaller.",
        },
        {
          reviewer: "Noah Wilson",
          date: "22 Sep 2024",
          rating: 4,
          comment: "Lightweight and stylish, looks great with jeans.",
        },
      ]}
      recommendedProducts={[
        {
          id: 1,
          name: "Pearl Glide",
          price: 40,
          rating: 4.3,
          category: "Men Fashion",
          image: SHOE1,
        },
        {
          id: 2,
          name: "Snow Whisper",
          price: 60,
          rating: 4.6,
          category: "Men Fashion",
          image: SHOE2,
        },
        {
          id: 3,
          name: "Winter Drift",
          price: 40,
          rating: 4.3,
          category: "Men Fashion",
          image: SHOE3,
        },
        {
          id: 4,
          name: "Frosty Bounce",
          price: 60,
          rating: 4.6,
          category: "Men Fashion",
          image: SHOE4,
        },
      ]}
    />
  );
}

export default WhiteShoes;
