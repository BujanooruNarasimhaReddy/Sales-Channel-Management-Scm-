// import React, { useState, useEffect } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import Baseurl from '../Baseurl';
 
// const ApexMonthlyTransctions = () => {
//   const username1 = localStorage.getItem("username");
//   let username = "";
 
//   if (username1) {
//     username = username1.replace(/"/g, '');
//   }
 
//   console.log(username); // Use username in your code as needed
 
//   const [chartData, setChartData] = useState([]);
 
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(`${Baseurl}/ctopup-transaction-api/roleBasedProductSum?username=${username}`);
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         const responseData = await response.json();
//         console.log("barData"+responseData.data);
        
//         if (Array.isArray(responseData.data) && responseData.data.length > 0) {
//           // Extract specific data points and update chartData state
//           setChartData(responseData);
//         } else {
//           // If no data is available, set chartData to null or an empty array
//           setChartData([]); // or setChartData(null);
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };
 
//     fetchData();
//   }, [username]); // Include username in the dependency array to fetch data when it changes
 
//   const options = {
//     chart: {
//       type: 'bar',
//       height: 350,
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false, // Set to true for horizontal bars
//       },
//     },
//     xaxis: {
//       categories: ['EPIN', 'APP', 'USSD' , 'STK' , 'WEB'], // Example x-axis categories
//       title: {
//         text: 'X-Axis Title',
//       },
//     },
//     yaxis: {
//       title: {
//         text: 'Y-Axis Title',
//       },
//     },
//     series: [
//       {
//         name: 'Series Name', // Provide a name for the series
//         data: chartData, // Provide your chart data here
//       },
//     ],
//     title: {
//       text: 'Bar Graph for Previous Month Transactions',
//       offsetY: 330,
//       align: 'center',
//       style: {
//         color: '#444',
//       },
//     },
//   };
 
//   return (
//     <div>
//       <div id="chart">
//         {chartData.App && chartData.Epin && chartData.Stk && chartData.Web && chartData.Ussd > 0 ? (
//           <ReactApexChart options={options}  type="bar" height={350} />
//         ) : (
//           <p>No Data Available In Bar Charts</p>
//         )}
//       </div>
//     </div>
//   );
// };
 
// export default ApexMonthlyTransctions;
// import React, { useState, useEffect } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import Baseurl from '../Baseurl';
 
// const ApexMonthlyTransctions = () => {
//   const username1 = localStorage.getItem("username");
//   let username = "";
 
//   if (username1) {
//     username = username1.replace(/"/g, '');
//   }
 
//   console.log(username); // Use username in your code as needed
 
//   const [chartData, setChartData] = useState({});
 
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(`${Baseurl}/ctopup-transaction-api/roleBasedProductSum?username=${username}`);
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         const data1 = await response.json();
//         console.log("barData" + JSON.stringify(data1))
 
//         if (data1.status ==200) {
//             console.log(data1.data);
//           // Extract specific data points and update chartData state
//           setChartData(data1.data);
//         } else {
//           // If no valid data is available, set chartData to an empty array
//           setChartData([]);
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };
 
//     fetchData();
//   }, [username]); // Include username in the dependency array to fetch data when it changes
 
//   const options = {
//     chart: {
//       type: 'bar',
//       height: 350,
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false, // Set to true for horizontal bars
//       },
//     },
//     xaxis: {
//       categories: ['EPIN', 'APP', 'USSD', 'STK', 'WEB'], // Example x-axis categories
//       title: {
//         text: 'X-Axis Title',
//       },
//     },
//     yaxis: {
//       title: {
//         text: 'Y-Axis Title',
//       },
//     },
//     series: [
//       {
//         name: 'Series Name', // Provide a name for the series
//         data: chartData, // Provide your chart data here
//       },
//     ],
//     title: {
//       text: 'Bar Graph for Previous Month Transactions',
//       offsetY: 330,
//       align: 'center',
//       style: {
//         color: '#444',
//       },
//     },
//   };
//  console.log(chartData)
//   return (
//     <div>
//       <div id="chart">
//         {chartData && chartData.length > 0 ? (
//           <ReactApexChart options={options} type="bar"    height={350} />
//         ) : ( 
//           <p>No data available for the chart</p>
//         )}
//       </div>
//     </div>
//   );
// };
 
// export default ApexMonthlyTransctions;

// working code

// import React, { useState, useEffect } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import Baseurl from '../Baseurl';

// const ApexMonthlyTransctions = () => {
//   const username1 = localStorage.getItem("username");
//   let username = "";

//   if (username1) {
//     username = username1.replace(/"/g, '');
//   }

//   const [chartData, setChartData] = useState({});

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(`${Baseurl}/ctopup-transaction-api/roleBasedProductSum?username=${username}`);
//         if (!response.ok) {
//           throw new Error('Network response was not ok');
//         }
//         const data1 = await response.json();
//         console.log(data1);

//         if (data1.status === 200 && data1.data) {
//           setChartData(data1.data);
//         } else {
//           setChartData({});
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };

//     fetchData();
//   }, [username]);

//   const options = {
//     chart: {
//       type: 'bar',
//       height: 350,
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false,
//       },
//     },
//     xaxis: {
//       categories: Object.keys(chartData),
//       title: {
//         text: 'Bar Graph for Monthly Transactions',
//       },
//     },
//     yaxis: {
//       title: {
//         text: 'Transactions',
//       },
//     },
//     series: [
//       {
//         name: 'Transactions',
//         data: Object.values(chartData),
//       },
//     ],
//     // title: {
//     //   text: 'Bar Graph for Previous Month Transactions',
//     //   offsetY: 330,
//     //   align: 'center',
//     //   style: {
//     //     color: '#444',
//     //   },
//     // },
//   };

//   return (
//     <div>
//       <div id="chart">
//         {chartData && Object.keys(chartData).length > 0 ? (
//           <ReactApexChart options={options} type="bar" series={options.series} height={350} />
//         ) : (
//           <p>No data available for the chart</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ApexMonthlyTransctions;

// working code

import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import Baseurl from '../Baseurl';

const ApexMonthlyTransctions = () => {
  const username1 = localStorage.getItem("username");
  let username = "";

  if (username1) {
    username = username1.replace(/"/g, '');
  }

  const [chartData, setChartData] = useState({});
  const [clickedIndex, setClickedIndex] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/roleBasedProductSum?username=${username}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data1 = await response.json();
        console.log(data1);

        if (data1.status === 200 && data1.data) {
          setChartData(data1.data);
        } else {
          setChartData({});
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [username]);

  const handleClick = (event, chartContext, config) => {
    const clickedBarIndex = config.dataPointIndex;
    console.log('Clicked bar index:', clickedBarIndex);
    setClickedIndex(clickedBarIndex); // Update clickedIndex state
  };

  const options = {
    chart: {
      type: 'bar',
      height: 350,
    },

    xaxis: {
      categories: Object.keys(chartData),
      title: {
        text: ' Monthly Transactions',
        top:200,
      },
    },
    yaxis: {
      title: {
        text: 'Total Amount',
      },
    },
    series: [
      {
        name: 'Total Amount',
        data: Object.values(chartData),
      },
    ],
  };

  return (
    <div>
      <div id="chart">
        {chartData && Object.keys(chartData).length > 0 ? (
          <ReactApexChart options={options}
           type="bar" series={options.series} height={350} />
        ) : (
          <p>No data available for the chart</p>
        )}
      </div>
      {clickedIndex !== null && (
        <p>Clicked index: {clickedIndex}</p>
      )}
    </div>
  );
};

export default ApexMonthlyTransctions;
