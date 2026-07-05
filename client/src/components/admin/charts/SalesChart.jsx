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

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          font: {
            size: 11,
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      y: {
        ticks: {
          font: {
            size: 10,
          },
        },
      },
    },
  };

  return (
    <div className="relative h-[220px] sm:h-[320px] lg:h-[380px] w-full">
      <Line data={data} options={options} />
    </div>
  );
}

export default SalesChart;
