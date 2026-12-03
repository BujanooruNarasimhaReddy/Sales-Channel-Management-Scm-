import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';

const BarChart = () => {
    const [selectedDataIndex, setSelectedDataIndex] = useState(0);

    const data = [
        {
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
            columnWidth: '35%', // Decrease the column width here (change as needed)

        },
        {
            labels: ['A', 'B', 'C', 'D', 'E'],
            datasets: [
                {
                    label: 'My Second Dataset',
                    data: [100, 200, 150, 300, 250],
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
        },
        {
            labels: ['A', 'B', 'C', 'D', 'E'],
            datasets: [
                {
                    label: 'My Third Dataset',
                    data: [110, 140, 180, 300, 250],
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
        }
    ];

    const options = {
        scales: {
            xAxes: [{
                barPercentage: 0.9
            }]
        },
        onClick: () => {
            setSelectedDataIndex((prevIndex) => (prevIndex + 1) % data.length);
        },
        labels: {
            Width: 10,
          },
    };

    return (
        <div>
            <h2>Bar Chart</h2>
            <Bar data={data[selectedDataIndex]} options={options}   />
        </div>
    );
};

export default BarChart;
