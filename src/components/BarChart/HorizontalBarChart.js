import React from 'react';
import { Bar } from 'react-chartjs-2';

const HorizontalBarChart = () => {
    const data = {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
        datasets: [
            {
                label: 'My Dataset',
                data: [300, 50, 100, 40, 120],
                backgroundColor: '#6be5ea', // Set a single background color for all bars
                borderWidth: 0, // Remove border for bars
            },
        ],
    };

    const options = {
        indexAxis: 'y', // Use y-axis as the category axis for horizontal bars
        scales: {
            x: {
                beginAtZero: true,
            },
        },
        plugins: {
            legend: {
                display: false, // Hide legend
            },
        },
    };

    return <Bar data={data} options={options} />;
};

export default HorizontalBarChart;
