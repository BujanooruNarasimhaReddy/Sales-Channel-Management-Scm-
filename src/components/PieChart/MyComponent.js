import React from 'react';
import PieChart from './PieChart';

const MyComponent = () => {
    const handleLabelClick = (label) => {
        // Redirect or perform any action based on the clicked label
        console.log('Clicked label:', label);
    };

    return (
        <div>
            <PieChart handleLabelClick={handleLabelClick} />
        </div>
    );
};

export default MyComponent;
