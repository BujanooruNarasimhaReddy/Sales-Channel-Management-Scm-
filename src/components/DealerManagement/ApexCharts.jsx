// import React from 'react';
// import ReactApexChart from 'react-apexcharts';

// class ApexCharts extends React.Component {


//   constructor(props) {
//     super(props);

//     this.state = {
//       series: [{
//         name: 'Sales',
//         data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5]
//       }],
//       options: {
//         chart: {
//           height: 350,
//           type: 'line',
//         },
//         forecastDataPoints: {
//           count: 7
//         },
//         stroke: {
//           width: 5,
//           curve: 'smooth'
//         },
//         xaxis: {
//           type: 'datetime',
//           categories: [
//             '00:00', '01:00', '02:00', '03:00', '04:00', '05:00',
//             '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
//             '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
//             '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'
//           ],
//           labels: {
//             formatter: function(value, timestamp, opts) {
//               return value; // Display the time directly
//             }
//           }
//         },
//         title: {
//           text: 'Forecast',
//           align: 'left',
//           style: {
//             fontSize: '16px',
//             color: '#666'
//           }
//         },
//         fill: {
//           type: 'gradient',
//           gradient: {
//             shade: 'dark',
//             gradientToColors: ['#FDD835'],
//             shadeIntensity: 1,
//             type: 'horizontal',
//             opacityFrom: 1,
//             opacityTo: 1,
//             stops: [0, 100, 100, 100]
//           },
//         },
//         yaxis: {
//           min: -10,
//           max: 40
//         }
//       }
//     };
//   }

//   render() {
//     return (
//       <div>
//         <div id="chart">
//           <ReactApexChart options={this.state.options} series={this.state.series} type="line" height={350} />
//         </div>
//         <div id="html-dist"></div>
//       </div>
//     );
//   }
// }

// export default ApexCharts;
// import React, { useEffect, useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import Baseurl from '../Baseurl';


// const ApexCharts = () => {



//     const [epindata,setEpindata] = useState('');
// const [appdata,setAppdata] = useState('');
//   const [chartData, setChartData] = useState({

//     series: [{
//       name: 'Total Transactions',
//       data: []
//     }],
//     options: {
//       chart: {
//         height: 350,
//         type: 'line',
//       },
//       stroke: {
//         width: 5,
//         curve: 'smooth'
//       },
//       xaxis: {
//         type: 'datetime',
//         categories: [],
//         labels: {
//           formatter: function (value, timestamp, opts) {
//             return new Date(timestamp).toLocaleTimeString(); // Display time in 24-hour format
//           }
//         }
//       },
//       title: {
//         text: 'Total Transactions',
//         align: 'left',
//         style: {
//           fontSize: '16px',
//           color: '#666'
//         }
//       },
//       fill: {
//         type: 'gradient',
//         gradient: {
//           shade: 'dark',
//           gradientToColors: ['#FDD835'],
//           shadeIntensity: 1,
//           type: 'horizontal',
//           opacityFrom: 1,
//           opacityTo: 1,
//           stops: [0, 100, 100, 100]
//         },
//       },
//       yaxis: {
//         min: 0,
//         max: 10 // Set an appropriate max value based on your data
//       }
//     }
//   });

// useEffect(() => {
//     fetchData1();
//     fetchData2();
//   }, []);
//   const fetchData2 = async () => {
//     try {
//       const response = await fetch(`${Baseurl}/ctopup-transaction-api/count?channelTypeId=${2}`);

//       if (!response.ok) {
//         throw new Error(`Failed to fetch data. Status: ${response.status}`);
//       }
//       const data = await response.json();
//       const transformedData = transformData(data.data);
//       setAppdata(transformedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };



//  // EPIN API //



//  const fetchData1 = async () => {
//     try {
//       const response = await fetch(`${Baseurl}/ctopup-transaction-api/count?channelTypeId=${3}`);

