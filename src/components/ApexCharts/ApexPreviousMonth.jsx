import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import Baseurl from '../Baseurl';
 

const ApexPreviousMonth = () => {
  const username1 = localStorage.getItem("username");
  let username = "";

  if (username1){
  username = username1.replace(/"/g, "");
  }
  const [chartData, setChartData] = useState({
    previousMonthTransactions: 0,
    previousMonthTotalAmount: 0,
  });
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/rangeCount?username=${username}`);
       console.log("previous month data :"+JSON.stringify(response));
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const responseData = await response.json();
        console.log(responseData);
 
        // Check if responseData.data is an array with length greater than 0
        if (Array.isArray(responseData.data) && responseData.data.length > 0) {
          // Extract specific data points and update chartData state
          const { previous_month_transactions,current_month_transactions,current_month_total_amount, previous_month_total_amount } = responseData.data[0];
          setChartData({
         
            previousMonthTotalAmount: previous_month_total_amount,
           
            currentMonthTotalAmount: current_month_total_amount,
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
      height: 250,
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
      categories: ['Current Month Total Amount', 'Previous Month Total Amount'], // Labels for the x-axis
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
        rotate: 0,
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
      // text: 'Bar Graph for Previous & Current Month Total Amount Count',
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
      <h5 className='text-left ms-3 mt-3  '>  Previous & Current Month Total Amount Count</h5>
        {chartData.currentMonthTotalAmount !== 0 && chartData.previousMonthTotalAmount !== 0 ? (
          <ReactApexChart options={options} series={[{ data: [chartData.currentMonthTotalAmount, chartData.previousMonthTotalAmount] }]}
           type="bar"
           
            height={350} />
        ) : (
            <p>No Data Available In Bar Charts</p>
        )}
      </div>
    </div>
  );
};
 
export default ApexPreviousMonth;