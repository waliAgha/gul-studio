import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

function SalesChart({ orders }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const totals = new Array(12).fill(0);

  orders.forEach((order) => {
    const month = new Date(order.createdAt).getMonth();

    totals[month] += Number(order.totalPrice);
  });

  const data = {
    labels: months,

    datasets: [
      {
        label: "Sales",

        data: totals,

        borderWidth: 3,

        tension: 0.4,
      },
    ],
  };

  return <Line data={data} />;
}

export default SalesChart;
