import React from 'react';
import ReactApexChart from 'react-apexcharts';

class ApexPieChart extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            series: [44, 55, 23, 43, 22],
            options: {
                chart: {
                    width: 380,
                    type: 'pie',
                },
                labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
                legend: {
                    position: 'top', // Adjust the position here to move the legend to the top
                },
                responsive: [{
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 100
                        },
                        legend: {
                            position: 'top'
                        }
                    }
                }]
            },
        };
    }

    render() {
        return (
            <div>
                <div id="chart">
                    <ReactApexChart options={this.state.options} series={this.state.series} type="pie"  />
                </div>
                <div id="html-dist"></div>
            </div>
        );
    }
}

export default ApexPieChart;
