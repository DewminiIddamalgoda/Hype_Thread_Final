import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const RatingReport = () => {
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    axios.get("/api/reviews/ratings-report")
      .then(res => setRatings(res.data))
      .catch(err => console.error(err));
  }, []);

  const data = {
    labels: ratings.map(r => `${r._id} ⭐`),
    datasets: [
      {
        label: "Number of Reviews",
        data: ratings.map(r => r.count),
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: "Customer Review Ratings" },
    },
  };

  return (
    <div style={{ width: "600px", margin: "0 auto" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default RatingReport;
