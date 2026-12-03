// OtpContext.js
import React, { createContext, useContext, useState } from "react";

const OtpContext = createContext();

export const useOtp = () => useContext(OtpContext);

export const OtpProvider = ({ children }) => {
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  return (
    <OtpContext.Provider value={{ isOtpVerified, setIsOtpVerified }}>
      {children}
    </OtpContext.Provider>
  );
};
