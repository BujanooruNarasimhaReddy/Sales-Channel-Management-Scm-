// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Baseurl from '../src/components/Baseurl';
// function ExitConfirmation() {
//   const [showModal, setShowModal] = useState(false);
//   const [shouldLeave, setShouldLeave] = useState(false);
//   const navigate = useNavigate();

//   const handleExitClick = () => {
//     setShowModal(true);
//   };

//   const confirmLeave = () => {
//     setShouldLeave(true);
//     setShowModal(false);
//   };

//   const cancelLeave = () => {
//     setShowModal(false);
//   };

//   useEffect(() => {
//     if (shouldLeave) {
//       // Call your logout function here
//       Logout();
//       navigate('/goodbye'); // or wherever you want to redirect
//     }
//   }, [shouldLeave, navigate]);

//    const Logout = async () => {
//   const username = localStorage.getItem("username");
//   let username1 = '';
//   if (username) {
//     username1 = username.replace(/"/g, ''); // Correct variable usage
//   }

//   if (!username1) return; // Exit if username1 is not available

//   const OPTIONS = {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//   };

//   try {
//     const response = await fetch(`${Baseurl}/ctopup-user-api/logout?username=${username1}`, OPTIONS);
//     const data = await response.json();

//     if (data.status === 200) {
//       localStorage.clear();
//       window.location.href = "/"; // Corrected redirection
//     } else if (data.status === 404) {
//       console.error("Logout failed: User not found");
//     }
//   } catch (error) {
//     console.error("Error logging out:", error);
//   }
// }

//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <button onClick={handleExitClick}>Exit</button>

//       {showModal && (
//         <div style={styles.modal}>
//           <p>Are you sure you want to leave?</p>
//           <button onClick={confirmLeave}>Yes</button>
//           <button onClick={cancelLeave}>No</button>
//         </div>
//       )}
//     </div>
//   );
// }

// const styles = {
//   modal: {
//     position: 'fixed',
//     top: '30%',
//     left: '30%',
//     backgroundColor: 'white',
//     padding: '20px',
//     border: '1px solid black',
//     zIndex: 1000,
//   },
// };

// export default ExitConfirmation;
