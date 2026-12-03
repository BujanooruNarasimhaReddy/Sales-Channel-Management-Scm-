import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
 
const Dashbar = () => {
  const [selectedBar, setSelectedBar] = useState("EPIN");
 
  useEffect(() => {
    console.log("Selected Bar: ", selectedBar);
  }, [selectedBar]);
 
  const handleBarClick = (barName) => {
    console.log("Bar Name: ", barName);
    setSelectedBar(barName);
  };
 
  const renderBar = (data1,data2,data3,data4) => {
    const labels = ['16:00', '15:00', '14:00', '13:00', '12:00', '11:00', '10:00', '9:00', '8:00', '7:00', '6:00', '5:00', '4:00', '3:00', '2:00', '1:00', '00:00', '23:00', '22:00', '21:00', '20:00', '19:00', '18:00', '17:00'];
 
    const options = {
      scales: {
        x: {
          title: {
            display: true,
            text: 'Time',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Expenses',
          },
        },
      },
    };
 
    return (
      <div className='mt-3'>
        <h6 className="text-center">{selectedBar} 24 hr traffic</h6>
        <Bar data={data1} options={options} />
        <Bar data={data2} options={options} />
        <Bar data={data3} options={options} />
        <Bar data={data4} options={options} />
      </div>
    );
  };
 
  const data1 = {
    labels: ['16:00', '15:00', '14:00', '13:00', '12:00', '11:00', '10:00', '9:00', '8:00', '7:00', '6:00', '5:00', '4:00', '3:00', '2:00', '1:00', '00:00', '23:00', '22:00', '21:00', '20:00', '19:00', '18:00', '17:00'],
    datasets: [
      {
        label: '2021 expenses',
        data: [7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9, 7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9],
        backgroundColor: '#4f81bc',
      },
      {
        label: '2022 expenses',
        data: [10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14, 10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14],
        backgroundColor: '#f79647',
      },
    ],
  };
  const data2 = {
    labels: ['16:00', '15:00', '14:00', '13:00', '12:00', '11:00', '10:00', '9:00', '8:00', '7:00', '6:00', '5:00', '4:00', '3:00', '2:00', '1:00', '00:00', '23:00', '22:00', '21:00', '20:00', '19:00', '18:00', '17:00'],
    datasets: [
      {
        label: '2021 expenses',
        data: [7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9, 7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9],
        backgroundColor: '#4f81bc',
      },
      {
        label: '2022 expenses',
        data: [10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14, 10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14],
        backgroundColor: '#f79647',
      },
    ],
  };
  const data3 = {
    labels: ['16:00', '15:00', '14:00', '13:00', '12:00', '11:00', '10:00', '9:00', '8:00', '7:00', '6:00', '5:00', '4:00', '3:00', '2:00', '1:00', '00:00', '23:00', '22:00', '21:00', '20:00', '19:00', '18:00', '17:00'],
    datasets: [
      {
        label: '2021 expenses',
        data: [7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9, 7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9],
        backgroundColor: '#4f81bc',
      },
      {
        label: '2022 expenses',
        data: [10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14, 10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14],
        backgroundColor: '#f79647',
      },
    ],
  };
  const data4 = {
    labels: ['16:00', '15:00', '14:00', '13:00', '12:00', '11:00', '10:00', '9:00', '8:00', '7:00', '6:00', '5:00', '4:00', '3:00', '2:00', '1:00', '00:00', '23:00', '22:00', '21:00', '20:00', '19:00', '18:00', '17:00'],
    datasets: [
      {
        label: '2021 expenses',
        data: [7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9, 7, 4, 20, 15, 8, 6, 7, 4, 12, 20, 16, 9],
        backgroundColor: '#4f81bc',
      },
      {
        label: '2022 expenses',
        data: [10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14, 10, 8, 15, 18, 12, 10, 14, 8, 16, 25, 20, 14],
        backgroundColor: '#f79647',
      },
    ],
  };
 
  return (
    <div>
    {renderBar(selectedBar === "EPIN" ? data1 :
              selectedBar === "WEB" ? data2:
              selectedBar === "APP" ? data3 :
              selectedBar === "USSD" ? data4: null)}
  </div>
  
  );
};
 
export default Dashbar;