// import React, { Component } from 'react';
// import CanvasJSReact from '@canvasjs/react-charts';

// var CanvasJSChart = CanvasJSReact.CanvasJSChart;

// class MonthlyTransactions extends Component {


//     render() {
//         const previousMonthData = [
//             { label: "Epin",  y: 21  },
//             { label: "App", y: 13  },
//             { label: "Epin", y: 7  },
//             { label: "Web",  y: 7  },
//             { label: "Stk",  y: 37  }
//         ];

//         const currentMonthData = [
//             { label: "Epin",  y: 15  }, // Example data for current month
//             { label: "App", y: 25  },
//             { label: "Epin", y: 10  },
//             { label: "Web",  y: 20  },
//             { label: "Stk",  y: 30  }
//         ];

//         const optionsPreviousMonth = {
//             title: {
//                 text: "Previous Month Transactions"
//             },
//             data: [
//                 {
//                     type: "column",
//                     dataPoints: previousMonthData
//                 }
//             ]
//         };

//         const optionsCurrentMonth = {
//             title: {
//                 text: "Current Month Transactions"
//             },
//             data: [
//                 {
//                     type: "column",
//                     dataPoints: currentMonthData
//                 }
//             ]
//         };

//         return (
//             <div className='monthly-transactions'>
//                 <div className='chart-container'>
//                     <CanvasJSChart options={optionsPreviousMonth} />
//                 </div>
//                 <div className='chart-container'>
//                     <CanvasJSChart options={optionsCurrentMonth} />
//                 </div>
//             </div>
//         );
//     }
// }

// export default MonthlyTransactions;
