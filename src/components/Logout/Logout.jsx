import React, { useState, useEffect } from 'react';
// import Baseurl, { Userurl } from '../Baseurl';
import { getUserurl } from "../../ConfigLoader";
import { logoutAndRedirect } from "../../utils/logout";
const Logout = () => {
   const [Userurl, setUserurl] = useState("");
  useEffect(() => {
    const fetchUserurl = async () => {
      try {
        const url = await getUserurl();
        setUserurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
 
    fetchUserurl();
  }, []);
  const username = localStorage.getItem("username");
  let username1 = ""
  if (username){
    username1 = username.replace(/"/g, '');
  }
 
 
  console.log(username1);

  useEffect(() => {
    fetchLogout();
  }, [username1]);


// LOgout api // 

  const fetchLogout = async () => {
    logoutAndRedirect(Userurl, username1);
  };

  return (
    <div>
      {/* You can add further UI components or messages related to logout */}
    </div>
  );
};

export default Logout;