//       if (!response.ok) {
//         throw new Error(`Failed to fetch data. Status: ${response.status}`);
//       }
//       const data = await response.json();
//       const transformedData = transformData(data.data);

//       // Update chart data if chart instance exists
     

//       setEpindata(transformedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };


// const transformData = () => {

// }


//   return (
//     <div>
//       <div id="chart">
//         <ReactApexChart options={chartData.options} series={chartData.series} type="line" height={350} />
//       </div>
//       <div id="html-dist"></div>
//     </div>
//   );
// }

// export default ApexCharts;
// import React, { useEffect, useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import Baseurl from '../Baseurl';

// const ApexCharts = () => {
//   const [epindata, setEpindata] = useState([]);
//   const [appdata, setAppdata] = useState([]);

//   const [chartData, setChartData] = useState({
//     series: [
//       {
//         name: 'EPIN Transactions',
//         data: []
//       },
//       {
//         name: 'APP Transactions',
//         data: []
//       }
//     ],
//     options: {
//       chart: {
//         height: 350,
//         type: 'line',
//       },
//       stroke: {
//         width: 5,
//         curve: 'smooth'
//       },
//       xaxis: {
//         type: 'category',
//         categories: Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`),
//         labels: {
//           formatter: function (value, timestamp, opts) {
//             return value; // Display the time directly
//           }
//         }
//       },
//       title: {
//         text: 'Total Transactions',
//         align: 'left',
//         style: {
//           fontSize: '16px',
//           color: '#666'
//         }
//       },
//       fill: {
//         type: 'gradient',
//         gradient: {
//           shade: 'dark',
//           gradientToColors: ['#FDD835'],
//           shadeIntensity: 1,
//           type: 'horizontal',
//           opacityFrom: 1,
//           opacityTo: 1,
//           stops: [0, 100, 100, 100]
//         },
//       },
//       yaxis: {
//         min: 0,
//         max: 1, // Adjust max value based on your data
//         tickAmount: 10,
//         labels: {
//           formatter: function (value) {
//             return value.toFixed(1);
//           }
//         }
//       }
//     }
//   });

//   const fetchData2 = async () => {
//     try {
//       const response = await fetch(`${Baseurl}/ctopup-transaction-api/count?channelTypeId=${2}`);
//       if (!response.ok) {
//         throw new Error(`Failed to fetch data. Status: ${response.status}`);
//       }
//       const data = await response.json();
//       const transformedData = transformData(data.data);
//       setAppdata(transformedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   const fetchData1 = async () => {
//     try {
//       const response = await fetch(`${Baseurl}/ctopup-transaction-api/count?channelTypeId=${3}`);
//       if (!response.ok) {
//         throw new Error(`Failed to fetch data. Status: ${response.status}`);
//       }
//       const data = await response.json();
//       const transformedData = transformData(data.data);
//       setEpindata(transformedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   const transformData = (data) => {
//     return data.map(entry => ({
//       x: `${entry.HOUR}:00`,
//       y: entry.TOTALTRANSACTIONS / 10 // Assuming you want to scale the values to 0.1 increments
//     }));
//   };

//   useEffect(() => {
//     fetchData1();
//     fetchData2();
//   }, []);

//   useEffect(() => {
//     // Update chart data if chart instance exists
//     setChartData(prevData => ({
//       ...prevData,
//       series: [
//         { ...prevData.series[0], data: epindata },
//         { ...prevData.series[1], data: appdata }
//       ],
//       options: {
//         ...prevData.options,
//         xaxis: {
//           ...prevData.options.xaxis,
//           categories: Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`)
//         }
//       }
//     }));
//   }, [epindata, appdata]);

//   return (
//     <div>
//       <div id="chart">
//         <ReactApexChart options={chartData.options} series={chartData.series} type="line" height={350} />
//       </div>
//       <div id="html-dist"></div>
//     </div>
//   );
// }

// export default ApexCharts;
