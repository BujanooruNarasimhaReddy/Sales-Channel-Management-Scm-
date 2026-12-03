import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import Baseurl from '../Baseurl';
 
const ApexCurrentchart = () => {
  const username1 = localStorage.getItem("username");
  let username = "";

  if (username1){
 username = username1.replace(/"/g, "");
  }
  const [chartData, setChartData] = useState({
    currentMonthTransactions: 0,
    currentMonthTotalAmount: 0,
  });
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/rangeCount?username=${username}`);
        console.log("current month transctions :" +JSON.stringify(response))
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const responseData = await response.json();
        console.log(responseData); 
 
        if (Array.isArray(responseData.data) && responseData.data.length > 0) {
          const { previous_month_transactions,current_month_transactions,current_month_total_amount, previous_month_total_amount } = responseData.data[0];
          setChartData({
            currentMonthTransactions: current_month_transactions,

            previousMonthTransactions: previous_month_transactions,
           
            
          });
        } else {
          console.error('Invalid data format:', responseData.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
 
    fetchData();
  }, []);
 
  const options = {
    chart: {
      height: 350,
      type: 'bar',
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 10,
        dataLabels: {
          position: 'top',
        },
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val;
      },
      offsetX: -20,
      style: {
        fontSize: '12px',
        colors: ["#304758"]
      }
    },
    xaxis: {
      categories: ['Current Month Transactions', 'Previous Month Transactions'], // Labels for the x-axis
      position: 'top',
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      crosshairs: {
        fill: {
          type: 'gradient',
          gradient: {
            colorFrom: '#D8E3F0',
            colorTo: '#BED1E6',
            stops: [0, 100],
            opacityFrom: 0.4,
            opacityTo: 0.5,
          }
        }
      },
      tooltip: {
        enabled: true,
      },
      labels: {
        rotate: 0, // Set rotate to 0 for horizontal labels
      }
    },
    yaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: false,
        formatter: function (val) {
          return val;
        }
      }
    },
    title: {
      // text: 'Bar Graph for Previous & Current Month Total Transaction Count',
      floating: true,
      offsetY: 330,
      align: 'center',
      style: {
        color: '#444'
      }
    }
  };
 
  return (
    <div>
      <div id="chart">
      <h5 className='text-left ms-3 mt-3  '>Previous & Current Month Total Transaction Count</h5>
        {chartData.previous_month_total_amount !== 0 && chartData.currentMonthTotalAmount !== 0 && chartData.currentMonthTransactions !==0 && chartData.previousMonthTransactions !==0 ? (
          <ReactApexChart options={options} series={[{ data: [chartData.currentMonthTransactions, chartData.previousMonthTransactions] }]} type="bar" height={350} />
        ) : (
          <p>No Data Available In Bar Charts</p>
        )}
      </div>
    </div>
  );
};
 
export default ApexCurrentchart;