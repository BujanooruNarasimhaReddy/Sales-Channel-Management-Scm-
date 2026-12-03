import React, { useEffect, useState } from "react";
import { getUserurl, getbaseurlotp } from "../src/ConfigLoader";
import Bsnllogoimg from "./components/images/image.png";
import { useNavigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/privateRoutes";
import { fireLogout, logoutAndRedirect } from "./utils/logout";
import "./App.css";
import Header from "../src/components/Header/Header";
import Sidebar from "../src/components/Sidebar/Sidebar";
import CreateFranchise from "./components/DealerManagement/CreateFranchise";
import Appusercreation from "./components/Mobileappusercreation/Appusercreation";
import DealerHierarchyChange from "./components/DealerManagement/DealerHierarchyChange";
import Walletadjustment from "./components/WalletManagement/Walletadjustment";
import Purgedealer from "./components/WalletManagement/Purgedealer";
import Dealerwalletstock from "./components/WalletManagement/Dealerwalletstock";
import Dealerstatus from "./components/DealerManagement/Dealerstatus";
import ModifyDealer from "./components/DealerManagement/ModifyDealer";
import ModifyDealerEdit from "./components/DealerManagement/ModifyDealerEdit";
import UserCreation from "./components/UserManagement/UserCreation";
import FranchiseAddBalance from "../src/components/Commission/FranchiseAddBalance";
import ModifyPermissions from "./components/UserManagement/ModifyPermissions";
import ModifyPermissionsEdit from "./components/UserManagement/ModifyPermissionsEdit";
import AddPlanConfig from "./components/Plan&NumberConfiguration/AddPlanConfig";
import AddNewPlan from "./components/Plan&NumberConfiguration/AddNewPlan";
import DenominationConfig from "./components/Plan&NumberConfiguration/DenominationConfig";
import AddMnp from "./components/Plan&NumberConfiguration/AddMnp";
import PrepaidFRC from "./components/Commission/CommissionConfiguration/Prepaid/PrepaidFRC";
import PrepaidOTF from "./components/Commission/CommissionConfiguration/Prepaid/PrepaidOTF";
import Landline from "./components/Commission/CommissionConfiguration/Landline";
import Postpaid from "./components/Commission/CommissionConfiguration/Postpaid";
import Ctopuplogin from "../src/components/LoginPage/Ctopuplogin";
import AddNumberSeries from "./components/Plan&NumberConfiguration/AddNumberSeries";
import AddTable from "./components/Plan&NumberConfiguration/AddTable";
import DealerMpinReset from "./components/DealerManagement/DealerMpinReset";
import Dashboard from "./components/DealerManagement/Dashboard";
import ForgotPassword from "./components/ForgotPassword";
import ExitConfirmation from "./ExitConfirmation";
import Logout from "./components/Logout/Logout";
import UserReports from "./components/UserActivityReports/UserReports";
import TransactionReports from "./components/Reports/TransactionReports";
import WalletReports from "./components/Reports/WalletReports";
import StockMovementCancellation from "./components/WalletManagement/StockMovementCancellation";
import ModifyMnp from "./components/Plan&NumberConfiguration/ModifyMnp";
import ModifyNumberseries from "./components/Plan&NumberConfiguration/ModifyNumberSeries";
import ModifyMnpedit from "./components/Plan&NumberConfiguration/ModifyMnpedit";
import ModifyNumberseriesEdit from "./components/Plan&NumberConfiguration/ModifyNumberSeriesEdit";
import ModifyUserStatus from "./components/UserManagement/ModifyUserStatus";
import VarepReports from "./components/VarepReports/VarepReports";
import VarepQueue from "./components/VarepReports/VarepQueue";
import BulkRecharge from "./components/BulkRecharge/BulkRecharge";
import Bulkpurge from "../src/components/WalletManagement/Bulkpurge";
import ChangePass from "./components/LoginPage/ChangePass";
import VarepForceactivation from "./components/VarepForceactivation";
import ModifyDenominationEdit from "./components/Plan&NumberConfiguration/ModifyDenominationEdit";
import ModifyDenomination from "./components/Plan&NumberConfiguration/ModifyDenomination";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ModifyCommision from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyPrepaidFrc";
import ModifyCommisionedit from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyPrepaidFrcEdit";
import TransactionStatus from "./components/TransactionStatus/TransactionStatus";
import ModifyUser from "./components/UserManagement/ModifyUser";
import ModifyUseredit from "./components/UserManagement/ModifyUseredit";
import ModifyPrepaidOtf from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyPrepaidOtf";
import ModifyPrepaidOtfEdit from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyPrepaidOtfEdit";
import ModifyLandLine from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyLandLine";
import ModifyPostPaid from "./components/Commission/CommissionConfiguration/CommissionModification/ModifyPostPaid";
import Dealertree from "./components/DealerManagement/Dealertree";
import TopupReversal from "./components/TopupReversal/TopupReversal";
import Postpaidedit from "./components/Commission/CommissionConfiguration/CommissionModification/Postpaidedit";
import Landlineedit from "./components/Commission/CommissionConfiguration/CommissionModification/Landlineedit";
import ChangePassword from "../src/components/UserManagement/ChangePassword";
import ErrorPage from "./components/Errorpage";
import Siminventory from "./components/SimInventory/Siminventory";
import Searchdealer from "./components/DealerManagement/Searchdealer";
import Searchdealeredit from "./components/DealerManagement/Searchdealeredit";
import Searchuser from "./components/UserManagement/Searchuser";
import Searchuseredit from "./components/UserManagement/Searchuseredit";
import Simsaleupload from "./components/Simsaleupload/Simsaleupload";
import Mnpcommission from "./components/MnpCommission/Mnpcommission";
import Pendingclearence from "./components/Pendingclearence/Pendingclearence";
import PyroInReconcillation from "./components/PyroInReconcillation/PyroInReconcillation";
import BulkRechargeReport from "./components/BulkRecharge/BulkRechargeReport";
import PostpaidPendingclearance from "./components/Pendingclearence/PostpaidPendingclearance";
import LandlinePendingclearance from "./components/Pendingclearence/LandlinePendingclearance";
import LandlinePyroInReconcillation from "./components/PyroInReconcillation/LandlinePyroInReconcillation";
import PostpaidPyroInReconcillation from "./components/PyroInReconcillation/PostpaidPyroInReconcillation";
import Eauctiondate from "./components/E-Auction/Eauctiondate";
import Eauctionupload from "./components/E-Auction/Eauctionupload";
import MultirechargeRetry from "./components/VarepReports/MultirechargeRetry";
import DrealerCreation from "./components/DealerManagement/DrealerCreation";
import Varepcancel from "./components/VarepReports/Varepcancel";
import Multirechargecancelreport from "./components/VarepReports/Multirechargecancelreport";
import Generateinvoice from "./components/InvoiceManagement/Generateinvoice";
import GetPendinginvoice from "./components/InvoiceManagement/GetPendinginvoice";
import Mnpapproval from "./components/MnpCommission/Mnpapproval";
import MnpTracker from "./components/MnpCommission/MnpTracker";
import DIfferedInvoiceunregistered from "./components/InvoiceManagement/DIfferedInvoiceunregistered";
import FinalApproval from "./components/InvoiceManagement/FinalApproval";
import Frcapproval from "./components/FrcCommission/Frcapproval";
import Frcunregistered from "./components/FrcCommission/Frcunregistered";
import SimUpgradeapproval from "./components/SimUpgrade/SimUpgradeapproval";
import SimUpgradeunregistered from "./components/SimUpgrade/SimUpgradeunregistered";
import Cbpunregister from "./components/CBP/Cbpunregister";
import Cbptracker from "./components/CBP/Cbptracker";
import DefferTracker from "./components/InvoiceManagement/DefferTracker";
import SimupgradeTracker from './components/SimUpgrade/SimupgradeTracker';
import Frctracker from './components/FrcCommission/Frctracker';
import Bulkpurgereport from './components/WalletManagement/Bulkpurgereport';
import IntialssaCaf from './components/CAF/IntialssaCaf';
// import Finalapproval from './components/CAF/Finalapproval';

import CAFTracker from './components/CAF/CAFTracker';

import FosBillApproval from './components/FOS/FosBillApproval';
import FosInvoiceunreg from './components/FOS/FosInvoiceunreg';
import FOSfinalApproval from './components/FOS/FOSfinalApproval';


import DenominationCreate from './components/Denomination/DenominationCreate'
import DenominationDelete from './components/Denomination/DenominationDelete'
import DenominationDownload from './components/Denomination/DenominationDownload'
import DenominationReport from './components/Denomination/DenominationReport'

import LandlineCommissionCreate from './components/LandlineCommission/LandlineCommissionCreate'
import LandlineCommissionDelete from './components/LandlineCommission/LandlineCommissionDelete'
import LandlineCommissionDownload from './components/LandlineCommission/LandlineCommissionDownload'
import LandlineCommissionReport from './components/LandlineCommission/LandlineCommissionReport'



import PostpaidCommissionCreate from './components/PostpaidCommission/PostpaidCommissionCreate'
import PostpaidCommissionDelete from './components/PostpaidCommission/PostpaidCommissionDelete'
import PostpaidCommissionDownload from './components/PostpaidCommission/PostpaidCommissionDownload'
import PostpaidCommissionReport from './components/PostpaidCommission/PostpaidCommissionReport'



import PrepaidCommissionCreate from './components/PrepaidCommission/PrepaidCommissionCreate'
import PrepaidCommissionDelete from './components/PrepaidCommission/PrepaidCommissionDelete'
import PrepaidCommissionDownload from './components/PrepaidCommission/PrepaidCommissionDownload'
import PrepaidCommissionReport from './components/PrepaidCommission/PrepaidCommissionReport'
import CAFFinalapproval from './components/CAF/CAFFinalapproval';
import CafUnregister from './components/CAF/CafUnregister';
import FosCreation from "./components/FMTCreation/FosCreation";
import FosTracker from "./components/FOS/FosTracker";
import MnpUnregister from './components/MnpCommission/MnpUnregister';
import AssignRettofos from './components/FMTCreation/AssignRettofos';
import Deleteretailerfromfos from './components/FMTCreation/Deleteretailerfromfos';
import FOSBillGenerate from './components/FOS/FOSBillGenerate';
import DrishtiUserManagement from "./components/Mobileappusercreation/DrishtiUserManagement";




function App() {
  const [Userurl, setUserurl] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("scm_theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("scm_theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("scm-dark-theme");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.classList.remove("scm-dark-theme");
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [darkMode]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Add logic to determine login status (e.g., from local storage)
  useEffect(() => {
    const loggedIn = sessionStorage.getItem("isLoggedIn");
    setIsLoggedIn(!!loggedIn);
    if (!loggedIn) {
      localStorage.clear();
    }

    const fetchUserurl = async () => {
      const url = await getUserurl();
      setUserurl(url);
    };
    fetchUserurl();
  }, []);

  // User activity monitoring logic
  useEffect(() => {
    if (!isLoggedIn || !Userurl) return; // wait until both are ready

    let lastActivityTime = Date.now();
    let idleInterval;

    const resetIdleTime = () => {
      lastActivityTime = Date.now();
    };

    const checkActivity = () => {
      window.addEventListener("mousemove", resetIdleTime);
      window.addEventListener("mousedown", resetIdleTime);
      window.addEventListener("keypress", resetIdleTime);
      window.addEventListener("scroll", resetIdleTime);
      window.addEventListener("touchstart", resetIdleTime);

      idleInterval = setInterval(() => {
        const now = Date.now();
        const idleDurationInSeconds = Math.floor(
          (now - lastActivityTime) / 1000,
        );
        if (idleDurationInSeconds > 300) {
          Logout();
        }
      }, 10000);
    };

    checkActivity();

    return () => {
      window.removeEventListener("mousemove", resetIdleTime);
      window.removeEventListener("mousedown", resetIdleTime);
      window.removeEventListener("keypress", resetIdleTime);
      window.removeEventListener("scroll", resetIdleTime);
      window.removeEventListener("touchstart", resetIdleTime);
      clearInterval(idleInterval);
    };
  }, [isLoggedIn, Userurl]);

  // Tab-close → immediate logout. Tab switch/minimize → 5-min countdown
  useEffect(() => {
    if (!isLoggedIn || !Userurl) return;

    let switchTimer;

    const getUsername = () => {
      const username = localStorage.getItem("username");
      return username ? username.replace(/"/g, "") : "";
    };

    const handleFireLogout = () => {
      const username1 = getUsername();
      if (!username1) return;
      fireLogout(Userurl, username1);
    };

    // const handleVisibilityChange = () => {
    //   if (document.visibilityState === "hidden") {
    //     switchTimer = setTimeout(handleFireLogout, 5 * 60 * 1000);
    //   } else {
    //     clearTimeout(switchTimer);
    //   }
    // };

    // Tab/browser close → immediate logout
    window.addEventListener("pagehide", handleFireLogout);
    window.addEventListener("beforeunload", handleFireLogout);
    // document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("pagehide", handleFireLogout);
      window.removeEventListener("beforeunload", handleFireLogout);
      // document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimeout(switchTimer);
    };
  }, [isLoggedIn, Userurl]);

  const user = localStorage.getItem("username");
  const pass = localStorage.getItem("password");
  const isLogin1 = localStorage.getItem("isLoggedIn");
  const isLogin = sessionStorage.getItem("isLoggedIn");
  const userInfo = localStorage.getItem("userInfo");

  const Logout = async () => {
    const username = localStorage.getItem("username");
    const username1 = username ? username.replace(/"/g, "") : "";
    logoutAndRedirect(Userurl, username1);
  };

  useEffect(() => {
    // Disable Right Click
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    // Disable DevTools Shortcuts
    const handleKeyDown = (e) => {
      const key = (e.key || "").toUpperCase();

      // F12
      if (key === "F12") {
        e.preventDefault();
        return;
      }

      // Ctrl + Shift + I / J / C
      if (
        e.ctrlKey &&
        e.shiftKey &&
        ["I", "J", "C"].includes(key)
      ) {
        e.preventDefault();
        return;
      }

      // Ctrl + U
      if (e.ctrlKey && key === "U") {
        e.preventDefault();
        return;
      }

      // Ctrl + S
      if (e.ctrlKey && key === "S") {
        e.preventDefault();
        return;
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {isLogin === "true" ? (
        <div className={`scm-app-layout ${darkMode ? "scm-dark-mode" : ""}`}>
          <Header
            toggleSidebar={() => setSidebarOpen((prev) => !prev)}
            isSidebarOpen={sidebarOpen}
            darkMode={darkMode}
            toggleDarkMode={() => setDarkMode((prev) => !prev)}
          />
          <div className="scm-app-body">
            <aside className={`scm-app-sidebar ${sidebarOpen ? "scm-sidebar-open" : ""}`}>
              <Sidebar closeMobileSidebar={() => setSidebarOpen(false)} />
            </aside>
            {sidebarOpen && (
              <div
                className="scm-sidebar-backdrop"
                onClick={() => setSidebarOpen(false)}
              />
            )}
            <main className="scm-app-main-content">
              <div className="scm-app-page-wrapper">
                <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route
                  exact
                  path="/CreateFranchise"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <CreateFranchise />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/DrealerCreation"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <ErrorBoundary>
                        <DrealerCreation />
                      </ErrorBoundary>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/DealerHierarchyChange"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <DealerHierarchyChange />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyDealerEdit"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <ModifyDealerEdit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/walletadjustment"
                  element={
                    <PrivateRoute permissionKey="wallet_permissions">
                      <Walletadjustment />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/purgedealer"
                  element={
                    <PrivateRoute permissionKey="wallet_permissions">
                      <Purgedealer />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/dealerwalletstock"
                  element={
                    <PrivateRoute permissionKey="stock_check">
                      <Dealerwalletstock />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/dealerstatus"
                  element={
                    <PrivateRoute permissionKey="dealer_status">
                      <Dealerstatus />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyDealer"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <ModifyDealer />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/TransactionReports"
                  element={
                    <PrivateRoute permissionKey="reports_permissions">
                      <TransactionReports />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/WalletReports"
                  element={
                    <PrivateRoute permissionKey="reports_permissions">
                      <WalletReports />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/UserReports"
                  element={
                    <PrivateRoute permissionKey="user_activity_reports">
                      <UserReports />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/UserCreation"
                  element={
                    <PrivateRoute permissionKey="user_permissions">
                      <UserCreation />
                    </PrivateRoute>
                  }
                />
                <Route path="/Searchdealer" element={<Searchdealer />} />
                <Route
                  path="/Searchdealeredit"
                  element={<Searchdealeredit />}
                />
                {/* <Route
                  path="/Appusercreation"
                  element={
                    <PrivateRoute permissionKey="mobileApp">
                      <Appusercreation />
                    </PrivateRoute>
                  }
                /> */}
                  <Route
                  path="/DrishtiUserManagement"
                  element={
                    <PrivateRoute permissionKey="mobileApp">
                      <DrishtiUserManagement/>
                    </PrivateRoute>
                  }
                />
                
                
                <Route
                  path="/VarepReports"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <VarepReports />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/Varepcancel"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <ErrorBoundary>
                        <Varepcancel />
                      </ErrorBoundary>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/VarepQueue"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <VarepQueue />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/FranchiseAddBalance"
                  element={
                    <PrivateRoute permissionKey="franchise_add_balance">
                      <FranchiseAddBalance />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/DealerMpinReset"
                  element={
                    <PrivateRoute permissionKey="dealer_mpin_reset">
                      <DealerMpinReset />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyPermissions"
                  element={
                    <PrivateRoute permissionKey="user_permissions">
                      <ModifyPermissions />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyPermissionsEdit"
                  element={
                    <PrivateRoute permissionKey="user_permissions">
                      <ModifyPermissionsEdit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/AddPlanConfig"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <AddPlanConfig />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/AddNewPlan"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <AddNewPlan />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/DenominationConfig"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <DenominationConfig />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/AddMnp"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <AddMnp />
                    </PrivateRoute>
                  }
                />

 <Route path="/FOSBillGenerate" element={<FOSBillGenerate/>} />

                <Route path="/FosBillApproval" element={<FosBillApproval />} />
                <Route path="/FosInvoiceunreg" element={<FosInvoiceunreg />} />
                <Route path="/FosFinalApproval" element={<FOSfinalApproval />} />
                    <Route path="/AssignRettofos" element={<AssignRettofos/>} />
                    <Route path="/Deleteretailerfromfos" element={<Deleteretailerfromfos/>} />

                <Route path="/IntialssaCaf" element={<IntialssaCaf />} />
                <Route path="/CAFTracker" element={<CAFTracker />} />
                
    <Route path="/FosTracker" element={<FosTracker />} />
                  
    <Route path="/MnpUnregister" element={<MnpUnregister/>} />
                <Route path="/CAFFinalapproval" element={<CAFFinalapproval/>} />
                <Route path="/CafUnregister" element={<CafUnregister/>} />

                <Route path="/Searchuser" element={<Searchuser/>} />
                <Route
                  path="/FosCreation"
                  element={
                 
                      <FosCreation />
                  
                  }
                />

                <Route
                  path="/Simsaleupload"
                  element={
                    <PrivateRoute permissionKey="simSaleUpload">
                      <Simsaleupload />
                    </PrivateRoute>
                  }
                />
                <Route path="/Searchuseredit" element={<Searchuseredit />} />
                <Route
                  path="/stockcancellation"
                  element={
                    <PrivateRoute permissionKey="wallet_permissions">
                      <StockMovementCancellation />
                    </PrivateRoute>
                  }
                />
                <Route path="/AddTable" element={<AddTable />} />
                <Route
                  path="/PrepaidFRC"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <PrepaidFRC />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/PrepaidOTF"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <PrepaidOTF />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Landline"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <Landline />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Postpaid"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <Postpaid />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyMnp"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ModifyMnp />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Siminventory"
                  element={
                    <PrivateRoute permissionKey="simInventory">
                      <Siminventory />
                    </PrivateRoute>
                  }
                />
                <Route path="/ChangePass" element={<ChangePass />} />
                <Route path="/ChangePassword" element={<ChangePassword />} />
                <Route
                  path="/ModifyPrepaidOtfEdit"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyPrepaidOtfEdit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyPrepaidOtf"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyPrepaidOtf />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/AddNumberSeries"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <AddNumberSeries />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyNumberseries"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ModifyNumberseries />
                    </PrivateRoute>
                  }
                />
                <Route path="/Logout" element={<Logout />} />
                <Route
                  path="/ModifyMnpedit"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ModifyMnpedit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyUserStatus"
                  element={<ModifyUserStatus />}
                />

                <Route
                  path="/ModifyDenominationEdit"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ModifyDenominationEdit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/TransactionStatus"
                  element={
                    <PrivateRoute permissionKey="transaction_status">
                      <TransactionStatus />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyCommission"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyCommision />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyCommisionedit"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyCommisionedit />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/ModifyUser"
                  element={
                    <PrivateRoute permissionKey="user_permissions">
                      <ModifyUser />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyUseredit"
                  element={
                    <PrivateRoute permissionKey="user_permissions">
                      <ModifyUseredit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyPostpaid"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyPostPaid />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyLandline"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <ModifyLandLine />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Landlineedit"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <Landlineedit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Postpaidedit"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <Postpaidedit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Dealertree"
                  element={
                    <PrivateRoute permissionKey="dealer_permissions">
                      <Dealertree />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/TopupReversal"
                  element={
                    <PrivateRoute permissionKey="topup_reversal">
                      <TopupReversal />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Postpaidedit"
                  element={
                    <PrivateRoute permissionKey="commission_permissions">
                      <Postpaidedit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyDenomination"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ErrorBoundary>
                        <ModifyDenomination />
                      </ErrorBoundary>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ModifyNumberseriesEdit"
                  element={
                    <PrivateRoute permissionKey="plans_numberpermissions">
                      <ModifyNumberseriesEdit />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/BulkRecharge"
                  element={
                    <PrivateRoute permissionKey="bulk_recharge">
                      <BulkRecharge />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/BulkRechargeReport"
                  element={
                    <PrivateRoute permissionKey="bulk_recharge">
                      {" "}
                      <BulkRechargeReport />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/BulkPurge"
                  element={
                    <PrivateRoute permissionKey="wallet_permissions">
                      <Bulkpurge />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/Bulkpurgereport"
                  element={
                    <PrivateRoute permissionKey="wallet_permissions">
                      <Bulkpurgereport />
                    </PrivateRoute>
                  }
                />
                <Route path="/ChangePass" element={<ChangePass />} />

                <Route
                  path="/Pendingclearence"
                  element={
                    <PrivateRoute permissionKey="pendingClearence">
                      <Pendingclearence />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/LandlinePendingclearance"
                  element={
                    <PrivateRoute permissionKey="pendingClearence">
                      <LandlinePendingclearance />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/PostpaidPendingclearance"
                  element={
                    <PrivateRoute permissionKey="pendingClearence">
                      <PostpaidPendingclearance />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/PyroInReconcillation"
                  element={
                    <PrivateRoute permissionKey="inReconsilation">
                      <PyroInReconcillation />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/LandlinePyroInReconcillation"
                  element={
                    <PrivateRoute permissionKey="inReconsilation">
                      <LandlinePyroInReconcillation />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/PostpaidPyroInReconcillation"
                  element={
                    <PrivateRoute permissionKey="inReconsilation">
                      <PostpaidPyroInReconcillation />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Frcapproval"
                  element={
                    <PrivateRoute permissionKey="frcStv">
                      <Frcapproval />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/Frcunregistered"
                  element={
                    <PrivateRoute permissionKey="frcStv">
                      <Frcunregistered />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/Frctracker"
                  element={
                    <PrivateRoute permissionKey="frcStv">
                      <Frctracker />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Cbptracker"
                  element={
                    <PrivateRoute permissionKey="cbp">
                      <Cbptracker />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/Cbpunregister"
                  element={
                    <PrivateRoute permissionKey="cbp">
                      <Cbpunregister />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/SimUpgradeapproval"
                  element={
                    <PrivateRoute permissionKey="simUpgrade">
                      <SimUpgradeapproval />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/SimUpgradeunregistered"
                  element={
                    <PrivateRoute permissionKey="simUpgrade">
                      <SimUpgradeunregistered />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/SimupgradeTracker"
                  element={
                    <PrivateRoute permissionKey="simUpgrade">
                      <SimupgradeTracker />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Mnpcommission"
                  element={
                    <PrivateRoute permissionKey="mnp">
                      <Mnpcommission />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Mnpapproval"
                  element={
                    <PrivateRoute permissionKey="mnp">
                      <Mnpapproval />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/MnpTracker"
                  element={
                    <PrivateRoute permissionKey="mnp">
                      <MnpTracker />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Eauctionupload"
                  element={
                    <PrivateRoute permissionKey="e_auction">
                      <Eauctionupload />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Eauctiondate"
                  element={
                    <PrivateRoute permissionKey="e_auction">
                      <Eauctiondate />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/FinalApproval"
                  element={
                    <PrivateRoute permissionKey="deferredCommission">
                      <FinalApproval />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/GetPendinginvoice"
                  element={
                    <PrivateRoute permissionKey="deferredCommission">
                      <GetPendinginvoice />
                    </PrivateRoute>
                  }
                />


                <Route
                  exact
                  path="/DIfferedInvoiceunregistered"
                  element={
                    <PrivateRoute permissionKey="deferredCommission">
                      <DIfferedInvoiceunregistered />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/Generateinvoice"
                  element={
                    <PrivateRoute permissionKey="deferredCommission">
                      <Generateinvoice />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/DefferTracker"
                  element={
                    <PrivateRoute permissionKey="deferredCommission">
                      <DefferTracker />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/VarepForceactivation"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <VarepForceactivation />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/Multirechargecancelreport"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <ErrorBoundary>
                        <Multirechargecancelreport />
                      </ErrorBoundary>
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/MultirechargeRetry"
                  element={
                    <PrivateRoute permissionKey="varep_reports">
                      <MultirechargeRetry />
                    </PrivateRoute>
                  }
                />



                <Route
                  exact
                  path="/DenominationCreate"
                  element={
                    <PrivateRoute permissionKey="denominations">
                      <DenominationCreate />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/DenominationDelete"
                  element={
                    <PrivateRoute permissionKey="denominations">
                      <DenominationDelete />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/DenominationDownload"
                  element={
                    <PrivateRoute permissionKey="denominations">
                      <DenominationDownload />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/DenominationReport"
                  element={
                    <PrivateRoute permissionKey="denominations">
                      <DenominationReport />
                    </PrivateRoute>
                  }
                />


                <Route
                  exact
                  path="/LandlineCommissionCreate"
                  element={
                    <PrivateRoute permissionKey="landline_commissions">
                      <LandlineCommissionCreate />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/LandlineCommissionDelete"
                  element={
                    <PrivateRoute permissionKey="landline_commissions">
                      <LandlineCommissionDelete />
                    </PrivateRoute>
                  }
                />


                <Route
                  exact
                  path="/LandlineCommissionDownload"
                  element={
                    <PrivateRoute permissionKey="landline_commissions">
                      <LandlineCommissionDownload />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/LandlineCommissionReport"
                  element={
                    <PrivateRoute permissionKey="landline_commissions">
                      <LandlineCommissionReport />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/PostpaidCommissionCreate"
                  element={
                    <PrivateRoute permissionKey="postpaid_commissions">
                      <PostpaidCommissionCreate />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/PostpaidCommissionDelete"
                  element={
                    <PrivateRoute permissionKey="postpaid_commissions">
                      <PostpaidCommissionDelete />
                    </PrivateRoute>
                  }
                />


                <Route
                  exact
                  path="/PostpaidCommissionDownload"
                  element={
                    <PrivateRoute permissionKey="postpaid_commissions">
                      <PostpaidCommissionDownload />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/PostpaidCommissionReport"
                  element={
                    <PrivateRoute permissionKey="postpaid_commissions">
                      <PostpaidCommissionReport />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/PrepaidCommissionCreate"
                  element={
                    <PrivateRoute permissionKey="prepaid_commissions">
                      <PrepaidCommissionCreate />
                    </PrivateRoute>
                  }
                />

                <Route
                  exact
                  path="/PrepaidCommissionDelete"
                  element={
                    <PrivateRoute permissionKey="prepaid_commissions">
                      <PrepaidCommissionDelete />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/PrepaidCommissionDownload"
                  element={
                    <PrivateRoute permissionKey="prepaid_commissions">
                      <PrepaidCommissionDownload />
                    </PrivateRoute>
                  }
                />
                <Route
                  exact
                  path="/PrepaidCommissionReport"
                  element={
                    <PrivateRoute permissionKey="prepaid_commissions">
                      <PrepaidCommissionReport />
                    </PrivateRoute>
                  }
                />


                </Routes>
              </div>
            </main>
          </div>

          {/* Fixed Bottom Footer */}
          <footer className="scm-app-fixed-footer">
            <div className="scm-footer-inner">
              <span className="scm-footer-navy">© 2025–2026 All rights reserved. </span>
              <span className="scm-footer-orange">
                Design, development & support by <strong>M/s Pyro Holdings Pvt. Ltd.</strong>
              </span>
            </div>
          </footer>
        </div>
      ) : (
        <div>
          <Routes>
            <Route path="/" element={<Ctopuplogin />} />

            {/* <Route path="/GetPendinginvoice" element={<DIfferedInvoiceunregistered/>} /> */}
            {/* <Route path="/" element={<Mnpapproval />} /> */}
            {/* <Route path="/" element={<GetPendinginvoice />} /> */}
            <Route path="/ChangePassword" element={<ChangePassword />} />
            <Route path="/Forgotpassword" element={<ForgotPassword />} />
            <Route path="/ChangePass" element={<ChangePass />} />
            {/* <Route path='*' element={<ErrorPage/>} /> */}
          </Routes>
        </div>
      )}
    </>
  );
}

export default App;
