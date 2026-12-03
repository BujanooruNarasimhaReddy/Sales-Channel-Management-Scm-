import React from 'react';
import { useParams } from 'react-router-dom';
import { Pie } from 'react-chartjs-2';

const SubPieChart = () => {
    const { color } = useParams();

    const data = {
        labels: ['SubColor1', 'SubColor2', 'SubColor3'],
        datasets: [
            {
                label: `Sub Chart for ${color}`,
                data: [100, 50, 200],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 206, 86, 0.5)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return <Pie data={data} />;
};

export default SubPieChart;
