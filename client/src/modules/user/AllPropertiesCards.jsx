import React from 'react';

const AllPropertiesCards = ({ property }) => {
  return (
    <div style={{
      border: '1px solid #ddd', borderRadius: '8px', padding: '16px', margin: '10px', maxWidth: '300px'
    }}>
      <h3>{property?.title || "Sample Property Title"}</h3>
      <p>{property?.location || "Location, City"}</p>
      <p><strong>${property?.price || "000"} / month</strong></p>
    </div>
  );
};

export default AllPropertiesCards;