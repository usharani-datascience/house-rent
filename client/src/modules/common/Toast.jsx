import React from 'react';

const Toast = ({ message }) => {
  return (
    <div style={{
      position: 'fixed', bottom: '20px', right: '20px', 
      backgroundColor: '#333', color: '#fff', 
      padding: '10px 20px', borderRadius: '5px'
    }}>
      {message || "Notification toast active"}
    </div>
  );
};

export default Toast;