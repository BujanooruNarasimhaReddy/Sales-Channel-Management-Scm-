import React, { useState, useEffect } from "react";
import Chart from "chart.js/auto";

const ChartsNew = () => {
  const [stackBarData, setStackBarData] = useState(null);
  const [last7DaysData, setLast7DaysData] = useState(null);
  const [rowBarData, setRowBarData] = useState(null);

  // Dummy data for demonstration
  const dummyData = {
    stackBarData: {
      labels: ["Last Month", "Current Month"],
      counts: [5000, 6000],
    },
    last7DaysData: {
      labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
      counts: [100, 120, 110, 130, 140, 125, 115],
      amounts: [5000, 6000, 5500, 6500, 7000, 6250, 5750],
    },
    rowBarData: {
      labels: [
        "Franchise 1",
        "Franchise 2",
        "Franchise 3",
        "Franchise 4",
        "Franchise 5",
      ],
      amounts: [2000, 1800, 1500, 1400, 1200],
    },
  };

  useEffect(() => {
    setStackBarData(dummyData.stackBarData);
    setLast7DaysData(dummyData.last7DaysData);
    setRowBarData(dummyData.rowBarData);
  }, []);

  useEffect(() => {
    if (stackBarData) {
      drawStackBarChart();
    }
  }, [stackBarData]);

  useEffect(() => {
    if (last7DaysData) {
      drawLast7DaysChart();
    }
  }, [last7DaysData]);

  useEffect(() => {
    if (rowBarData) {
      drawRowBarChart();
    }
  }, [rowBarData]);

  const drawStackBarChart = () => {
    const ctx = document.getElementById("stackBarChart");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: stackBarData.labels,
        datasets: [
          {
            label: "Last Month",
            data: [stackBarData.counts[0]],
            backgroundColor: "rgba(255, 99, 132, 0.5)",
          },
          {
            label: "Current Month",
            data: [stackBarData.counts[1]],
            backgroundColor: "rgba(54, 162, 235, 0.5)",
          },
        ],
      },
      options: {
        scales: {
          y: {
            stacked: true,
            beginAtZero: true,
          },
          x: {
            stacked: true,
          },
        },
      },
    });
  };

  const drawLast7DaysChart = () => {
    const ctx = document.getElementById("last7DaysChart");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: last7DaysData.labels,
        datasets: [
          {
            label: "Transaction Counts",
            data: last7DaysData.counts,
            backgroundColor: "rgba(255, 99, 132, 0.5)",
          },
          {
            label: "Transaction Amounts",
            data: last7DaysData.amounts,
            backgroundColor: "rgba(54, 162, 235, 0.5)",
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  };

  const drawRowBarChart = () => {
    const ctx = document.getElementById("rowBarChart");
    new Chart(ctx, {
      type: "bar", // Use "bar" instead of "horizontalBar"
      data: {
        labels: rowBarData.labels,
        datasets: [
          {
            label: "Amount",
            data: rowBarData.amounts,
            backgroundColor: "rgba(75, 192, 192, 0.5)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        indexAxis: "y",
        scales: {
          x: {
            beginAtZero: true,
          },
        },
      },
    });
  };

  return (
    <div>
      <div>
        <h2>Stack Bar Chart for Comparison of Last Month vs Current Month</h2>
        <canvas id="stackBarChart"></canvas>
      </div>
      <div>
        <h2>Row Bar Chart for Top 5 Franchise PAN India</h2>
        <canvas id="rowBarChart"></canvas>
      </div>
      <div>
        <h2>Stack Bar Chart for Last 7 Days Transaction Count & Amount</h2>
        <canvas id="last7DaysChart"></canvas>
      </div>
    </div>
  );
};

export default ChartsNew;
