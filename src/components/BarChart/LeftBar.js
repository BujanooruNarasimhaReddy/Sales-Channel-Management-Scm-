import React from 'react';
import { Bar } from 'react-chartjs-2';

const LeftBar = () => {
    const data = {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
        datasets: [
            {
                label: 'My First Dataset',
                data: [300, 50, 100, 40, 120],
                backgroundColor: [
                    '#6be5ea',
                    '#41b8d6',
                    '#2c8bb9',
                    '#2e5f99',
                    '#30356d',
                ],
                borderColor: '#fff',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        indexAxis: 'y', // Rotate labels to horizontal
        layout: {
            padding: {
                left: 50, // Adjust left padding to reduce label width
                right: 0,
                top: 0,
                bottom: 0,
            },
        },
        scales: {
            x: {
                beginAtZero: true,
            },
        },
    };

    return <Bar data={data} options={options} />;
};

export default LeftBar;
