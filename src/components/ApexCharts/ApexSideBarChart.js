import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import Baseurl from '../Baseurl';

const ApexSideBarChart = ({ onFlagChange }) => {
  const username1 = localStorage.getItem("username");
  let username = "";

  if (username1){
 username = username1.replace(/"/g, "");
  }
  const [flag, setFlag] = useState('');
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (username && chartData.length === 0) {
      fetchData();
    }
  }, [username]); 

  const fetchData = async () => {
    try {
      const response = await fetch(`${Baseurl}/ctopup-transaction-api/topFranchise?username=${username}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      console.log("govardhan", JSON.stringify(data));

      if (Array.isArray(data.data)) {
        setChartData(data.data);
      } else {
        console.error('Data from API is not in the expected format:', data);
      }

      setFlag(data.message); 
    } catch (error) {
      console.error('Error fetching circle data:', error);
    }
  };

  const series = [{
    data: chartData.map(item => item.Amount)
  }];
  
  const options = {
    chart: {
      type: 'bar',
      height: 350
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: true,
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: chartData.map(item => item.DealerId), // Use DealerId for x-axis categories
      title: {
        text: 'Total Amount',
        style: {
          fontWeight: 'bold' // Make the X-axis title text bold
        }
      }
    },
    yaxis: {
      title: {
        text: 'Dealer ID',
        style: {
          fontWeight: 'bold' // Make the X-axis title text bold
        }
      }
    },
    tooltip: {
      custom: function({ series, seriesIndex, dataPointIndex }) {
        const Amount = series[0][dataPointIndex];
        const DealerId = chartData[dataPointIndex].DealerId;
        return `<div>Amount: ${Amount}</div><div>DealerId: ${DealerId}</div>`;
      }
    }
  };

  return (
    <div>
      <div id="chart">
        <ReactApexChart options={options} series={series} type="bar" height={350} />
      </div>
    </div>
  );
};

export default ApexSideBarChart;


