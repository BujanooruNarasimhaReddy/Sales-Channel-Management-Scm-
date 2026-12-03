import React from 'react';
import { Bar } from 'react-chartjs-2';

const StackedChart = () => {
    const data = {
        labels: ['January', 'February', 'March', 'April', 'May'],
        datasets: [
            {
                label: 'Dataset 1',
                data: [10, 20, 30, 40, 50],
                backgroundColor: '#6be5ea',
            },
            {
                label: 'Dataset 2',
                data: [15, 25, 35, 45, 55],
                backgroundColor: '#41b8d6',
            },
            {
                label: 'Dataset 3',
                data: [20, 30, 40, 50, 60],
                backgroundColor: '#2c8bb9',
            },
            {
                label: 'Dataset 4',
                data: [20, 25, 40, 55, 65],
                backgroundColor: '#2e5f99',
            },
        ],
    };

    const options = {
        scales: {
            x: {
                stacked: true,
            },
            y: {
                stacked: true,
            },
        },
    };

    return <Bar data={data} options={options} />;
};

export default StackedChart;
