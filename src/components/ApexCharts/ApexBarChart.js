// import React from 'react';
// import ReactApexChart from 'react-apexcharts';

// class ApexBarChart extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       selectedDataIndex: 0, // Initialize the selected dataset index
      
//       series: [
//         {
//           name: 'Epin',
//           data:[0,1500,3000,4500,6500,8000,9500]
//         },
//         {
//           name: 'App',
//           data: [0,1500,3000,4500,6500,8000,9500]
//         },
//         {
//           name: 'Ussd',
//           data: [0,1500,3000,4500,6500,8000,9500]
//         },
//         {
//           name: 'Web',
//           data: [0,1500,3000,4500,6500,8000,9500]
//         },
//         {
//           name: 'Stk',
//           data:[0,1500,3000,4500,6500,8000,9500]
//         },
//         {
//           name: 'Ussd',
//           data:[0,1500,3000,4500,6500,8000,9500]
//         },
//       ],
//       options: {
//         chart: {
//           height: 350,
//           type: 'bar',
//           width:200
//         },
//         plotOptions: {
//           bar: {
//             borderRadius: 10,
//             dataLabels: {
//               position: 'top', // top, center, bottom
//             },
//           }
//         },
//         dataLabels: {
//           enabled: true,
//           formatter: function (val) {
//             return val + "%";
//           },
//           offsetY: -20,
//           style: {
//             fontSize: '12px',
//             colors: ["#304758"]
//           }
//         },
//         xaxis: {
//           categories: ["","Epin","Ussd","App","Web","Stk"],
//           position: 'bottom',
//           axisBorder: {
//             show: false
//           },
//           axisTicks: {
//             show: false
//           },
//           crosshairs: {
//             fill: {
//               type: 'gradient',
//               gradient: {
//                 colorFrom: '#D8E3F0',
//                 colorTo: '#BED1E6',
//                 stops: [0, 100],
//                 opacityFrom: 0.4,
//                 opacityTo: 0.5,
//               }
//             }
//           },
//           tooltip: {
//             enabled: true,
//           }
//         },
//         yaxis: {
//           categories: ["0","2000","4000","6000","8000","10000","12000","14000","16000"],
//           axisBorder: {
//             show: false
//           },
//           axisTicks: {
//             show: false,
//           },
//           labels: {
//             show: true, // Show labels on y-axis
//             formatter: function (val) {
//               return val;
//             }
//           }
//         },
//         title: {
//           text: "All Channel Transactions",
//           floating: true,
//           offsetY:5, // Adjust the offsetY as needed
//           align: "top" // Set align to 'top' to position the title at the top
//         }
//       },
//     };
//   }

//   handleChartClick = () => {
//     this.setState((prevState) => ({
//       selectedDataIndex: (prevState.selectedDataIndex + 1) % this.state.series.length
//     }));
//   }

//   render() {
//     return (
//       <div>
//         <div id="chart" onClick={this.handleChartClick}>
//           <ReactApexChart options={this.state.options} series={[this.state.series[this.state.selectedDataIndex]]} type="bar" height={350} />
//         </div>
//       </div>
//     );
//   }
// }

// export default ApexBarChart;


import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import Baseurl from '../Baseurl';
 
const ApexBarChart = () => {
  const username1 = localStorage.getItem("username");
  let username = "";
 
  if (username1) {
    username = username1.replace(/"/g, '');
  }
 
  console.log(username); // Use username in your code as needed
 
  const [chartData, setChartData] = useState([]);
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/roleBasedProductSum?username=${username}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const responseData = await response.json();
        console.log(responseData.data);
        
        if (Array.isArray(responseData.data) && responseData.data.length > 0) {
          // Extract specific data points and update chartData state
          setChartData(responseData.data);
        } else {
          // If no data is available, set chartData to null or an empty array
          setChartData([]); // or setChartData(null);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
 
    fetchData();
  }, [username]); // Include username in the dependency array to fetch data when it changes
 
  const options = {
    chart: {
      type: 'bar',
      height: 350,
    },
    plotOptions: {
      bar: {
        horizontal: false, // Set to true for horizontal bars
      },
    },
    xaxis: {
      categories: ['EPIN', 'APP', 'USSD' , 'STK' , 'WEB'], // Example x-axis categories
      title: {
        text: 'X-Axis Title',
      },
    },
    yaxis: {
      title: {
        text: 'Y-Axis Title',
      },
    },
    series: [
      {
        name: 'Series Name', // Provide a name for the series
        data: chartData, // Provide your chart data here
      },
    ],
    title: {
      text: 'Bar Graph for Previous Month Transactions',
      offsetY: 330,
      align: 'center',
      style: {
        color: '#444',
      },
    },
  };
 
  return (
    <div>
      <div id="chart">
        {chartData.length > 0 ? (
          <ReactApexChart options={options} series={options.series} type="bar" height={350} />
        ) : (
          <p>No Data Available In Bar Charts</p>
        )}
      </div>
    </div>
  );
};
 
export default ApexBarChart;
 





                           