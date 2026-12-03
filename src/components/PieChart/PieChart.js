import React, { useState, useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import Baseurl from '../Baseurl';
 
const PieChart = () => {
  const username1 = localStorage.getItem('username');
  let username = '' ;
  if (username1) {
 username = username1.replace(/"/g, '');
  }
  const zoneid1 = localStorage.getItem('zoneid');
  let zoneid2 = '' ;
  if (zoneid1) {
  zoneid2 = zoneid1.replace(/"/g, '');
  }
  const role_id = localStorage.getItem('roleId');
  
  const [RoleId, setRoleId] = useState(role_id ? role_id.replace(/"/g, '') : '');
  const [filterActive, setFilterActive] = useState(true);
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedZone, setSelectedZone] = useState([]);
  const [selectedCircle, setSelectedCircle] = useState('');
  const [channel, setChannel] = useState('');
  const [channel2, setChannel2] = useState('');
  const [channel1, setChannel1] = useState('');
  const [channelTypeId, setChannelTypeId] = useState('');
  const [isCentered, setIsCentered] = useState(true); // Initial centered state




// All Channels api //

  useEffect(() => {
    
    fetch(`${Baseurl}/ctopup-transaction-api/roleBasedTransactions?username=${username}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        if (data.status === 200 && data.data && data.data.length > 0) {
          const servicesData = Object.entries(data.data[0]).map(([service, count], index) => ({
            service,
            count,
            serviceId: index + 1,
          }));
          console.log(servicesData[0].service);
          setServices(servicesData);
          setChannel2(data.data[1].Pan_India ?? data.data[1].Zone ?? data.data[1].Circle);
        } else {
          console.error('No data found in the response:', data.message);
        }
      })
      .catch(error => console.error('Error fetching service data:', error));
  }, [username]);
 
  // Define the getServiceNameById function
  const getServiceNameById = (id) => {
    switch (id) {
      case 1:
        return 'App';
      case 2:
        return 'Epin';
      case 3:
        return 'Stk';
      case 4:
        return 'Web';
      case 5:
        return 'Ussd';
      default:
        return '';
    }
  };
 
// Zone Based api // 


  const handleServiceClick = async (service) => {
    console.log(role_id);
    if ( role_id == 4 || role_id == 5 || role_id == 6) {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/zoneBasedTransactions?channelId=${service.serviceId}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log();
        setSelectedService(service);
        setSelectedZone(data.data[0]);
        setChannelTypeId(service.serviceId);
        setChannel(data.data[1].Zone);
        setChannel1(data.data[1].Zone);
        console.log(data.data[1].Zone);
      } catch (error) {
        console.error('Error fetching zone data:', error);
      }
    } 
    
    if (role_id === '2' || role_id === '3')   {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/zoneBasedTransactions?channelId=${service.serviceId}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log();
        setSelectedService(service);
        setSelectedZone(data.data[0]);
        setChannelTypeId(service.serviceId);
        setChannel(data.data[1].Zone);
        setChannel1(data.data[1].Zone);
        console.log(data.data[1].Zone);
      } catch (error) {
        console.error('Error fetching zone data:', error);
      }
    }
     if (role_id == 1) {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/zoneBasedCircleTransactions?zoneid=${zoneid2}&channelid=${service.serviceId}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setChannel();
        setSelectedService(service);
        setSelectedZone(data.data[0]);
        setChannel(data.data[1].Circle);
        console.log(data.data[1].Circle);
        setChannel(data.data[1].Zone);
        setChannel1(data.data[1].Circle);
   
      } catch (error) {
        console.error('Error fetching zone data:', error);
      }
    }
  };
 
  const getZoneNameById1 = (selectedZone) => {
    console.log(selectedZone);
    switch (selectedZone) {
      case 'North':
        return 2;
      case 'East':
        return 3;
      case 'West':
        return 4;
      case 'South':
        return 1;
      default:
        return 0;
    }
  };
 
  const handleServiceClick1 = async (selectedZone, service) => {
    console.log(selectedZone);
    if (role_id === 5 || role_id == 4 || role_id == 6  ) {
      try {
        const response = await fetch(`${Baseurl}/ctopup-transaction-api/zoneBasedCircleTransactions?zoneid=${getZoneNameById1(selectedZone)}&channelid=${channelTypeId}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSelectedCircle(data.data[0]);
        setChannel(data.data[1].Circle);
      
      
      } catch (error) {
        console.error('Error fetching circle data:', error);
      }
    }
  };
 
  const maxLength = 7;
  const filteredLabels = Object.keys(selectedZone).filter(label => label.length <= maxLength);
  const labelElements = filteredLabels.map(label => <div key={label}>{label}</div>);
 
  return (
    <div className='d-flex' style={{ justifyContent: isCentered ? 'center' : 'flex-start' }}>
       
      <div className='d-flex justify-content-center'>
      
      <div>
        {/* <h6 className=' text-center '>All Channel Transactions</h6> */}
        <h6 className='text-center ms-5' style={{ width: '200px' }}>{channel2}</h6>
 
        <Pie
          className='mb-3'
          data={{
            labels: services.map(service => getServiceNameById(service.serviceId)), 
            datasets: [{
              label: 'Transactions',
              data: services.map(service => service.count),
              backgroundColor: ['#30a4fc', '#e27116', '#f9be00', '#65b232', '#917bd9'],
              borderColor: ['#fff'],
              borderWidth: 1,
            }],
          }}
          options={{
            onClick: (_, chartElements) => {
              if (chartElements.length) {
                const clickedIndex = chartElements[0].index;
                handleServiceClick(services[clickedIndex]);
              }
            },
          }}
        />
             </div>
      </div>
      {/* <div className='justify-content-center'>
        <a onClick={() => setFilterActive(!filterActive)}>
          {filterActive ? 'M' : 'L'}
        </a>
      </div> */}
      {selectedService && selectedZone && (
        <div className='justify-content-center  '>
          <h6 className='text-center ms-5' style={{ width: '200px' }}>{channel1}</h6>
          <Pie
            className='mt-1'
            data={{
              labels : Object.keys(selectedZone), // Use filtered labels if filterActive is true
              datasets: [{
                // label: `${getServiceNameById(selectedService.serviceId)} `,
                label: 'Transactions',
                data: Object.values(selectedZone),
                backgroundColor: [
                  '#30a4fc', '#e27116', '#f9be00', '#65b232', '#917bd9',
                  '#C57868', '#68A6C5', '#F08080', '#6E8880', '#16BBB6'
                ],
                borderColor: ['#fff'],
                borderWidth: 2,
              }],
            }}
            options={{
              onClick: (_, chartElements) => {
                if (chartElements.length) {
                  const clickedIndex = chartElements[0].index;
                  handleServiceClick1(Object.keys(selectedZone)[clickedIndex]);
                }
              },
            }}
          />
        </div>
      )}
      {selectedCircle && (
        <div>
          <h6 className='text-center ms-5' style={{  width: '200px' }}>{channel}</h6>
          <Pie
            className='mt-1'
            data={{
              labels: Object.keys(selectedCircle),
              datasets: [{
                // label: `${getZoneNameById1(selectedService.service)} Circles`,
                label: 'Transactions',
                data: Object.values(selectedCircle),
                backgroundColor: ['#30a4fc', '#e27116', '#f9be00', '#65b232', '#917bd9',
                   '#C57868', '#68A6C5', '#F08080', '#6E8880', '#16BBB6'
                ],
                borderColor: ['#fff'],
                borderWidth: 1,
              }],
            }}
          />
        </div>
      )}
    </div>
  );
};
 
export default PieChart;