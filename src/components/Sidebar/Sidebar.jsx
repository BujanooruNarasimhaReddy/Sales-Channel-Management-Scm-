import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../Sidebar/Sidebar.css";
// import Baseurl, { Userurl } from '../Baseurl';
import { getUserurl } from "../../ConfigLoader";
import { logoutAndRedirect } from "../../utils/logout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faCaretUp,
  faChartLine,
  faMagnifyingGlass,
  faUserGear,
  faUserPlus,
  faBolt,
  faGavel,
  faFileSignature,
  faHandshake,
  faHourglassHalf,
  faMobileScreen,
  faMobileRetro,
  faSimCard,
  faRightLeft,
} from "@fortawesome/free-solid-svg-icons";

const ROUTE_MENU_MAP = {
  // Dealer Management
  "/drealercreation": "dealer",
  "/modifydealer": "dealer",
  "/dealertree": "dealer",
  "/dealerhierarchychange": "dealer",
  "/createfranchise": "dealer",

  // Wallet Management
  "/walletadjustment": "wallet",
  "/purgedealer": "wallet",
  "/bulkpurge": "wallet",
  "/bulkpurgereport": "wallet",
  "/stockcancellation": "wallet",

  // User Management
  "/usercreation": "user",
  "/modifyuser": "user",
  "/changepassword": "user",
  "/modifypermissions": "user",
  "/modifyuserstatus": "user",

  // Plan & Number Configuration
  "/denominationconfig": "plans",
  "/modifydenominationedit": "plans",
  "/denominationdeletion": "plans",
  "/addplanconfig": "plans",
  "/addmnp": "plans",
  "/modifymnp": "plans",
  "/addnumberseries": "plans",
  "/modifynumberseries": "plans",

  // Commission Config (Prepaid FRC/OTF, Postpaid, Landline, Modify Commission)
  "/prepaidfrc": "commission",
  "/prepaidotf": "commission",
  "/postpaid": "commission",
  "/landline": "commission",
  "/modifycommission": "commission",
  "/modifyprepaidotf": "commission",
  "/modifypostpaid": "commission",
  "/modifylandline": "commission",

  // Pending Clearance
  "/pendingclearence": "pending",
  "/landlinependingclearance": "pending",
  "/postpaidpendingclearance": "pending",

  // Reconciliation
  "/pyroinreconcillation": "reconciliation",
  "/landlinepyroinreconcillation": "reconciliation",
  "/postpaidpyroinreconcillation": "reconciliation",

  // Reports
  "/transactionreports": "reports",
  "/walletreports": "reports",

  // FMT Creation
  "/foscreation": "fmt",
  "/assignrettofos": "fmt",
  "/deleteretailerfromfos": "fmt",

  // Varep Reports
  "/varepreports": "varep",
  "/varepqueue": "varep",
  "/multirechargeretry": "varep",
  "/varepcancel": "varep",
  "/multirechargecancelreport": "varep",

  // Bulk Recharge
  "/bulkrecharge": "bulk",
  "/bulkrechargereport": "bulk",

  // E-Auction
  "/eauctiondate": "eauction",
  "/eauctionupload": "eauction",

  // CAF Commission
  "/intialssacaf": "invoice",
  "/caffinalapproval": "invoice",
  "/caftracker": "invoice",
  "/cafunregister": "invoice",

  // FOS
  "/fosbillgenerate": "fos",
  "/fosbillapproval": "fos",
  "/fosinvoiceunreg": "fos",
  "/fosfinalapproval": "fos",
  "/fostracker": "fos",

  // Deferred Commission
  "/generateinvoice": "deferred",
  "/getpendinginvoice": "deferred",
  "/differedinvoiceunregistered": "deferred",
  "/finalapproval": "deferred",
  "/deffertracker": "deferred",

  // MNP Management
  "/mnpapproval": "mnp",
  "/mnpunregister": "mnp",
  "/mnptracker": "mnp",

  // FRC Management
  "/frcapproval": "frc",
  "/frcunregistered": "frc",
  "/frctracker": "frc",

  // SIM Upgrade
  "/simupgradeunregistered": "simUpgrade",
  "/simupgradeapproval": "simUpgrade",
  "/simupgradetracker": "simUpgrade",

  // CBP
  "/cbpunregister": "cbp",
  "/cbptracker": "cbp",

  // Denomination
  "/denominationcreate": "denomination",
  "/denominationdelete": "denomination",
  "/denominationdownload": "denomination",
  "/denominationreport": "denomination",

  // Prepaid Commission
  "/prepaidcommissioncreate": "prepaidCommission",
  "/prepaidcommissiondelete": "prepaidCommission",
  "/prepaidcommissiondownload": "prepaidCommission",
  "/prepaidcommissionreport": "prepaidCommission",

  // Postpaid Commission
  "/postpaidcommissioncreate": "postpaidCommission",
  "/postpaidcommissiondelete": "postpaidCommission",
  "/postpaidcommissiondownload": "postpaidCommission",
  "/postpaidcommissionreport": "postpaidCommission",

  // Landline Commission
  "/landlinecommissioncreate": "landlineCommission",
  "/landlinecommissiondelete": "landlineCommission",
  "/landlinecommissiondownload": "landlineCommission",
  "/landlinecommissionreport": "landlineCommission",
};

const Sidebar = ({ closeMobileSidebar }) => {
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

  const dealer_permissions = localStorage.getItem("dealer_permissions");
  let Dealer_permissions = ""; // Declaring outside the block
  if (dealer_permissions) {
    Dealer_permissions = dealer_permissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Dealer_permissions);
    console.log("lineNumber10 : " + Dealer_permissions);
  }

  // console.log("lineNumber9" + Dealer_permissions);
  const deferredCommission = localStorage.getItem("deferredCommission");
  let deffer_permissions = ""; // Declaring outside the block
  if (deferredCommission) {
    deffer_permissions = deferredCommission.replace(/"/g, ""); // Assigning value without 'const'
    console.log(deffer_permissions);
    console.log("lineNumber10 : " + deffer_permissions);
  }

  const MNP = localStorage.getItem("mnp");
  let Mnp = ""; // Declaring outside the block
  if (MNP) {
    Mnp = MNP.replace(/"/g, ""); // Assigning value without 'const'
  }
  const CBP = localStorage.getItem("cbp");
  let Cbp = ""; // Declaring outside the block
  if (CBP) {
    Cbp = CBP.replace(/"/g, ""); // Assigning value without 'const'
  }

  let SimUpgrade = localStorage.getItem("simUpgrade") || "";

  if (SimUpgrade) {
    SimUpgrade = SimUpgrade.replace(/"/g, "");
  }

  let frcStv = localStorage.getItem("frcStv") || "";

  if (frcStv) {
    frcStv = frcStv.replace(/"/g, "");
  }

  const wallet_permissions = localStorage.getItem("wallet_permissions");
  let Wallet_Permissions = ""; // Declaring outside the block
  if (wallet_permissions) {
    Wallet_Permissions = wallet_permissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Wallet_Permissions);
    console.log("lineNumber10 : " + Wallet_Permissions);
  }
  const dealer_status = localStorage.getItem("dealer_status");
  let Dealer_Status = ""; // Declaring outside the block
  if (dealer_status) {
    Dealer_Status = dealer_status.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Dealer_Status);
    console.log("lineNumber10 : " + Dealer_Status);
  }

  // console.log("lineNumber9" + Wallet_Permissions);
  const user_permissions = localStorage.getItem("user_permissions");
  let User_Permissions = ""; // Declaring outside the block
  if (user_permissions) {
    User_Permissions = user_permissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(User_Permissions);
    console.log("lineNumber10 : " + User_Permissions);
  }

  console.log("lineNumber9: " + Wallet_Permissions);

  const cafPostpaidValue = localStorage.getItem("caf_postpaid");

  const [isCafPostpaid, setIsCafPostpaid] = useState(false);

  useEffect(() => {
    if (cafPostpaidValue === "1") {
      setIsCafPostpaid(true);
    } else {
      setIsCafPostpaid(false);
    }
  }, [cafPostpaidValue]);

  const eAuctionValue = localStorage.getItem("e_auction");

  const [eAuction, setEAuction] = useState(false);
  useEffect(() => {
    if (eAuctionValue === "1" || eAuctionValue === "true") {
      setEAuction(true);
    } else {
      setEAuction(false);
    }
  }, [eAuctionValue]);

  console.log("lineNumber9" + Wallet_Permissions);
  const commission_permissions = localStorage.getItem("commission_permissions");
  let Commssion_Permmissions = ""; // Declaring outside the block
  if (commission_permissions) {
    Commssion_Permmissions = commission_permissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Commssion_Permmissions);
    console.log("lineNumberCp : " + Commssion_Permmissions);
  }
  console.log("lineNumberCp" + Commssion_Permmissions);
  const plans_numberpermissions = localStorage.getItem(
    "plans_numberpermissions",
  );
  let Plans_NumberPermissions = ""; // Declaring outside the block
  if (plans_numberpermissions) {
    Plans_NumberPermissions = plans_numberpermissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Plans_NumberPermissions);
    console.log("lineNumber10 : " + Plans_NumberPermissions);
  }

  console.log("lineNumber9" + Plans_NumberPermissions);

  const reports_permissions = localStorage.getItem("reports_permissions");
  let Reports_Permissions = ""; // Declaring outside the block
  if (reports_permissions) {
    Reports_Permissions = reports_permissions.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Reports_Permissions);
    console.log("lineNumber10 :" + Reports_Permissions);
  }
  console.log("lineNumber9" + Reports_Permissions);

  const dealer_mpin_reset = localStorage.getItem("dealer_mpin_reset");
  let Dealer_Mpin_Permissions = ""; // Declaring outside the block
  if (dealer_mpin_reset) {
    Dealer_Mpin_Permissions = dealer_mpin_reset.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Dealer_Mpin_Permissions);
    console.log("lineNumber10 : " + Dealer_Mpin_Permissions);
  }
  console.log("lineNumber9" + Dealer_Mpin_Permissions);

  const bulk_recharge = localStorage.getItem("bulk_recharge");
  let BulkRecharge = ""; // Declare as variable instead of constant
  if (bulk_recharge) {
    BulkRecharge = bulk_recharge.replace(/"/g, "");
    console.log(BulkRecharge);
  }

  const varep_reports = localStorage.getItem("varep_reports");
  console.log(varep_reports);
  let VarepReports = ""; // Declare as variable instead of constant
  if (varep_reports) {
    VarepReports = varep_reports.replace(/"/g, "");
    console.log("varepREPORTS" + VarepReports);
  }

  const user_activity_reports = localStorage.getItem("user_activity_reports");

  let UserActivity = ""; // Declare as variable instead of constant
  if (user_activity_reports) {
    UserActivity = user_activity_reports.replace(/"/g, "");
    console.log("userreports" + UserActivity);
  }

  const pendingClearence = localStorage.getItem("pendingClearence");
  let PendingClearence = ""; // Declare as variable instead of constant
  if (pendingClearence) {
    PendingClearence = pendingClearence.replace(/"/g, "");
  }

  const [showPendingClearnace, setShowPendingClearnace] = useState(false);
  useEffect(() => {
    if (PendingClearence === "1") {
      // Compare with string "1"
      setShowPendingClearnace(true);
    } else {
      setShowPendingClearnace(false);
    }
  }, []);

  const inReconsilation = localStorage.getItem("inReconsilation");

  let InReconsilation = ""; // Declare as variable instead of constant
  if (inReconsilation) {
    InReconsilation = inReconsilation.replace(/"/g, "");
    console.log("userreports" + InReconsilation);
  }

  const [showInReconsilation, setShowInReconsilation] = useState(false);
  useEffect(() => {
    if (InReconsilation === "1") {
      // Compare with string "1"
      setShowInReconsilation(true);
    } else {
      setShowInReconsilation(false);
    }
  }, []);

  const franchise_add_balance = localStorage.getItem("franchise_add_balance");
  let Franchise_Add_Balance = ""; // Declaring outside the block
  if (franchise_add_balance) {
    Franchise_Add_Balance = franchise_add_balance.replace(/"/g, ""); // Assigning value without 'const'
  }

  const stock_check = localStorage.getItem("stock_check");
  let Stock_Check = ""; // Declaring outside the block
  if (stock_check) {
    Stock_Check = stock_check.replace(/"/g, ""); // Assigning value without 'const'
    console.log(Stock_Check);
    console.log("lineNumbersp : " + Stock_Check);
  }
  console.log("lineNumberSc" + Stock_Check);

  const bulk_purge = localStorage.getItem("bulk_purge");
  let BulkPurge = ""; // Declare as variable instead of constant
  if (bulk_purge) {
    BulkPurge = bulk_purge.replace(/"/g, "");
    console.log(BulkPurge);
  }

  const screen_permissions = localStorage.getItem("screen_permissions");
  let ScreenPermissions = ""; // Declare as variable instead of constant
  if (screen_permissions) {
    ScreenPermissions = screen_permissions.replace(/"/g, "");
    console.log(ScreenPermissions);
  }

  const transaction_status = localStorage.getItem("transaction_status");
  let Transactionstatus = ""; // Declare as variable instead of constant
  if (transaction_status) {
    Transactionstatus = transaction_status.replace(/"/g, "");
    console.log(transaction_status);
  }

  const denominations = localStorage.getItem("denominations"); // ← Added 's'
  console.log(denominations);
  let Denomination = "";
  if (denominations) {
    Denomination = denominations.replace(/"/g, "");
    console.log("Denomination" + denominations);
  }

  const landline_commissions = localStorage.getItem("landline_commissions"); // ← Added 's'
  console.log(landline_commissions);
  let LandlineCommission = "";
  if (landline_commissions) {
    LandlineCommission = landline_commissions.replace(/"/g, "");
    console.log("LandlineCommission" + landline_commissions);
  }

  const postpaid_commissions = localStorage.getItem("postpaid_commissions"); // ← Added 's'
  console.log(postpaid_commissions);
  let PostpaidCommission = "";
  if (postpaid_commissions) {
    PostpaidCommission = postpaid_commissions.replace(/"/g, "");
    console.log("PostpaidCommission" + postpaid_commissions);
  }

  const prepaid_commissions = localStorage.getItem("prepaid_commissions"); // ← Added 's'
  console.log(prepaid_commissions);
  let PrepaidCommission = "";
  if (prepaid_commissions) {
    PrepaidCommission = prepaid_commissions.replace(/"/g, "");
    console.log("PrepaidCommission" + prepaid_commissions);
  }

  const mobileApp = localStorage.getItem("mobileApp");

  const [mobileapp, setMobileapp] = useState(false);

  useEffect(() => {
    let Mobile_App = "";

    if (mobileApp) {
      Mobile_App = mobileApp.replace(/"/g, "");
      console.log("Mobile_App:", Mobile_App);
    }

    setMobileapp(Mobile_App === "1");
  }, [mobileApp]);

  const fosCreationPermission = localStorage.getItem("FOSCreation");

  const [fosCreation, setFosCreation] = useState(false);

  useEffect(() => {
    let Fos_Creation = "";

    if (fosCreationPermission) {
      Fos_Creation = fosCreationPermission.replace(/"/g, "");
      console.log("Fos_Creation:", Fos_Creation);
    }

    setFosCreation(Fos_Creation === "1");
  }, [fosCreationPermission]);

  const simSaleUpload = localStorage.getItem("simSaleUpload");
  let SimSaleUpload = ""; // Declare as variable instead of constant
  if (simSaleUpload) {
    SimSaleUpload = simSaleUpload.replace(/"/g, "");
  }

  const [Simsaleupload, setsSimsaleupload] = useState(false);

  useEffect(() => {
    if (SimSaleUpload === "1") {
      // Compare with string "1"
      setsSimsaleupload(true);
    } else {
      setsSimsaleupload(false);
    }
  }, [SimSaleUpload]);

  const simInventory = localStorage.getItem("simInventory");
  let SimInventory = ""; // Declare as variable instead of constant
  if (simInventory) {
    SimInventory = simInventory.replace(/"/g, "");
  }

  const [showDealer, setshowDealer] = useState(false);
  useEffect(() => {
    if (Dealer_permissions === "1") {
      setshowDealer(true);
    } else {
      setshowDealer(false);
    }
  }, [Dealer_permissions]);

  const [showDiffer, setshowDiffer] = useState(false);
  useEffect(() => {
    if (deffer_permissions === "1") {
      setshowDiffer(true);
    } else {
      setshowDiffer(false);
    }
  }, [deffer_permissions]);

  const [showMnp, setshowMnp] = useState(false);
  useEffect(() => {
    if (Mnp === "1") {
      setshowMnp(true);
    } else {
      setshowMnp(false);
    }
  }, [Mnp]);

  const [showCbp, setshowCbp] = useState(false);
  useEffect(() => {
    if (Cbp === "1") {
      setshowCbp(true);
    } else {
      setshowCbp(false);
    }
  }, [Cbp]);

  const [simUpgrade, setshowsimUpgrade] = useState(false);
  useEffect(() => {
    if (SimUpgrade === "1") {
      setshowsimUpgrade(true);
    } else {
      setshowsimUpgrade(false);
    }
  }, [SimUpgrade]);

  const [showfrcStv, setshowfrcStv] = useState(false);
  useEffect(() => {
    if (frcStv === "1") {
      setshowfrcStv(true);
    } else {
      setshowfrcStv(false);
    }
  }, [frcStv]);

  const [showWallet, setshowWallet] = useState(false);
  useEffect(() => {
    if (Wallet_Permissions === "1") {
      setshowWallet(true);
    } else {
      setshowWallet(false);
    }
  }, [Wallet_Permissions]);
  const [showDealerStatus, setshowDealerStatus] = useState(false);
  useEffect(() => {
    if (Dealer_Status === "1") {
      setshowDealerStatus(true);
    } else {
      setshowDealerStatus(false);
    }
  }, [Dealer_Status]);

  const [showUser, setshowUser] = useState(false);
  useEffect(() => {
    if (User_Permissions === "1") {
      setshowUser(true);
    } else {
      setshowUser(false);
    }
  }, [User_Permissions]);
  const [showWalletStock, setshowWalletStock] = useState(false);
  useEffect(() => {
    if (Stock_Check === "1") {
      setshowWalletStock(true);
    } else {
      setshowWalletStock(false);
    }
  }, [Stock_Check]);

  const [showDealerMpin, setshowDealerMpin] = useState(false);
  useEffect(() => {
    if (Dealer_Mpin_Permissions == "1") {
      setshowDealerMpin(true);
    } else {
      setshowDealerMpin(false);
    }
  }, [Dealer_Mpin_Permissions]);

  const [showPlan, setshowPlan] = useState(false);
  useEffect(() => {
    if (Plans_NumberPermissions === "1") {
      setshowPlan(true);
    } else {
      setshowPlan(false);
    }
  }, [Plans_NumberPermissions]);

  const [showFranchiseAdd, setshowFranchiseAdd] = useState(false);
  useEffect(() => {
    if (Franchise_Add_Balance === "1") {
      setshowFranchiseAdd(true);
    } else {
      setshowFranchiseAdd(false);
    }
  }, [Franchise_Add_Balance]);

  const [showReports, setshowReports] = useState(false);
  useEffect(() => {
    if (Reports_Permissions == "1") {
      setshowReports(true);
    } else {
      setshowReports(false);
    }
  }, [Reports_Permissions]);

  const [showCommission, setshowCommission] = useState(false);
  useEffect(() => {
    if (Commssion_Permmissions === "1") {
      setshowCommission(true);
    } else {
      setshowCommission(false);
    }
  }, [Commssion_Permmissions]);

  const [UserReports, setUserReports] = useState(true);
  useEffect(() => {
    if (UserActivity === "1") {
      setUserReports(true);
    } else {
      setUserReports(false);
    }
  }, [UserActivity]);
  const topup_reversal = localStorage.getItem("topup_reversal");
  const [Topup_reversal, setTopupReversal] = useState(true);
  useEffect(() => {
    if (topup_reversal === "1") {
      setTopupReversal(true);
    } else {
      setTopupReversal(false);
    }
  }, [topup_reversal]);
  const [bulkpurge, setbulkpurge] = useState(true);
  useEffect(() => {
    if (bulk_purge === "1") {
      setbulkpurge(true);
    } else {
      setbulkpurge(false);
    }
  }, [bulk_purge]);

  const [transcationstatus, setTranscationstatus] = useState(true);
  useEffect(() => {
    if (transaction_status === "1") {
      setTranscationstatus(true);
    } else {
      setTranscationstatus(false);
    }
  }, [transaction_status]);

  const [showBulk, setShowBulk] = useState(true);
  useEffect(() => {
    if (bulk_recharge === "1") {
      setShowBulk(true);
    } else {
      setShowBulk(false);
    }
  }, [bulk_recharge]);

  const [varep, setvarep] = useState(true);
  useEffect(() => {
    if (varep_reports === "1") {
      setvarep(true);
    } else {
      setvarep(false);
    }
  }, [varep_reports]);

  const [showScreenPermissions, setshowScreenPermissions] = useState(false);
  useEffect(() => {
    if (ScreenPermissions === "1") {
      setshowScreenPermissions(true);
    } else {
      setshowScreenPermissions(false);
    }
  }, [ScreenPermissions]);
  const [showDenomination, setShowDenomination] = useState(true);
  useEffect(() => {
    if (denominations === "1") {
      setShowDenomination(true);
    } else {
      setShowDenomination(false);
    }
  }, [denominations]);

  const [showLandlineCommission, setShowLandlineCommission] = useState(true);
  useEffect(() => {
    if (landline_commissions === "1") {
      setShowLandlineCommission(true);
    } else {
      setShowLandlineCommission(false);
    }
  }, [landline_commissions]);

  const [showPostpaidCommission, setShowPostpaidCommission] = useState(true);
  useEffect(() => {
    if (postpaid_commissions === "1") {
      setShowPostpaidCommission(true);
    } else {
      setShowPostpaidCommission(false);
    }
  }, [postpaid_commissions]);

  const [showPrepaidCommission, setShowPrepaidCommission] = useState(true);
  useEffect(() => {
    if (prepaid_commissions === "1") {
      setShowPrepaidCommission(true);
    } else {
      setShowPrepaidCommission(false);
    }
  }, [prepaid_commissions]);

  const [step1, setStep1] = useState(1);
  const [isDealerManagementOpen, setIsDealerManagementOpen] = useState(false);
  const [isMnpManagementOpen, setIsMnpManagementOpen] = useState(false);
  const [isFRCnagementOpen, setIsFRCmanagementOpen] = useState(false);
  const [isSimUpgradeOpen, setIsSimUpgradeOpen] = useState(false);
  const [isCbpOpen, setIsCbpOpen] = useState(false);
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);
  const [isCommissionOpen, setIsCommissionOpen] = useState(false);
  const [isPendingclearanceOpen, setIsPendingclearanceOpen] = useState(false);
  const [isReconcillationOpen, setisReconcillationOpen] = useState(false);
  const [isCommissionConfigurationOpen, setIsCommissionConfigurationOpen] =
    useState(false);
  const [isUserScreenPermissionsOpen, setIsUserScreenPermissionsOpen] =
    useState(false);
  const [
    isPlansAndNumberConfigurationOpen,
    setIsPlansAndNumberConfigurationOpen,
  ] = useState(false);
  const [isPrepaidOpen, setIsPrepaidOpen] = useState(false);
  const [isVarepReports, setisVarepReports] = useState(false);
  const [isWalletManagementOpen1, setIsWalletManagementOpen1] = useState(false);
  const [isDenominationOpen, setIsDenominationOpen] = useState(false);
  const [isLandlineCommissionOpen, setIsLandlineCommissionOpen] =
    useState(false);
  const [isPrepaidCommissionOpen, setIsPrepaidCommissionOpen] = useState(false);
  const [isPostpaidCommissionOpen, setIsPostpaidCommissionOpen] =
    useState(false);
  const [isWalletManagementOpen, setIsWalletManagementOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isEauction, setIsEauction] = useState(false);
  const [isinVoice, setIsinVoice] = useState(false);
  const [isFosOpen, setIsFosOpen] = useState(false);
  const [isFmtOpen, setIsFmtOpen] = useState(false);
  const [isDeferredOpen, setIsDeferredOpen] = useState(false);

  // Accordion helper: closes all other top-level menu dropdowns when opening a new one
  const closeAllDropdowns = (except = "") => {
    if (except !== "dealer") setIsDealerManagementOpen(false);
    if (except !== "wallet") setIsWalletManagementOpen(false);
    if (except !== "user") {
      setIsUserManagementOpen(false);
      setIsUserScreenPermissionsOpen(false);
    }
    if (except !== "plans") setIsPlansAndNumberConfigurationOpen(false);
    if (except !== "commission") {
      setIsCommissionOpen(false);
      setIsPrepaidOpen(false);
      setIsWalletManagementOpen1(false);
    }
    if (except !== "reports") setIsReportsOpen(false);
    if (except !== "bulk") setIsBulkOpen(false);
    if (except !== "eauction") setIsEauction(false);
    if (except !== "invoice") setIsinVoice(false);
    if (except !== "fos") setIsFosOpen(false);
    if (except !== "fmt") setIsFmtOpen(false);
    if (except !== "deferred") setIsDeferredOpen(false);
    if (except !== "mnp") setIsMnpManagementOpen(false);
    if (except !== "frc") setIsFRCmanagementOpen(false);
    if (except !== "simUpgrade") setIsSimUpgradeOpen(false);
    if (except !== "cbp") setIsCbpOpen(false);
    if (except !== "pending") setIsPendingclearanceOpen(false);
    if (except !== "reconciliation") setisReconcillationOpen(false);
    if (except !== "denomination") setIsDenominationOpen(false);
    if (except !== "prepaidCommission") setIsPrepaidCommissionOpen(false);
    if (except !== "postpaidCommission") setIsPostpaidCommissionOpen(false);
    if (except !== "landlineCommission") setIsLandlineCommissionOpen(false);
    if (except !== "varep") setisVarepReports(false);
  };

  const toggleDenomination = () => {
    const next = !isDenominationOpen;
    closeAllDropdowns(next ? "denomination" : "");
    setIsDenominationOpen(next);
  };

  const toggleLandlineCommission = () => {
    const next = !isLandlineCommissionOpen;
    closeAllDropdowns(next ? "landlineCommission" : "");
    setIsLandlineCommissionOpen(next);
  };

  const togglePostpaidCommission = () => {
    const next = !isPostpaidCommissionOpen;
    closeAllDropdowns(next ? "postpaidCommission" : "");
    setIsPostpaidCommissionOpen(next);
  };

  const togglePrepaidCommission = () => {
    const next = !isPrepaidCommissionOpen;
    closeAllDropdowns(next ? "prepaidCommission" : "");
    setIsPrepaidCommissionOpen(next);
  };

  const toggleWalletManagement1 = () => {
    setIsWalletManagementOpen1(!isWalletManagementOpen1);
  };

  const togglePending = () => {
    const next = !isPendingclearanceOpen;
    closeAllDropdowns(next ? "pending" : "");
    setIsPendingclearanceOpen(next);
  };

  const toggleMnpManagement = () => {
    const next = !isMnpManagementOpen;
    closeAllDropdowns(next ? "mnp" : "");
    setIsMnpManagementOpen(next);
  };

  const toggleFrcManagement = () => {
    const next = !isFRCnagementOpen;
    closeAllDropdowns(next ? "frc" : "");
    setIsFRCmanagementOpen(next);
  };

  const toggleSimUpgrade = () => {
    const next = !isSimUpgradeOpen;
    closeAllDropdowns(next ? "simUpgrade" : "");
    setIsSimUpgradeOpen(next);
  };

  const toggleCbp = () => {
    const next = !isCbpOpen;
    closeAllDropdowns(next ? "cbp" : "");
    setIsCbpOpen(next);
  };

  const toggleReconcillation = () => {
    const next = !isReconcillationOpen;
    closeAllDropdowns(next ? "reconciliation" : "");
    setisReconcillationOpen(next);
  };

  const toggleDealerManagement = () => {
    const next = !isDealerManagementOpen;
    closeAllDropdowns(next ? "dealer" : "");
    setIsDealerManagementOpen(next);
  };

  const toggleUserManagement = () => {
    const next = !isUserManagementOpen;
    closeAllDropdowns(next ? "user" : "");
    setIsUserManagementOpen(next);
  };

  const toggleCommission = () => {
    const next = !isCommissionOpen;
    closeAllDropdowns(next ? "commission" : "");
    setIsCommissionOpen(next);
  };

  const toggleCommissionConfiguration = () => {
    setIsCommissionConfigurationOpen(!isCommissionConfigurationOpen);
  };

  const toggleUserScreenPermissions = () => {
    setIsUserScreenPermissionsOpen(!isUserScreenPermissionsOpen);
  };

  const togglePlansAndNumberConfiguration = () => {
    const next = !isPlansAndNumberConfigurationOpen;
    closeAllDropdowns(next ? "plans" : "");
    setIsPlansAndNumberConfigurationOpen(next);
  };

  const toggleVarepReports = () => {
    const next = !isVarepReports;
    closeAllDropdowns(next ? "varep" : "");
    setisVarepReports(next);
  };

  const toggleWalletManagement = () => {
    const next = !isWalletManagementOpen;
    closeAllDropdowns(next ? "wallet" : "");
    setIsWalletManagementOpen(next);
  };

  const toggleReports = () => {
    const next = !isReportsOpen;
    closeAllDropdowns(next ? "reports" : "");
    setIsReportsOpen(next);
  };

  const toggleBulk = () => {
    const next = !isBulkOpen;
    closeAllDropdowns(next ? "bulk" : "");
    setIsBulkOpen(next);
  };

  const toggleEauc = () => {
    const next = !isEauction;
    closeAllDropdowns(next ? "eauction" : "");
    setIsEauction(next);
  };

  const toggleInvoc = () => {
    const next = !isinVoice;
    closeAllDropdowns(next ? "invoice" : "");
    setIsinVoice(next);
  };

  const toggleFos = () => {
    const next = !isFosOpen;
    closeAllDropdowns(next ? "fos" : "");
    setIsFosOpen(next);
  };

  const toggleFmt = () => {
    const next = !isFmtOpen;
    closeAllDropdowns(next ? "fmt" : "");
    setIsFmtOpen(next);
  };

  const toggleDeferred = () => {
    const next = !isDeferredOpen;
    closeAllDropdowns(next ? "deferred" : "");
    setIsDeferredOpen(next);
  };

  const togglePrepaid = () => {
    setIsPrepaidOpen(!isPrepaidOpen);
  };
  const username = localStorage.getItem("username");
  let username1 = "";
  if (username) {
    username1 = username.replace(/"/g, ""); // Correct variable usage
    console.log(username1);
  }

  const Logout = async () => {
    logoutAndRedirect(Userurl, username1);
  };

  const location = useLocation();


  useEffect(() => {
    const p = (location.pathname || "/").toLowerCase();
    const targetMenu = ROUTE_MENU_MAP[p];

    if (targetMenu) {
      closeAllDropdowns(targetMenu);
      if (targetMenu === "dealer") setIsDealerManagementOpen(true);
      if (targetMenu === "wallet") setIsWalletManagementOpen(true);
      if (targetMenu === "user") setIsUserManagementOpen(true);
      if (targetMenu === "plans") setIsPlansAndNumberConfigurationOpen(true);
      if (targetMenu === "commission") {
        setIsCommissionOpen(true);
        if (p === "/prepaidfrc" || p === "/prepaidotf") {
          setIsPrepaidOpen(true);
        }
        if (
          p === "/modifycommission" ||
          p === "/modifyprepaidotf" ||
          p === "/modifypostpaid" ||
          p === "/modifylandline"
        ) {
          setIsWalletManagementOpen1(true);
        }
      }
      if (targetMenu === "reports") setIsReportsOpen(true);
      if (targetMenu === "pending") setIsPendingclearanceOpen(true);
      if (targetMenu === "reconciliation") setisReconcillationOpen(true);
      if (targetMenu === "prepaidCommission") setIsPrepaidCommissionOpen(true);
      if (targetMenu === "postpaidCommission") setIsPostpaidCommissionOpen(true);
      if (targetMenu === "landlineCommission") setIsLandlineCommissionOpen(true);
      if (targetMenu === "bulk") setIsBulkOpen(true);
      if (targetMenu === "mnp") setIsMnpManagementOpen(true);
      if (targetMenu === "frc") setIsFRCmanagementOpen(true);
      if (targetMenu === "simUpgrade") setIsSimUpgradeOpen(true);
      if (targetMenu === "cbp") setIsCbpOpen(true);
      if (targetMenu === "invoice") setIsinVoice(true);
      if (targetMenu === "fos") setIsFosOpen(true);
      if (targetMenu === "fmt") setIsFmtOpen(true);
      if (targetMenu === "deferred") setIsDeferredOpen(true);
      if (targetMenu === "denomination") setIsDenominationOpen(true);
      if (targetMenu === "varep") setisVarepReports(true);
      if (targetMenu === "eauction") setIsEauction(true);
    }

    // Synchronize fixed active-link class on matching anchors
    const timer = setTimeout(() => {
      const links = document.querySelectorAll(".sidebar-container a");
      links.forEach((link) => {
        const href = (link.getAttribute("href") || "").toLowerCase();
        if (
          href &&
          (href === p ||
            (p === "/" && (href === "/" || href === "/ctopupdashboard")))
        ) {
          link.classList.add("active-link");
        } else {
          link.classList.remove("active-link");
        }
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <nav
      className="sidebar-container d-flex flex-column justify-content-between"
      onClick={(e) => {
        if (e.target.closest("a")) {
          closeMobileSidebar?.();
        }
      }}
    >
      <ul className="sidebar_multi_li">
        <ul className={step1 === 1 ? "nav-item active" : "nav-item"}>
          <li
            onClick={() => setStep1(1)}
            style={{ marginTop: "12px", marginBottom: "12px" }}
            className="d-flex align-items-center"
          >
            <svg
              width="17"
              height="22"
              viewBox="0 0 48 48"
              fill="none"
              className="home-icon"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 44V24H30V44M6 18L24 4L42 18V40C42 41.0609 41.5786 42.0783 
         40.8284 42.8284C40.0783 43.5786 39.0609 44 38 44H10C8.93913 44 
         7.92172 43.5786 7.17157 42.8284C6.42143 42.0783 6 41.0609 6 40V18Z"
                stroke="#1E1E1E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <Link
              to="/"
              className="text-decoration-none text-black "
              style={{ marginLeft: "16px" }}
            >
              Home
            </Link>
          </li>
        </ul>
        {showDealer && (
          <ul className={step1 === 2 ? "nav-item active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(2)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-8px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                className="delaer-icon"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M27.3125 16.7595H24.1801C23.7538 16.7595 23.3411 16.8177 22.9482 16.9249C22.1734 15.4016 20.5914 14.355 18.7684 14.355H13.2316C11.4086 14.355 9.82662 15.4016 9.05175 16.9249C8.65894 16.8177 8.24619 16.7595 7.81987 16.7595H4.6875C2.10281 16.7595 0 18.8623 0 21.447V26.4544C0 28.0052 1.26169 29.2669 2.8125 29.2669H29.1875C30.7383 29.2669 32 28.0052 32 26.4544V21.447C32 18.8623 29.8972 16.7595 27.3125 16.7595ZM8.54406 19.0426V27.3919H2.8125C2.29556 27.3919 1.875 26.9714 1.875 26.4544V21.447C1.875 19.8962 3.13669 18.6345 4.6875 18.6345H7.81987C8.07438 18.6345 8.32081 18.6691 8.55544 18.7328C8.54869 18.8354 8.54406 18.9385 8.54406 19.0426ZM21.5809 27.3919H10.4191V19.0425C10.4191 17.4917 11.6807 16.23 13.2316 16.23H18.7684C20.3193 16.23 21.5809 17.4917 21.5809 19.0425V27.3919ZM30.125 26.4544C30.125 26.9714 29.7044 27.3919 29.1875 27.3919H23.4559V19.0425C23.4559 18.9384 23.4513 18.8352 23.4446 18.7327C23.6792 18.6691 23.9256 18.6345 24.1801 18.6345H27.3125C28.8633 18.6345 30.125 19.8962 30.125 21.447V26.4544Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M6.25375 7.90674C3.95694 7.90674 2.08838 9.7753 2.08838 12.0721C2.08832 14.3689 3.95694 16.2375 6.25375 16.2375C8.5505 16.2375 10.4191 14.3689 10.4191 12.0721C10.4191 9.7753 8.55057 7.90674 6.25375 7.90674ZM6.25369 14.3625C4.99075 14.3625 3.96332 13.3351 3.96332 12.0721C3.96332 10.8092 4.99075 9.78174 6.25369 9.78174C7.51663 9.78174 8.54407 10.8092 8.54407 12.0721C8.54407 13.3351 7.51663 14.3625 6.25369 14.3625Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M15.9999 2.73291C12.9314 2.73291 10.4351 5.22928 10.4351 8.29778C10.4351 11.3663 12.9314 13.8627 15.9999 13.8627C19.0684 13.8627 21.5648 11.3663 21.5648 8.29778C21.5648 5.22935 19.0684 2.73291 15.9999 2.73291ZM15.9999 11.9877C13.9653 11.9877 12.3101 10.3324 12.3101 8.29778C12.3101 6.26322 13.9653 4.60791 15.9999 4.60791C18.0346 4.60791 19.6898 6.26316 19.6898 8.29778C19.6898 10.3324 18.0346 11.9877 15.9999 11.9877Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M25.7464 7.90674C23.4497 7.90674 21.5811 9.7753 21.5811 12.0721C21.5811 14.3689 23.4497 16.2375 25.7464 16.2375C28.0432 16.2375 29.9118 14.3689 29.9118 12.0721C29.9118 9.7753 28.0432 7.90674 25.7464 7.90674ZM25.7464 14.3625C24.4836 14.3625 23.4561 13.3351 23.4561 12.0721C23.4561 10.8092 24.4836 9.78174 25.7464 9.78174C27.0094 9.78174 28.0368 10.8092 28.0368 12.0721C28.0368 13.3351 27.0094 14.3625 25.7464 14.3625Z"
                  fill="#1E1E1E"
                />
              </svg>

              <span
                className={`text-decoration-none  text-black   ${isDealerManagementOpen ? "open" : ""}`}
                onClick={toggleDealerManagement}
                style={{ marginLeft: "15px", marginTop: "0px" }}
              >
                Dealer Management{" "}
                {isDealerManagementOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isDealerManagementOpen && (
                <ul
                  className={`submenu3 ${isDealerManagementOpen ? "open" : ""}`}
                >
                  {/* <li>
                    <Link to="/CreateFranchise" className="text-decoration-none  text-black" style={{ marginLeft: '20px' }}>
                      Create Dealer
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      to="/DrealerCreation"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Dealer Creation
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/ModifyDealer"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Modify Dealer
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Dealertree"
                      className="text-decoration-none   text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Dealer Tree
                    </Link>
                  </li>

                  <Link
                    to="/DealerHierarchyChange"
                    className=" text-decoration-none text-black text-ellipsis"
                    style={{ marginLeft: "20px" }}
                  >
                    Dealer Hierarchy Change
                  </Link>
                </ul>
              )}
            </li>
          </ul>
        )}
        {showDealerStatus && (
          <ul className={step1 === 17 ? "nav-item   active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(17)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 26 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.6666 1.6665H4.99992C4.29267 1.6665 3.6144
 1.94746 3.1143 2.44755C2.6142 2.94765 2.33325 3.62593
  2.33325 4.33317V25.6665C2.33325 26.3737 2.6142 27.052 3.1143 27.5521C3.6144 
  28.0522 4.29267 28.3332 4.99992 28.3332H20.9999C21.7072 28.3332 22.3854 28.0522
   22.8855 27.5521C23.3856 27.052 23.6666 26.3737 23.6666 25.6665V9.6665M15.6666
    1.6665L23.6666 9.6665M15.6666 1.6665L15.6666 9.6665H23.6666M18.3333
     16.3332H7.66658M18.3333 21.6665H7.66658M10.3333 10.9998H7.66658"
                  stroke="#1E1E1E"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <Link
                to="/dealerstatus"
                className="text-decoration-none  text-black "
                style={{ marginLeft: "15px" }}
              >
                Dealer Status
              </Link>
            </li>
          </ul>
        )}
        <ul className={step1 === 87 ? "nav-item   active" : "nav-item"}>
          <li
            onClick={(e) => setStep1(87)}
            style={{
              marginTop: "15px",
              marginBottom: "12px",
              marginLeft: "-4px",
            }}
          >
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              style={{ fontSize: "16px" }}
            />
            <Link
              to="/Searchdealer"
              className="text-decoration-none  text-black "
              style={{ marginLeft: "15px" }}
            >
              Search Dealer
            </Link>
          </li>
        </ul>
        {showWallet && (
          <ul className={step1 === 3 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(3)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28.8467 3.98481C28.6742 1.75883 26.8092 0 24.5398 0H4.32137C1.93856 0 0 1.93856 0 4.32137V24.3154C0
 26.6982 1.93856 28.6368 4.32137 28.6368H27.6787C30.0615 28.6368 32.0001 26.6982 32.0001
  24.3154V8.14443C32 6.16644 30.6637 4.49581 28.8467 3.98481ZM4.32137
   2.01874H24.5399C25.6384 2.01874 26.5591 2.79224 26.7875 3.82312H4.32137C3.47533 
   3.82312 2.68594 4.06846 2.01874 4.49038V4.32137C2.01874 3.05171 3.05171 2.01874
    4.32137 2.01874ZM27.6786 26.618H4.32137C3.05171 26.618 2.01874 25.5851 2.01874 
    24.3154V8.14443C2.01874 6.87477 3.05171 5.84181 4.32137 5.84181H27.6787C28.9484
     5.84181 29.9813 6.87477 29.9813 8.14443V11.667H23.5449C20.9944 11.667 18.9194 
     13.7421 18.9194 16.2927C18.9194 18.8432 20.9944 20.9183 23.5449 20.9183H29.9813V24.3154C29.9813
      25.5851 28.9483 26.618 27.6786 26.618ZM29.9813 18.8995H23.5449C22.1075 
      18.8995 20.9381 17.7301 20.9381 16.2927C20.9381 14.8552 22.1075 13.6858
       23.5449 13.6858H29.9813V18.8995Z"
                  fill="#1E1E1E"
                />
              </svg>
              <span
                className={`text-decoration-none text-black   ${isWalletManagementOpen ? "open" : ""}`}
                onClick={toggleWalletManagement}
                style={{ marginLeft: "15px" }}
              >
                Wallet Management{" "}
                {isWalletManagementOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isWalletManagementOpen && (
                <ul
                  className={`submenu3 ${isWalletManagementOpen ? "open" : ""}`}
                >
                  <li
                    className={step1 === 31 ? "nav-item  activate" : "nav-item"}
                    onClick={(e) => setStep1(31)}
                  >
                    <Link
                      to="/walletadjustment"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Wallet Adjustment
                    </Link>
                  </li>
                  <li
                    className={
                      step1 === 32 ? "nav-item   activate" : "nav-item"
                    }
                    onClick={(e) => setStep1(32)}
                  >
                    <Link
                      to="/purgedealer"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Purge Dealer
                    </Link>
                  </li>

                  <li
                    className={step1 === 33 ? "nav-item  active" : "nav-item"}
                    onClick={(e) => setStep1(15)}
                  >
                    <Link
                      to="/BulkPurge"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      BulkPurge
                    </Link>
                  </li>

                  <li
                    className={
                      step1 === 32 ? "nav-item   activate" : "nav-item"
                    }
                    onClick={(e) => setStep1(32)}
                  >
                    <Link
                      to="/Bulkpurgereport"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Bulk Purge Report
                    </Link>
                  </li>
                  <li
                    className={
                      step1 === 35 ? "nav-item   activate" : "nav-item"
                    }
                    onClick={(e) => setStep1(35)}
                  >
                    <Link
                      to="/stockcancellation"
                      className="text-decoration-none text-black text-ellipsis"
                      style={{ marginLeft: "17px" }}
                    >
                      Stock Movement Cancel
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}
        {showUser && (
          <ul className={step1 === 4 ? "nav-item  active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(4)}
              style={{
                marginTop: "10px",
                marginBottom: "10px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginBottom: "5px" }}
              >
                <path
                  d="M1.60498 16.2298V27.3948C1.6063 27.6512 1.70908 27.8966 1.89085 28.0774C2.07262 28.2583 2.31858 28.3598 2.57498 28.3598H7.99998C8.22645 28.3598 8.44571 28.2802 8.61938 28.1348C8.79306 27.9895 8.91008 27.7877 8.94998 27.5648H10.095L12.41 29.4448C13.5339 30.3615 14.917 30.9028 16.3646 30.9925C17.8122 31.0822 19.2515 30.7158 20.48 29.9448L29.48 24.3048C29.888 24.0507 30.1909 23.6582 30.3332 23.1991C30.4755 22.7401 30.4478 22.2451 30.255 21.8048C29.9497 21.0904 29.3866 20.5173 28.6778 20.1995C27.9689 19.8817 27.1664 19.8425 26.43 20.0898L21.14 21.8148C21.2202 21.4623 21.2202 21.0962 21.1397 20.7437C21.0593 20.3912 20.9006 20.0614 20.6754 19.7785C20.4502 19.4957 20.1643 19.2672 19.8388 19.1099C19.5133 18.9526 19.1565 18.8705 18.795 18.8698H16.58C16.3132 18.8713 16.0488 18.8195 15.8024 18.7173C15.5559 18.6151 15.3324 18.4646 15.145 18.2748L14.5 17.6448C14.2191 17.3622 13.8848 17.1384 13.5165 16.9865C13.1482 16.8345 12.7534 16.7575 12.355 16.7598H8.95498V16.2298C8.95501 15.9751 8.85488 15.7306 8.6762 15.5491C8.49752 15.3676 8.25463 15.2637 7.99998 15.2598H2.57498C2.31772 15.2598 2.071 15.362 1.88909 15.5439C1.70718 15.7258 1.60498 15.9725 1.60498 16.2298ZM8.95498 17.7598H12.37C12.6376 17.7575 12.903 17.8091 13.1503 17.9113C13.3977 18.0135 13.622 18.1643 13.81 18.3548L14.435 18.9998C14.7154 19.2832 15.0496 19.5079 15.4179 19.6607C15.7862 19.8136 16.1812 19.8914 16.58 19.8898H18.795C19.1676 19.8898 19.525 20.0378 19.7885 20.3013C20.052 20.5648 20.2 20.9221 20.2 21.2948C20.1986 21.4822 20.1594 21.6674 20.0846 21.8392C20.0099 22.0111 19.9012 22.166 19.765 22.2948C19.7361 22.3154 19.7093 22.3388 19.685 22.3648C19.4351 22.5726 19.12 22.6858 18.795 22.6848H14.795C14.6624 22.6848 14.5352 22.7374 14.4414 22.8312C14.3477 22.925 14.295 23.0522 14.295 23.1848C14.295 23.3174 14.3477 23.4446 14.4414 23.5383C14.5352 23.6321 14.6624 23.6848 14.795 23.6848H18.795C19.3416 23.6794 19.8703 23.489 20.295 23.1448L26.695 21.0298C27.1948 20.8618 27.7395 20.8884 28.2205 21.1044C28.7015 21.3203 29.0834 21.7097 29.29 22.1948C29.3875 22.4158 29.4018 22.6646 29.3301 22.8953C29.2584 23.126 29.1056 23.323 28.9 23.4498L19.9 29.0948C18.8496 29.7554 17.6185 30.0702 16.38 29.9948C15.1414 29.9195 13.9576 29.4578 12.995 28.6748L10.545 26.6748C10.4557 26.6031 10.3445 26.5643 10.23 26.5648H8.95498V17.7598ZM4.21998 24.4198C4.22392 24.211 4.28942 24.0081 4.40826 23.8364C4.52711 23.6647 4.694 23.532 4.888 23.4548C5.08201 23.3777 5.29448 23.3595 5.49876 23.4026C5.70305 23.4458 5.89005 23.5483 6.0363 23.6973C6.18255 23.8463 6.28153 24.0352 6.32084 24.2402C6.36014 24.4453 6.33802 24.6574 6.25723 24.8499C6.17645 25.0424 6.04061 25.2068 5.86675 25.3224C5.6929 25.438 5.48877 25.4997 5.27998 25.4998C5.13908 25.4998 4.99959 25.4717 4.86966 25.4172C4.73974 25.3627 4.62198 25.2828 4.52329 25.1823C4.42459 25.0817 4.34693 24.9625 4.29485 24.8316C4.24278 24.7006 4.21732 24.5606 4.21998 24.4198Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M14.395 15.3249V15.4149C14.3953 15.5156 14.426 15.6139 14.4831 15.6968C14.5402 15.7798 14.6211 15.8436 14.715 15.8799C16.7749 16.6861 18.968 17.0982 21.18 17.0949C23.3938 17.0987 25.5885 16.6866 27.65 15.8799C27.744 15.8436 27.8248 15.7798 27.8819 15.6968C27.939 15.6139 27.9697 15.5156 27.97 15.4149V15.3249C27.9671 13.913 27.5246 12.5371 26.7038 11.3884C25.883 10.2396 24.7247 9.37508 23.39 8.91486C24.1885 8.43264 24.807 7.70223 25.1512 6.83528C25.4954 5.96834 25.5462 5.01254 25.2959 4.11398C25.0456 3.21542 24.508 2.42353 23.7652 1.85935C23.0224 1.29518 22.1153 0.989746 21.1825 0.989746C20.2498 0.989746 19.3426 1.29518 18.5998 1.85935C17.857 2.42353 17.3194 3.21542 17.0691 4.11398C16.8188 5.01254 16.8696 5.96834 17.2138 6.83528C17.558 7.70223 18.1766 8.43264 18.975 8.91486C17.6403 9.37508 16.4821 10.2396 15.6613 11.3884C14.8405 12.5371 14.3979 13.913 14.395 15.3249ZM17.895 5.26986C17.894 4.62269 18.0851 3.98978 18.444 3.45126C18.803 2.91275 19.3136 2.49285 19.9113 2.24473C20.5091 1.99661 21.167 1.93144 21.8017 2.05745C22.4365 2.18346 23.0196 2.495 23.4773 2.95262C23.9349 3.41024 24.2464 3.99336 24.3724 4.62814C24.4984 5.26293 24.4333 5.92083 24.1851 6.51854C23.937 7.11626 23.5171 7.62692 22.9786 7.98585C22.4401 8.34478 21.8072 8.53585 21.16 8.53486C20.298 8.52827 19.4734 8.18153 18.8657 7.57008C18.258 6.95863 17.9163 6.13194 17.915 5.26986H17.895ZM21.16 9.53486C22.6551 9.53207 24.0936 10.1067 25.1752 11.139C26.2568 12.1712 26.898 13.5812 26.965 15.0749C23.2295 16.4324 19.1355 16.4324 15.4 15.0749C15.4668 13.5856 16.1046 12.1792 17.1808 11.1476C18.2571 10.116 19.6892 9.5385 21.18 9.53486H21.16Z"
                  fill="#1E1E1E"
                />
              </svg>

              <span
                className={`text-decoration-none text-black      ${isUserManagementOpen ? "open" : ""}`}
                onClick={toggleUserManagement}
                style={{ marginLeft: "15px" }}
              >
                User Management{" "}
                {isUserManagementOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isUserManagementOpen && (
                <ul
                  className={`submenu3 ${isUserManagementOpen ? "open" : ""}`}
                >
                  <li>
                    <Link
                      to="/UserCreation"
                      className="text-decoration-none   text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      User Creation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ModifyUser"
                      className="text-decoration-none   text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Modify User
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Changepassword"
                      className="text-decoration-none   text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Change Password
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/ModifyPermissions"
                      className="text-decoration-none mt-1  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Modify Permissions
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/ModifyUserStatus"
                      className="text-decoration-none mt-1  text-black"
                      style={{ marginLeft: "17px" }}
                    >
                      Modify User Status
                    </Link>
                  </li>
                  {showScreenPermissions && (
                    <li>
                      <span
                        className={`text-decoration-none text-black ${isUserScreenPermissionsOpen ? "open" : ""}`}
                        onClick={toggleUserScreenPermissions}
                        style={{ marginLeft: "17px", cursor: "pointer" }}
                      >
                        Screen Permissions{" "}
                        {isUserScreenPermissionsOpen ? (
                          <FontAwesomeIcon
                            icon={faCaretUp}
                            className="dropdownicon me-2"
                          />
                        ) : (
                          <FontAwesomeIcon
                            icon={faCaretDown}
                            className="dropdownicon me-2"
                          />
                        )}
                      </span>
                      {isUserScreenPermissionsOpen && (
                        <ul
                          className={`submenu3 ${isUserScreenPermissionsOpen ? "open" : ""}`}
                        >
                          <li>
                            <Link
                              to="/ModifyPermissions"
                              className="text-decoration-none text-black"
                              style={{ marginLeft: "24px" }}
                            >
                              Modify Permissions
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>
                  )}
                </ul>
              )}
            </li>
          </ul>
        )}
        <ul className={step1 === 107 ? "nav-item   active" : "nav-item"}>
          <li
            onClick={(e) => setStep1(107)}
            style={{
              marginTop: "15px",
              marginBottom: "12px",
              marginLeft: "-4px",
            }}
          >
            <FontAwesomeIcon icon={faUserGear} style={{ fontSize: "16px" }} />
            <Link
              to="/Searchuser"
              className="text-decoration-none  text-black "
              style={{ marginLeft: "15px" }}
            >
              Search User
            </Link>
          </li>
        </ul>
        {showWalletStock && (
          <ul className={step1 === 10 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(10)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M27 6.5V1.5H5C2.24 1.5 0 3.7385 0 6.5V25.5C0 28.2615 2.24 30.5 5 30.5H27C29.76 30.5 32 28.2615 32 25.5V6.5H27ZM30 14.5V8.5H7.5V6.5H25V3.5H5C3.345 3.5 2 4.843 2 6.5V25.5C2 27.157 3.345 28.5 5 28.5H27C28.655 28.5 30 27.157 30 25.5V20.5H24V14.5H30ZM18 12H10V14H12.5C13.525 14 14.405 14.617 14.79 15.5H10V17.5H14.79C14.405 18.383 13.525 19 12.5 19H10V20.9805L15.375 25.281L16.625 23.719L13.165 20.951C15.005 20.679 16.48 19.2925 16.89 17.5H18V15.5H16.89C16.765 14.956 16.545 14.4495 16.24 14H18V12ZM30 16.5V18.5H26V16.5H30Z"
                  fill="#1E1E1E"
                />
              </svg>

              {/* <img className=' w-10' src={myImage12} alt='dashboard' /> */}
              <Link
                to="/dealerwalletstock"
                className="text-decoration-none  text-black "
                style={{ marginLeft: "15px" }}
              >
                Dealer Current Stock
              </Link>
            </li>
          </ul>
        )}
        {UserReports && (
          <ul className={step1 === 39 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(39)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              {/* <img className=' w-10' src={myImage4} alt='dashboard' /> */}
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask id="path-1-inside-1_3379_1911" fill="white">
                  <path d="M1.45455 29.8182V3.63636C1.45455 3.44348 1.53117 3.25849 1.66756 3.1221C1.80395 2.98571 1.98893 2.90909 2.18182 2.90909H6.54545V4.36364H3.63636C3.44348 4.36364 3.25849 4.44026 3.1221 4.57665C2.98571 4.71304 2.90909 4.89802 2.90909 5.09091V28.3636C2.90909 28.5565 2.98571 28.7415 3.1221 28.8779C3.25849 29.0143 3.44348 29.0909 3.63636 29.0909H16.7273V27.6364H4.36364V5.81818H6.67636C6.82641 6.24258 7.10405 6.61018 7.47123 6.87059C7.8384 7.131 8.27713 7.27146 8.72727 7.27273H14.5455C14.9956 7.27146 15.4343 7.131 15.8015 6.87059C16.1687 6.61018 16.4463 6.24258 16.5964 5.81818H18.9091V17.4545H20.3636V5.09091C20.3636 4.89802 20.287 4.71304 20.1506 4.57665C20.0142 4.44026 19.8292 4.36364 19.6364 4.36364H16.7273V2.90909H21.0909C21.2838 2.90909 21.4688 2.98571 21.6052 3.1221C21.7416 3.25849 21.8182 3.44348 21.8182 3.63636V16.7273H23.2727V3.63636C23.2727 3.05771 23.0429 2.50276 22.6337 2.09359C22.2245 1.68441 21.6696 1.45455 21.0909 1.45455H16.5964C16.4463 1.03015 16.1687 0.662544 15.8015 0.402137C15.4343 0.14173 14.9956 0.0012651 14.5455 0H8.72727C8.27713 0.0012651 7.8384 0.14173 7.47123 0.402137C7.10405 0.662544 6.82641 1.03015 6.67636 1.45455H2.18182C1.60316 1.45455 1.04821 1.68441 0.63904 2.09359C0.22987 2.50276 0 3.05771 0 3.63636V29.8182C0 30.3968 0.22987 30.9518 0.63904 31.361C1.04821 31.7701 1.60316 32 2.18182 32H18.1818V30.5455H2.18182C1.98893 30.5455 1.80395 30.4688 1.66756 30.3324C1.53117 30.1961 1.45455 30.0111 1.45455 29.8182ZM8 2.18182C8 1.98893 8.07662 1.80395 8.21301 1.66756C8.3494 1.53117 8.53439 1.45455 8.72727 1.45455H14.5455C14.7383 1.45455 14.9233 1.53117 15.0597 1.66756C15.1961 1.80395 15.2727 1.98893 15.2727 2.18182V5.09091C15.2727 5.28379 15.1961 5.46878 15.0597 5.60517C14.9233 5.74156 14.7383 5.81818 14.5455 5.81818H8.72727C8.53439 5.81818 8.3494 5.74156 8.21301 5.60517C8.07662 5.46878 8 5.28379 8 5.09091V2.18182ZM13.0909 4.36364H10.1818V2.90909H13.0909V4.36364ZM17.4545 10.9091H12.3636V9.45455H17.4545V10.9091ZM17.4545 16.7273H12.3636V15.2727H17.4545V16.7273ZM17.4545 13.8182H12.3636V12.3636H17.4545V13.8182ZM17.4545 19.6364H12.3636V18.1818H17.4545V19.6364ZM16 22.5455H12.3636V21.0909H16V22.5455ZM12.3636 24H16V25.4545H12.3636V24ZM10.7636 10.6182L8.58182 13.5273C8.51941 13.611 8.43968 13.6804 8.34807 13.7306C8.25646 13.7808 8.1551 13.8107 8.05091 13.8182H8C7.90429 13.8187 7.8094 13.8004 7.7208 13.7642C7.63219 13.728 7.55159 13.6747 7.48364 13.6073L6.02909 12.1527L7.06182 11.12L7.92 11.9855L9.6 9.74545L10.7636 10.6182ZM10.7636 16.4364L8.58182 19.3455C8.51941 19.4292 8.43968 19.4986 8.34807 19.5488C8.25646 19.599 8.1551 19.6288 8.05091 19.6364H8C7.90429 19.6369 7.8094 19.6186 7.7208 19.5824C7.63219 19.5462 7.55159 19.4929 7.48364 19.4255L6.02909 17.9709L7.06182 16.9382L7.92 17.8036L9.6 15.5636L10.7636 16.4364ZM7.92 23.6218L9.6 21.3818L10.7636 22.2545L8.58182 25.1636C8.51941 25.2474 8.43968 25.3168 8.34807 25.367C8.25646 25.4172 8.1551 25.447 8.05091 25.4545H8C7.90429 25.4551 7.8094 25.4368 7.7208 25.4006C7.63219 25.3644 7.55159 25.311 7.48364 25.2436L6.02909 23.7891L7.06182 22.7564L7.92 23.6218ZM24.7273 17.4545C23.2889 17.4545 21.8828 17.8811 20.6868 18.6802C19.4908 19.4794 18.5586 20.6152 18.0081 21.9441C17.4577 23.273 17.3137 24.7353 17.5943 26.1461C17.8749 27.5569 18.5676 28.8528 19.5847 29.8699C20.6018 30.887 21.8977 31.5796 23.3084 31.8603C24.7192 32.1409 26.1815 31.9969 27.5104 31.4464C28.8393 30.8959 29.9752 29.9638 30.7743 28.7678C31.5735 27.5718 32 26.1657 32 24.7273C32 23.7722 31.8119 22.8265 31.4464 21.9441C31.0809 21.0618 30.5452 20.26 29.8699 19.5847C29.1945 18.9093 28.3928 18.3736 27.5104 18.0081C26.6281 17.6427 25.6823 17.4545 24.7273 17.4545ZM22.1527 29.9345C22.3989 29.4636 22.7693 29.0691 23.2238 28.7938C23.6783 28.5185 24.1995 28.373 24.7309 28.373C25.2623 28.373 25.7835 28.5185 26.238 28.7938C26.6925 29.0691 27.063 29.4636 27.3091 29.9345C26.509 30.3363 25.6262 30.5455 24.7309 30.5455C23.8357 30.5455 22.9528 30.3363 22.1527 29.9345ZM28.5164 29.1273C28.1348 28.4592 27.5833 27.9038 26.9178 27.5176C26.2524 27.1314 25.4967 26.9279 24.7273 26.9279C23.9579 26.9279 23.2021 27.1314 22.5367 27.5176C21.8713 27.9038 21.3198 28.4592 20.9382 29.1273C20.0363 28.3533 19.393 27.3216 19.095 26.1711C18.797 25.0206 18.8584 23.8064 19.2711 22.6918C19.6838 21.5773 20.4279 20.6158 21.4033 19.9369C22.3788 19.2579 23.5388 18.8939 24.7273 18.8939C25.9158 18.8939 27.0758 19.2579 28.0512 19.9369C29.0267 20.6158 29.7708 21.5773 30.1835 22.6918C30.5961 23.8064 30.6576 25.0206 30.3595 26.1711C30.0615 27.3216 29.4183 28.3533 28.5164 29.1273ZM24.7273 20.3636C24.1519 20.3636 23.5895 20.5343 23.1111 20.8539C22.6327 21.1736 22.2598 21.6279 22.0396 22.1595C21.8194 22.691 21.7618 23.276 21.8741 23.8403C21.9863 24.4046 22.2634 24.9229 22.6702 25.3298C23.0771 25.7366 23.5954 26.0137 24.1597 26.1259C24.724 26.2382 25.309 26.1806 25.8405 25.9604C26.3721 25.7402 26.8264 25.3673 27.1461 24.8889C27.4657 24.4105 27.6364 23.8481 27.6364 23.2727C27.6364 22.5012 27.3299 21.7612 26.7843 21.2157C26.2388 20.6701 25.4988 20.3636 24.7273 20.3636ZM24.7273 24.7273C24.4396 24.7273 24.1584 24.642 23.9192 24.4821C23.68 24.3223 23.4935 24.0951 23.3834 23.8294C23.2734 23.5636 23.2446 23.2711 23.3007 22.989C23.3568 22.7068 23.4953 22.4476 23.6988 22.2442C23.9022 22.0408 24.1614 21.9023 24.4435 21.8461C24.7257 21.79 25.0181 21.8188 25.2839 21.9289C25.5497 22.039 25.7769 22.2254 25.9367 22.4646C26.0965 22.7038 26.1818 22.985 26.1818 23.2727C26.1818 23.6585 26.0286 24.0285 25.7558 24.3012C25.483 24.574 25.113 24.7273 24.7273 24.7273Z" />
                </mask>
                <path
                  d="M1.45455 29.8182V3.63636C1.45455 3.44348 1.53117 3.25849 1.66756 3.1221C1.80395 2.98571 1.98893 2.90909 2.18182 2.90909H6.54545V4.36364H3.63636C3.44348 4.36364 3.25849 4.44026 3.1221 4.57665C2.98571 4.71304 2.90909 4.89802 2.90909 5.09091V28.3636C2.90909 28.5565 2.98571 28.7415 3.1221 28.8779C3.25849 29.0143 3.44348 29.0909 3.63636 29.0909H16.7273V27.6364H4.36364V5.81818H6.67636C6.82641 6.24258 7.10405 6.61018 7.47123 6.87059C7.8384 7.131 8.27713 7.27146 8.72727 7.27273H14.5455C14.9956 7.27146 15.4343 7.131 15.8015 6.87059C16.1687 6.61018 16.4463 6.24258 16.5964 5.81818H18.9091V17.4545H20.3636V5.09091C20.3636 4.89802 20.287 4.71304 20.1506 4.57665C20.0142 4.44026 19.8292 4.36364 19.6364 4.36364H16.7273V2.90909H21.0909C21.2838 2.90909 21.4688 2.98571 21.6052 3.1221C21.7416 3.25849 21.8182 3.44348 21.8182 3.63636V16.7273H23.2727V3.63636C23.2727 3.05771 23.0429 2.50276 22.6337 2.09359C22.2245 1.68441 21.6696 1.45455 21.0909 1.45455H16.5964C16.4463 1.03015 16.1687 0.662544 15.8015 0.402137C15.4343 0.14173 14.9956 0.0012651 14.5455 0H8.72727C8.27713 0.0012651 7.8384 0.14173 7.47123 0.402137C7.10405 0.662544 6.82641 1.03015 6.67636 1.45455H2.18182C1.60316 1.45455 1.04821 1.68441 0.63904 2.09359C0.22987 2.50276 0 3.05771 0 3.63636V29.8182C0 30.3968 0.22987 30.9518 0.63904 31.361C1.04821 31.7701 1.60316 32 2.18182 32H18.1818V30.5455H2.18182C1.98893 30.5455 1.80395 30.4688 1.66756 30.3324C1.53117 30.1961 1.45455 30.0111 1.45455 29.8182ZM8 2.18182C8 1.98893 8.07662 1.80395 8.21301 1.66756C8.3494 1.53117 8.53439 1.45455 8.72727 1.45455H14.5455C14.7383 1.45455 14.9233 1.53117 15.0597 1.66756C15.1961 1.80395 15.2727 1.98893 15.2727 2.18182V5.09091C15.2727 5.28379 15.1961 5.46878 15.0597 5.60517C14.9233 5.74156 14.7383 5.81818 14.5455 5.81818H8.72727C8.53439 5.81818 8.3494 5.74156 8.21301 5.60517C8.07662 5.46878 8 5.28379 8 5.09091V2.18182ZM13.0909 4.36364H10.1818V2.90909H13.0909V4.36364ZM17.4545 10.9091H12.3636V9.45455H17.4545V10.9091ZM17.4545 16.7273H12.3636V15.2727H17.4545V16.7273ZM17.4545 13.8182H12.3636V12.3636H17.4545V13.8182ZM17.4545 19.6364H12.3636V18.1818H17.4545V19.6364ZM16 22.5455H12.3636V21.0909H16V22.5455ZM12.3636 24H16V25.4545H12.3636V24ZM10.7636 10.6182L8.58182 13.5273C8.51941 13.611 8.43968 13.6804 8.34807 13.7306C8.25646 13.7808 8.1551 13.8107 8.05091 13.8182H8C7.90429 13.8187 7.8094 13.8004 7.7208 13.7642C7.63219 13.728 7.55159 13.6747 7.48364 13.6073L6.02909 12.1527L7.06182 11.12L7.92 11.9855L9.6 9.74545L10.7636 10.6182ZM10.7636 16.4364L8.58182 19.3455C8.51941 19.4292 8.43968 19.4986 8.34807 19.5488C8.25646 19.599 8.1551 19.6288 8.05091 19.6364H8C7.90429 19.6369 7.8094 19.6186 7.7208 19.5824C7.63219 19.5462 7.55159 19.4929 7.48364 19.4255L6.02909 17.9709L7.06182 16.9382L7.92 17.8036L9.6 15.5636L10.7636 16.4364ZM7.92 23.6218L9.6 21.3818L10.7636 22.2545L8.58182 25.1636C8.51941 25.2474 8.43968 25.3168 8.34807 25.367C8.25646 25.4172 8.1551 25.447 8.05091 25.4545H8C7.90429 25.4551 7.8094 25.4368 7.7208 25.4006C7.63219 25.3644 7.55159 25.311 7.48364 25.2436L6.02909 23.7891L7.06182 22.7564L7.92 23.6218ZM24.7273 17.4545C23.2889 17.4545 21.8828 17.8811 20.6868 18.6802C19.4908 19.4794 18.5586 20.6152 18.0081 21.9441C17.4577 23.273 17.3137 24.7353 17.5943 26.1461C17.8749 27.5569 18.5676 28.8528 19.5847 29.8699C20.6018 30.887 21.8977 31.5796 23.3084 31.8603C24.7192 32.1409 26.1815 31.9969 27.5104 31.4464C28.8393 30.8959 29.9752 29.9638 30.7743 28.7678C31.5735 27.5718 32 26.1657 32 24.7273C32 23.7722 31.8119 22.8265 31.4464 21.9441C31.0809 21.0618 30.5452 20.26 29.8699 19.5847C29.1945 18.9093 28.3928 18.3736 27.5104 18.0081C26.6281 17.6427 25.6823 17.4545 24.7273 17.4545ZM22.1527 29.9345C22.3989 29.4636 22.7693 29.0691 23.2238 28.7938C23.6783 28.5185 24.1995 28.373 24.7309 28.373C25.2623 28.373 25.7835 28.5185 26.238 28.7938C26.6925 29.0691 27.063 29.4636 27.3091 29.9345C26.509 30.3363 25.6262 30.5455 24.7309 30.5455C23.8357 30.5455 22.9528 30.3363 22.1527 29.9345ZM28.5164 29.1273C28.1348 28.4592 27.5833 27.9038 26.9178 27.5176C26.2524 27.1314 25.4967 26.9279 24.7273 26.9279C23.9579 26.9279 23.2021 27.1314 22.5367 27.5176C21.8713 27.9038 21.3198 28.4592 20.9382 29.1273C20.0363 28.3533 19.393 27.3216 19.095 26.1711C18.797 25.0206 18.8584 23.8064 19.2711 22.6918C19.6838 21.5773 20.4279 20.6158 21.4033 19.9369C22.3788 19.2579 23.5388 18.8939 24.7273 18.8939C25.9158 18.8939 27.0758 19.2579 28.0512 19.9369C29.0267 20.6158 29.7708 21.5773 30.1835 22.6918C30.5961 23.8064 30.6576 25.0206 30.3595 26.1711C30.0615 27.3216 29.4183 28.3533 28.5164 29.1273ZM24.7273 20.3636C24.1519 20.3636 23.5895 20.5343 23.1111 20.8539C22.6327 21.1736 22.2598 21.6279 22.0396 22.1595C21.8194 22.691 21.7618 23.276 21.8741 23.8403C21.9863 24.4046 22.2634 24.9229 22.6702 25.3298C23.0771 25.7366 23.5954 26.0137 24.1597 26.1259C24.724 26.2382 25.309 26.1806 25.8405 25.9604C26.3721 25.7402 26.8264 25.3673 27.1461 24.8889C27.4657 24.4105 27.6364 23.8481 27.6364 23.2727C27.6364 22.5012 27.3299 21.7612 26.7843 21.2157C26.2388 20.6701 25.4988 20.3636 24.7273 20.3636ZM24.7273 24.7273C24.4396 24.7273 24.1584 24.642 23.9192 24.4821C23.68 24.3223 23.4935 24.0951 23.3834 23.8294C23.2734 23.5636 23.2446 23.2711 23.3007 22.989C23.3568 22.7068 23.4953 22.4476 23.6988 22.2442C23.9022 22.0408 24.1614 21.9023 24.4435 21.8461C24.7257 21.79 25.0181 21.8188 25.2839 21.9289C25.5497 22.039 25.7769 22.2254 25.9367 22.4646C26.0965 22.7038 26.1818 22.985 26.1818 23.2727C26.1818 23.6585 26.0286 24.0285 25.7558 24.3012C25.483 24.574 25.113 24.7273 24.7273 24.7273Z"
                  fill="black"
                  stroke="#1E1E1E"
                  stroke-width="2"
                  mask="url(#path-1-inside-1_3379_1911)"
                />
              </svg>

              <Link
                to="/UserReports"
                className="text-decoration-none   text-black"
                style={{ marginLeft: "15px" }}
              >
                User Activity Reports
              </Link>
            </li>
          </ul>
        )}
        {Topup_reversal && (
          <ul className={step1 === 36 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(36)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.4813 0H3.62891V32H28.3712V6.23624L22.4813 0ZM22.7629 1.73948L26.7283 5.93814H22.7629V1.73948ZM27.3815 31.0103H4.6186V0.989691H21.7732V6.92784H27.3815V31.0103Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M16.0001 8.90723C11.7253 8.90723 8.24756 12.385 8.24756 16.6598C8.24756 20.9346 11.7253 24.4124 16.0001 24.4124C20.2749 24.4124 23.7527 20.9346 23.7527 16.6598C23.7527 12.385 20.2749 8.90723 16.0001 8.90723ZM16.0001 23.4227C12.271 23.4227 9.23725 20.3889 9.23725 16.6598C9.23725 12.9307 12.271 9.89692 16.0001 9.89692C19.7292 9.89692 22.763 12.9307 22.763 16.6598C22.763 20.3889 19.7292 23.4227 16.0001 23.4227Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M16.332 12.8798L17.6416 11.7573L16.9975 11.0059L14.3125 13.3073L16.6139 15.9923L17.3654 15.3482L16.0881 13.858C17.9574 13.9051 19.4639 15.4393 19.4639 17.3198C19.4639 19.2298 17.91 20.7837 16 20.7837C14.09 20.7837 12.5361 19.2298 12.5361 17.3198H11.5464C11.5464 19.7755 13.5442 21.7734 16 21.7734C18.4557 21.7734 20.4536 19.7755 20.4536 17.3198C20.4536 14.9758 18.6331 13.0504 16.332 12.8798Z"
                  fill="#1E1E1E"
                />
              </svg>

              <Link
                to="/TopupReversal"
                className="text-decoration-none   text-black"
                style={{ marginLeft: "15px" }}
              >
                Topup Reversal
              </Link>
            </li>
          </ul>
        )}
        {showDealerMpin && (
          <ul className={step1 === 9 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(9)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28 16.0002C28.0042 18.6873 27.1063 21.298 25.4503 23.4142C23.7943 25.5303 
21.4759 27.0294 18.8666 27.6713C16.2573 28.3133 13.5081 28.0608 11.0593 26.9545C8.61054
 25.8481 6.60396 23.9519 5.361 21.5696C4.11804 19.1872 3.71064 16.4566 4.20407  
 13.8152C4.69749 11.1738 6.06318 8.77448 8.08237 7.00152C10.1015 5.22856 12.6574 4.18462 
  15.3404 4.03691C18.0234 3.88921 20.6784 4.6463 22.88 6.18689L22.7333 5.76023C22.6202  
  5.41545 22.6486 5.03983 22.8124 4.71602C22.9762 4.39221 23.2619 4.14672 23.6067 
   4.03356C23.9515 3.9204 24.3271 3.94884 24.6509 4.11262C24.9747 4.2764 25.2202 
    4.56211 25.3333 4.90689L26.6667 8.90689C26.7328 9.10741 26.7503 9.32076 26.7179
     9.52938C26.6854 9.738 26.6039 9.93594 26.48 10.1069C26.3509 10.2887 26.1783 10.4352 25.978 10.533C25.7777 10.6308 25.556 10.6769 25.3333 10.6669H21.3333C20.9797 10.6669 20.6406 10.5264 20.3905 10.2764C20.1405 10.0263 20 9.68718 20 9.33356C20.0048 9.05134 20.0991 8.77793 20.2692 8.5527C20.4393 8.32747 20.6765 8.16204 20.9467 8.08023C19.1927 6.98401 17.1243 6.50145 15.0664 6.70835C13.0084 6.91526 11.0774 7.7999 9.57681 9.22333C8.07619 10.6468 7.09089 12.5283 6.77569 14.5725C6.46048 16.6167 6.83323 18.7077 7.83537 20.517C8.83752 22.3264 10.4123 23.7516 12.3123 24.5688C14.2124 25.386 16.3301 25.5489 18.3328 25.032C20.3355 24.515 22.1097 23.3475 23.3768 21.7127C24.644 20.0779 25.3321 18.0686 25.3333 16.0002C25.3333 15.6466 25.4738 15.3075 25.7239 15.0574C25.9739 14.8074 26.313 14.6669 26.6667 14.6669C27.0203 14.6669
 27.3594 14.8074 27.6095 15.0574C27.8595 15.3075 28 15.6466 28 16.0002Z"
                  fill="#1E1E1E"
                />
              </svg>

              <Link
                to="/DealerMpinReset"
                className="text-decoration-none  text-black"
                style={{ marginLeft: "15px" }}
              >
                Dealer Mpin Reset
              </Link>
            </li>
          </ul>
        )}
        {showFranchiseAdd && (
          <ul className={step1 === 8 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(8)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28 5H24V1H2V25H10.09C10.325 26.3975 11.0477 27.6665 12.1296 28.5817C13.2116 29.4969 14.5829 29.999 16 29.999C17.4171 29.999 18.7884 29.4969 19.8704 28.5817C20.9523 27.6665 21.675 26.3975 21.91 25H28V19H30V11H28V5ZM16 28C15.2089 28 14.4355 27.7654 13.7777 27.3259C13.1199 26.8864 12.6072 26.2616 12.3045 25.5307C12.0017 24.7998 11.9225 23.9956 12.0769 23.2196C12.2312 22.4437 12.6122 21.731 13.1716 21.1716C13.731 20.6122 14.4437 20.2312 15.2196 20.0769C15.9956 19.9225 16.7998 20.0017 17.5307 20.3045C18.2616 20.6072 18.8864 21.1199 19.3259 21.7777C19.7654 22.4355 20 23.2089 20 24C20 25.0609 19.5786 26.0783 18.8284 26.8284C18.0783 27.5786 17.0609 28 16 28ZM28 17H23C22.4696 17 21.9609 16.7893 21.5858 16.4142C21.2107 16.0391 21 15.5304 21 15C21 14.4696 21.2107 13.9609 21.5858 13.5858C21.9609 13.2107 22.4696 13 23 13H28V17ZM23 11C21.9391 11 20.9217 11.4214 20.1716 12.1716C19.4214 12.9217 19 13.9391 19 15C19 16.0609 19.4214 17.0783 20.1716 17.8284C20.9217 18.5786 21.9391 19 23 19H26V23H21.91C21.675 21.6025 20.9523 20.3335 19.8704 19.4183C18.7884 18.5031 17.4171 18.001 16 18.001C14.5829 18.001 13.2116 18.5031 12.1296 19.4183C11.0477 20.3335 10.325 21.6025 10.09 23H4V3H22V5H7V7H26V11H23Z"
                  fill="#1E1E1E"
                />
                <path
                  d="M17 22H15V23H14V25H15V26H17V25H18V23H17V22Z"
                  fill="#1E1E1E"
                />
              </svg>

              <Link
                to="/FranchiseAddBalance"
                className="text-decoration-none  text-black"
                style={{ marginLeft: "15px" }}
              >
                Franchise Add Balance
              </Link>
            </li>
          </ul>
        )}
        {showCommission && (
          <ul className={step1 === 5 ? "nav-item  active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(5)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_3380_1969)">
                  <path
                    d="M31.4156 4.98694L30.605 4.90814C30.5088 4.60092 30.385 4.30308 30.2348 4.01832L30.754 3.39386C30.859 3.26727 30.9133 3.10618 30.9063 2.94184C30.8993 2.77749 30.8316 2.6216 30.7162 2.50438L29.5165 1.28813C29.3998 1.17002 29.2431 1.0999 29.0773 1.09159C28.9115 1.08328 28.7486 1.13739 28.6207 1.24325L27.994 1.76241C27.7101 1.6111 27.4133 1.48552 27.107 1.38718L27.0279 0.583736C27.0114 0.421124 26.9342 0.270722 26.8116 0.162551C26.6891 0.0543796 26.5303 -0.00360413 26.3669 0.000173638H24.6437C24.4803 -0.00345847 24.3215 0.0546109 24.199 0.162811C24.0765 0.27101 23.9992 0.421396 23.9826 0.584002L23.9038 1.39462C23.5968 1.49081 23.299 1.6146 23.0143 1.76447L22.3901 1.24531C22.2628 1.13976 22.1008 1.08547 21.9357 1.09304C21.7705 1.10062 21.6142 1.16952 21.4971 1.28627L20.2814 2.50099C20.1646 2.61791 20.0957 2.77416 20.0879 2.93922C20.0802 3.10428 20.1343 3.26629 20.2397 3.3936L20.7588 4.02045C20.6075 4.30446 20.4819 4.60146 20.3836 4.90787L19.5763 4.98668C19.2381 5.02067 18.9821 5.308 18.9879 5.64772V7.37125C18.9853 7.53507 19.0443 7.6939 19.1532 7.81628C19.2622 7.93865 19.4131 8.01565 19.5761 8.03202L20.3888 8.11116C20.4852 8.41827 20.6093 8.71599 20.7596 9.00064L20.241 9.6251C20.1354 9.75233 20.0811 9.91436 20.0887 10.0795C20.0963 10.2446 20.1652 10.401 20.282 10.518L21.4972 11.734C21.6141 11.8508 21.7704 11.9198 21.9354 11.9275C22.1005 11.9352 22.2625 11.8811 22.3898 11.7758L23.0169 11.2566C23.3008 11.408 23.5977 11.5336 23.9041 11.6321L23.9829 12.4651C23.9982 12.6308 24.074 12.7851 24.196 12.8983C24.3179 13.0116 24.4773 13.0759 24.6437 13.0789H26.3669C26.5334 13.0759 26.6928 13.0116 26.8148 12.8984C26.9368 12.7851 27.0127 12.6309 27.028 12.4651L27.1068 11.6394C27.4143 11.5408 27.7122 11.4145 27.9969 11.2621L28.6208 11.7776C28.7482 11.8829 28.9104 11.9369 29.0755 11.9289C29.2407 11.921 29.3969 11.8518 29.5137 11.7348L30.7294 10.5188C30.8465 10.4019 30.9156 10.2455 30.9234 10.0803C30.9311 9.91509 30.8769 9.75294 30.7713 9.62563L30.252 8.99859C30.4035 8.71442 30.5292 8.41725 30.6275 8.11063L31.4164 8.03202C31.5789 8.01533 31.7292 7.93808 31.8373 7.81564C31.9454 7.69321 32.0035 7.53455 31.9999 7.37125V5.64778C32.0036 5.48433 31.9454 5.32553 31.8371 5.20304C31.7289 5.08055 31.5784 5.00339 31.4157 4.98694H31.4156ZM30.672 6.7691L30.0258 6.8337C29.8868 6.84753 29.7558 6.90552 29.652 6.99918C29.5483 7.09284 29.4773 7.21725 29.4493 7.35419C29.3435 7.83465 29.1516 8.29196 28.8827 8.70395C28.8065 8.82276 28.7701 8.96274 28.7788 9.1036C28.7876 9.24447 28.8409 9.3789 28.9312 9.48741L29.3624 10.0068L29.0019 10.3676L28.483 9.93766C28.373 9.84655 28.2366 9.79334 28.0939 9.78595C27.9513 9.77856 27.8101 9.81738 27.6913 9.89664C27.283 10.1666 26.8281 10.3583 26.3497 10.4617C26.2112 10.4945 26.0864 10.5699 25.993 10.6773C25.8996 10.7848 25.8423 10.9188 25.8292 11.0606L25.764 11.7509H25.2463L25.181 11.0606C25.1677 10.9196 25.1102 10.7865 25.0167 10.6802C24.9233 10.5739 24.7986 10.4998 24.6605 10.4685C24.1796 10.3601 23.7222 10.1657 23.3104 9.89458C23.1921 9.81776 23.0523 9.78069 22.9114 9.78877C22.7705 9.79684 22.6359 9.84962 22.527 9.93946L22.0079 10.3687L21.6468 10.0071L22.0771 9.48768C22.1681 9.37765 22.2213 9.2412 22.2286 9.09858C22.236 8.95596 22.1972 8.81475 22.118 8.69592C21.8481 8.28759 21.6565 7.83261 21.553 7.35419C21.5258 7.21748 21.4554 7.09311 21.3523 6.9994C21.2491 6.9057 21.1185 6.84761 20.9798 6.8337L20.3154 6.7683V6.25047L20.9804 6.18534C21.1198 6.17152 21.2511 6.11355 21.3553 6.01988C21.4594 5.92621 21.5309 5.80173 21.5594 5.66458C21.6655 5.18405 21.8577 4.72672 22.1268 4.31475C22.2032 4.19602 22.2396 4.05607 22.231 3.9152C22.2224 3.77433 22.1691 3.63988 22.0788 3.53136L21.6481 3.01186L22.0086 2.65117L22.5275 3.0811C22.6375 3.17215 22.774 3.2253 22.9166 3.23268C23.0592 3.24006 23.2004 3.20127 23.3193 3.12207C23.7275 2.85208 24.1824 2.66047 24.6608 2.55703C24.7972 2.5309 24.9216 2.46143 25.0154 2.35896C25.1091 2.25648 25.1673 2.12647 25.1813 1.98827L25.2466 1.32803H25.7645L25.8296 1.9886C25.8433 2.12775 25.9013 2.25883 25.995 2.36264C26.0886 2.46646 26.2131 2.53756 26.3501 2.56552C26.8306 2.67131 27.2881 2.86331 27.7002 3.13222C27.819 3.20844 27.959 3.2448 28.0999 3.23602C28.2408 3.22725 28.3752 3.17379 28.4836 3.08343L28.9999 2.65502L29.3509 3.0098L28.918 3.53209C28.8269 3.64204 28.7737 3.77842 28.7663 3.92101C28.7589 4.06359 28.7976 4.20476 28.8768 4.32358C29.1469 4.73176 29.3387 5.1867 29.4422 5.66511C29.4684 5.80153 29.5379 5.92586 29.6404 6.01963C29.7429 6.11339 29.8729 6.1716 30.0111 6.1856L30.6721 6.25093L30.672 6.7691Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M25.5053 3.35498C23.7633 3.35498 22.351 4.76735 22.351 6.50954C22.351 8.25173 23.7633 9.66403 25.5053 9.66403C27.2475 9.66403 28.6598 8.25173 28.6598 6.50954C28.658 4.76814 27.2467 3.35704 25.5053 3.35498ZM25.5053 8.33624C24.4965 8.33624 23.6788 7.51832 23.6788 6.50954C23.6788 5.50068 24.4965 4.68277 25.5053 4.68277C26.5144 4.68277 27.332 5.50068 27.332 6.50954C27.331 7.51806 26.5138 8.33524 25.5053 8.33624ZM22.9657 17.9254L21.0113 17.7371C20.7909 16.9285 20.4643 16.1527 20.0399 15.4301L21.2805 13.9317C21.3853 13.8049 21.4393 13.6437 21.4321 13.4794C21.4249 13.315 21.3569 13.1592 21.2413 13.0421L18.9649 10.7367C18.8483 10.6183 18.6915 10.5481 18.5255 10.5398C18.3596 10.5315 18.1965 10.5857 18.0687 10.6918L16.5666 11.9358C15.8443 11.5128 15.07 11.1855 14.2632 10.9623L14.0749 9.02038C14.0587 8.85738 13.9818 8.70644 13.8595 8.59742C13.7372 8.48841 13.5785 8.42927 13.4147 8.43171H10.146C9.98213 8.42912 9.82325 8.48819 9.70086 8.59722C9.57848 8.70625 9.50152 8.85728 9.48524 9.02038L9.29696 10.9677C8.48844 11.1866 7.71262 11.5121 6.98993 11.9355L5.49152 10.6931C5.36426 10.5875 5.20222 10.5333 5.03708 10.5409C4.87194 10.5486 4.71559 10.6175 4.59859 10.7343L2.29315 13.0393C2.17638 13.1562 2.10739 13.3125 2.09967 13.4776C2.09194 13.6426 2.14604 13.8046 2.25139 13.9319L3.4954 15.4342C3.07239 16.1565 2.74513 16.9307 2.52186 17.7374L0.584621 17.9254C0.422014 17.9419 0.271605 18.0191 0.163341 18.1416C0.0550775 18.264 -0.00309936 18.4227 0.00039426 18.5862V21.8548C-0.00311626 22.0182 0.0550529 22.1769 0.163318 22.2994C0.271584 22.4219 0.422002 22.4991 0.584621 22.5156L2.52989 22.7038C2.74846 23.5123 3.07352 24.2881 3.49652 25.0109L2.25318 26.5093C2.14764 26.6365 2.09334 26.7985 2.10092 26.9637C2.10849 27.1288 2.17739 27.2852 2.29415 27.4022L4.59905 29.7077C4.71591 29.8246 4.87217 29.8937 5.03727 29.9014C5.20236 29.9092 5.36441 29.8551 5.49172 29.7497L6.99378 28.5057C7.71598 28.9287 8.4902 29.2559 9.2969 29.4789L9.48518 31.4162C9.51943 31.7533 9.8073 32.0072 10.1459 31.9999H13.4146C13.578 32.0034 13.7367 31.9452 13.8591 31.837C13.9816 31.7288 14.0588 31.5785 14.0754 31.4159L14.2637 29.4709C15.072 29.2523 15.8477 28.9273 16.5704 28.5044L18.0689 29.7473C18.1961 29.8529 18.3581 29.9072 18.5232 29.8996C18.6884 29.892 18.8448 29.8231 18.9618 29.7064L21.2672 27.4014C21.3841 27.2846 21.4532 27.1283 21.4609 26.9632C21.4687 26.7982 21.4146 26.6361 21.3092 26.5088L20.0652 25.0067C20.4882 24.2842 20.8154 23.5098 21.0387 22.7028L22.9664 22.5151C23.1307 22.4992 23.2833 22.4228 23.3946 22.3008C23.5058 22.1788 23.5678 22.0199 23.5685 21.8548V18.5864C23.568 18.4211 23.506 18.2618 23.3946 18.1396C23.2831 18.0174 23.1302 17.9411 22.9656 17.9254H22.9657ZM22.2408 21.2526L20.4444 21.4277C20.3042 21.4413 20.172 21.499 20.0667 21.5925C19.9614 21.6861 19.8886 21.8106 19.8586 21.9482C19.6398 22.9298 19.2453 23.8639 18.6942 24.7051C18.6176 24.8237 18.5808 24.9635 18.5891 25.1044C18.5974 25.2452 18.6504 25.3798 18.7403 25.4885L19.9014 26.8908L18.4504 28.3417L17.0483 27.1799C16.9382 27.0888 16.8018 27.0356 16.6591 27.0282C16.5165 27.0208 16.3752 27.0597 16.2564 27.139C15.42 27.6922 14.4881 28.085 13.508 28.2975C13.3716 28.3236 13.2472 28.393 13.1534 28.4955C13.0596 28.5979 13.0013 28.7279 12.9873 28.8661L12.8115 30.6721H10.749L10.5732 28.8661C10.5595 28.727 10.5015 28.5959 10.4079 28.4921C10.3142 28.3883 10.1897 28.3172 10.0527 28.2894C9.07124 28.0722 8.1372 27.6792 7.29572 27.1294C7.17691 27.0532 7.0369 27.0168 6.89602 27.0256C6.75513 27.0343 6.62071 27.0878 6.51226 27.1781L5.11032 28.3405L3.65931 26.8903L4.82059 25.4883C4.91155 25.3784 4.96467 25.242 4.97209 25.0995C4.97952 24.957 4.94085 24.8159 4.86182 24.6971C4.30837 23.8608 3.91553 22.9286 3.70339 21.9484C3.67711 21.812 3.60753 21.6877 3.50499 21.5939C3.40245 21.5002 3.27241 21.442 3.13417 21.428L1.32818 21.2518V19.1894L3.13397 19.0141C3.27313 19.0003 3.40423 18.9423 3.50809 18.8487C3.61194 18.755 3.6831 18.6306 3.71116 18.4936C3.92821 17.5121 4.32116 16.5779 4.87098 15.7363C4.94729 15.6176 4.98373 15.4776 4.975 15.3368C4.96627 15.1959 4.91283 15.0615 4.82245 14.9531L3.66064 13.5502L5.11078 12.0995L6.51279 13.2607C6.62281 13.3518 6.75925 13.4049 6.90186 13.4123C7.04447 13.4197 7.18565 13.3809 7.30448 13.3017C8.14079 12.7484 9.07283 12.3556 10.0529 12.1435C10.1897 12.1163 10.3142 12.0458 10.4079 11.9425C10.5016 11.8392 10.5596 11.7085 10.5734 11.5697L10.749 9.75949H12.8115L12.987 11.5699C13.0007 11.7094 13.0586 11.8409 13.1523 11.9451C13.246 12.0494 13.3705 12.121 13.5078 12.1495C14.4893 12.3668 15.4234 12.7602 16.2647 13.3105C16.3835 13.3868 16.5235 13.4232 16.6643 13.4145C16.8052 13.4058 16.9396 13.3525 17.0482 13.2623L18.4473 12.1028L19.8744 13.5478L18.7108 14.9529C18.6197 15.0629 18.5665 15.1993 18.5591 15.3419C18.5516 15.4845 18.5904 15.6258 18.6695 15.7446C19.223 16.5809 19.6159 17.5129 19.828 18.4931C19.8584 18.6309 19.9317 18.7555 20.0374 18.8491C20.1431 18.9426 20.2757 19.0002 20.4162 19.0136L22.2408 19.1894V21.2526Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M11.7801 13.1929C7.89896 13.1929 4.75244 16.3391 4.75244 20.2205C4.75244 24.1017 7.8989 27.248 11.7801 27.248C15.6613 27.248 18.8075 24.1018 18.8075 20.2205C18.8078 16.3391 15.6613 13.1929 11.7801 13.1929ZM11.7801 25.9202C8.63204 25.9202 6.08023 23.3683 6.08023 20.2205C6.08023 17.0725 8.63204 14.5207 11.7801 14.5207C14.9279 14.5207 17.4797 17.0725 17.4797 20.2205C17.4797 23.3683 14.9279 25.9202 11.7801 25.9202Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M14.2357 17.3278C14.6024 17.3278 14.8996 17.0304 14.8996 16.6639C14.8996 16.2972 14.6024 16 14.2357 16H9.0013C8.63463 16 8.3374 16.2972 8.3374 16.6639C8.3374 17.0304 8.63463 17.3278 9.0013 17.3278H10.4992C11.1343 17.3278 11.6831 17.6597 11.9346 18.1908H9.0013C8.63463 18.1908 8.3374 18.488 8.3374 18.8547C8.3374 19.2212 8.63463 19.5186 9.0013 19.5186H11.9346C11.683 20.1161 11.1343 20.4481 10.4992 20.4481H9.0013C8.86791 20.4494 8.73794 20.4905 8.62802 20.566C8.51811 20.6416 8.43324 20.7483 8.38429 20.8724C8.33533 20.9965 8.32451 21.1323 8.35321 21.2626C8.38192 21.3929 8.44883 21.5116 8.5454 21.6037L12.2891 25.1428C12.5552 25.3946 12.9751 25.3829 13.2268 25.1169C13.4786 24.8509 13.467 24.4309 13.201 24.1791L10.6654 21.7715C11.958 21.7011 13.0467 20.7811 13.3319 19.5186H14.2357C14.6024 19.5186 14.8996 19.2212 14.8996 18.8547C14.8996 18.488 14.6024 18.1908 14.2357 18.1908H13.3314C13.2569 17.8808 13.1238 17.5878 12.9392 17.3278H14.2357Z"
                    fill="#1E1E1E"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_3380_1969">
                    <rect width="32" height="32" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              <span
                className={`text-decoration-none text-black    ${isCommissionOpen ? "open" : ""}`}
                onClick={toggleCommission}
                style={{ marginLeft: "15px" }}
              >
                Commission Config{" "}
                {isCommissionOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isCommissionOpen && (
                <ul className={`submenu34 ${isCommissionOpen ? "open" : ""}`}>
                  <li>
                    <ul
                      className={`submenu33 ${isCommissionConfigurationOpen ? "open" : ""}`}
                    >
                      <li style={{ marginLeft: "-12px" }}>
                        <span
                          className={`text-decoration-none   text-black ${isPrepaidOpen ? "open" : ""}`}
                          onClick={togglePrepaid}
                          style={{ marginLeft: "13px" }}
                        >
                          Prepaid{" "}
                          {isPrepaidOpen ? (
                            <FontAwesomeIcon
                              icon={faCaretUp}
                              className="dropdown1"
                            />
                          ) : (
                            <FontAwesomeIcon
                              icon={faCaretDown}
                              className="dropdown1"
                            />
                          )}
                        </span>
                        {isPrepaidOpen && (
                          <ul
                            className={`submenu32 ${isPrepaidOpen ? "open" : ""} `}
                          >
                            <li>
                              <Link
                                to="/PrepaidFRC"
                                className="text-decoration-none  text-black"
                                style={{ marginLeft: "-3px" }}
                              >
                                PrepaidFRC
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/PrepaidOTF"
                                className="text-decoration-none   text-black"
                                style={{ marginLeft: "-3px" }}
                              >
                                PrepaidOTF
                              </Link>
                            </li>
                          </ul>
                        )}
                      </li>
                      <li>
                        <Link
                          to="/Postpaid"
                          className="text-decoration-none text-black"
                          style={{ marginLeft: "1px" }}
                        >
                          Postpaid
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/Landline"
                          className="text-decoration-none  text-black"
                          style={{ marginLeft: "1px" }}
                        >
                          Landline
                        </Link>
                      </li>
                      <li>
                        <span
                          className={`text-decoration-none text-black    ${isWalletManagementOpen1 ? "open" : ""}`}
                          onClick={toggleWalletManagement1}
                          style={{ marginLeft: "1px" }}
                        >
                          Modify Commission{" "}
                          {isWalletManagementOpen1 ? (
                            <FontAwesomeIcon
                              icon={faCaretUp}
                              className="dropdown1"
                            />
                          ) : (
                            <FontAwesomeIcon
                              icon={faCaretDown}
                              className="dropdown1"
                            />
                          )}
                        </span>
                        {isWalletManagementOpen1 && (
                          <ul
                            className={`submenu32 ${isWalletManagementOpen1 ? "open" : ""}`}
                          >
                            <li>
                              <Link
                                to="/ModifyCommission"
                                className="text-decoration-none  text-black"
                                style={{ marginLeft: "-14px" }}
                              >
                                Prepaid FRC
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/ModifyPrepaidOtf"
                                className="text-decoration-none  text-black"
                                style={{ marginLeft: "-14px" }}
                              >
                                Prepaid OTF
                              </Link>
                            </li>

                            <li>
                              <Link
                                to="/ModifyPostpaid"
                                className="text-decoration-none  text-black"
                                style={{ marginLeft: "-14px" }}
                              >
                                Postpaid
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/ModifyLandline"
                                className="text-decoration-none  text-black"
                                style={{ marginLeft: "-14px" }}
                              >
                                Landline
                              </Link>
                            </li>
                          </ul>
                        )}
                      </li>
                    </ul>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showPendingClearnace && (
          <ul className={step1 === 52 ? "nav-item   active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(52)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 2h12v4l-4 4 4 4v4H6v-4l4-4-4-4V2z"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M12 22a10 10 0 1 0 0-20a10 10 0 0 0 0 20z"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M12 8v4"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
                <circle cx="12" cy="16" r="1" fill="currentColor" />
              </svg>

              <span
                className={`text-decoration-none text-black    ${isPendingclearanceOpen ? "open" : ""}`}
                onClick={togglePending}
                style={{ marginLeft: "15px" }}
              >
                Pending Clearence{" "}
                {isPendingclearanceOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isPendingclearanceOpen && (
                <ul
                  className={`submenu32 ms-2 ${isPendingclearanceOpen ? "open" : ""}`}
                >
                  <li>
                    <Link
                      to="/Pendingclearence"
                      className="text-decoration-none  text-black "
                      style={{ marginLeft: "15px" }}
                    >
                      Prepaid
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/LandlinePendingclearance"
                      className="text-decoration-none  text-black "
                      style={{ marginLeft: "15px" }}
                    >
                      Landine
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/PostpaidPendingclearance"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "15px" }}
                    >
                      Postpaid
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}
        {showInReconsilation && (
          <ul className={step1 === 53 ? "nav-item   active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(53)}
              style={{ marginTop: "15px", marginLeft: "-6px" }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 13a7 7 0 1 1-1.5-4.3"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M17.4 7.8H20v2.6"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M8.8 13.5l2 2 4-4"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M12 4l-1.5 3H13l-1.5 3"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <span
                className={`text-decoration-none text-black    ${isReconcillationOpen ? "open" : ""}`}
                onClick={toggleReconcillation}
                style={{ marginLeft: "15px" }}
              >
                Pyro/IN Reconcillation{" "}
                {isReconcillationOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
            </li>

            {isReconcillationOpen && (
              <ul
                className={`submenu32 ms-2 ${isReconcillationOpen ? "open" : ""}`}
              >
                <li>
                  <Link
                    to="/PyroInReconcillation"
                    className="text-decoration-none  text-black "
                    style={{ marginLeft: "15px" }}
                  >
                    Prepaid
                  </Link>
                </li>
                <li>
                  <Link
                    to="/LandlinePyroInReconcillation"
                    className="text-decoration-none  text-black "
                    style={{ marginLeft: "15px" }}
                  >
                    Landine
                  </Link>
                </li>

                <li>
                  <Link
                    to="/PostpaidPyroInReconcillation"
                    className="text-decoration-none  text-black"
                    style={{ marginLeft: "15px" }}
                  >
                    Postpaid
                  </Link>
                </li>
              </ul>
            )}
          </ul>
        )}

        {Simsaleupload && (
          <ul className={step1 === 97 ? "nav-item   active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(97)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.8 2.5h7.2l4 4v11.5a1.5 1.5 0 0 1-1.5 1.5H5.8a1.5 1.5 0 0 1-1.5-1.5V4a1.5 1.5 0 0 1 1.5-1.5z"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                />
                <rect
                  x="8.8"
                  y="8.6"
                  width="5"
                  height="3"
                  rx="0.5"
                  stroke="currentColor"
                  stroke-width="1.3"
                  fill="none"
                />

                <path
                  d="M3.5 17h3.5l1.2-4.2"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                />
                <circle
                  cx="7.2"
                  cy="19.2"
                  r="0.9"
                  stroke="currentColor"
                  stroke-width="1.2"
                  fill="none"
                />
                <circle
                  cx="4.2"
                  cy="19.2"
                  r="0.9"
                  stroke="currentColor"
                  stroke-width="1.2"
                  fill="none"
                />

                <path
                  d="M16.5 16.2v3"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                />
                <path
                  d="M14.7 17.9L16.5 16l1.8 1.9"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <Link
                to="/Simsaleupload"
                className="text-decoration-none  text-black "
                style={{ marginLeft: "15px" }}
              >
                CYMN Upload
              </Link>
            </li>
          </ul>
        )}
        {showPlan && (
          <ul className={step1 === 6 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(6)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M29 20C27.34 20 26 18.66 26 17V7C26 5.34 27.34 4 29 4C30.66 4 32 5.34 32 7V17C32 18.66 30.66 20 29 20Z"
                  stroke="#1E1E1E"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M41 20H38V17C38 15.34 39.34 14 41 14C42.66 14 44 15.34 44 17C44 18.66 42.66 20 41 20Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19 28C20.66 28 22 29.34 22 31V41C22 42.66 20.66 44 19 44C17.34 44 16 42.66 16 41V31C16 29.34 17.34 28 19 28Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7 28H10V31C10 32.66 8.66 34 7 34C5.34 34 4 32.66 4 31C4 29.34 5.34 28 7 28Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M28 29C28 27.34 29.34 26 31 26H41C42.66 26 44 27.34 44 29C44 30.66 42.66 32 41 32H31C29.34 32 28 30.66 28 29Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M31 38H28V41C28 42.66 29.34 44 31 44C32.66 44 34 42.66 34 41C34 39.34 32.66 38 31 38Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M20 19C20 17.34 18.66 16 17 16H7C5.34 16 4 17.34 4 19C4 20.66 5.34 22 7 22H17C18.66 22 20 20.66 20 19Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17 10H20V7C20 5.34 18.66 4 17 4C15.34 4 14 5.34 14 7C14 8.66 15.34 10 17 10Z"
                  stroke="#1E1E1E"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span
                className={`text-decoration-none text-black  ${isPlansAndNumberConfigurationOpen ? "open" : ""}`}
                onClick={togglePlansAndNumberConfiguration}
                style={{ marginLeft: "15px" }}
              >
                Plan & Numb Config{" "}
                {isPlansAndNumberConfigurationOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isPlansAndNumberConfigurationOpen && (
                <ul
                  className={`submenu3 ${isPlansAndNumberConfigurationOpen ? "open" : ""}`}
                >
                  <li style={{ marginBottom: "-8px", marginTop: "5px" }}>
                    <Link
                      to="/DenominationConfig"
                      className="text-decoration-none  
                   text-black text-ellipsis "
                      style={{ marginLeft: "16px" }}
                    >
                      Denomination Configuration
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ModifyDenominationEdit"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Modify Denomination
                    </Link>
                  </li>
                  {/* <li>
                    <Link to="/DenominationDeletion" className="text-decoration-none  text-black" style={{ marginLeft: "16px" }} >
                      Denomination Deletion
                    </Link>
                  </li>                   */}
                  <li>
                    <Link
                      to="/AddPlanConfig"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      App Plans Configuration
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/AddMnp"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Add MNP Number
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ModifyMnp"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Modify MNP Number
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/AddNumberSeries"
                      className=" text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Add Number Series
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ModifyNumberseries"
                      className=" text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Modify Number Series
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}
        {showReports && (
          <ul className={step1 === 20 ? "nav-item  active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(20)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <FontAwesomeIcon
                icon={faChartLine}
                style={{ fontSize: "16px" }}
              />
              <span
                className={`text-decoration-none text-black    ${isReportsOpen ? "open" : ""}`}
                onClick={toggleReports}
                style={{ marginLeft: "15px" }}
              >
                Reports{" "}
                {isReportsOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isReportsOpen && (
                <ul className={`submenu3 ${isReportsOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/TransactionReports"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Transaction Reports
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/WalletReports"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Wallet Reports
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}
        {transcationstatus && (
          <ul className={step1 === 22 ? "nav-item  active" : "nav-item  "}>
            <li
              onClick={(e) => setStep1(22)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_3371_984)">
                  <path
                    d="M19.7893 4.07797L15.8832 0.171641C15.7734 0.0617188 15.6243 0 15.4689 0H6.48438C5.51512 0 4.72656 0.788555 4.72656 1.75781V9.48586C2.09352 9.77828 0.0390625 12.0168 0.0390625 14.7266C0.0390625 17.6343 2.40473 20 5.3125 20H18.2031C19.1724 20 19.9609 19.2114 19.9609 18.2422V4.4923C19.9609 4.33687 19.8992 4.18789 19.7893 4.07797ZM16.0547 2.00051L17.9604 3.90625H16.0547V2.00051ZM1.21094 14.7266C1.21094 12.465 3.0509 10.625 5.3125 10.625C7.5741 10.625 9.41406 12.465 9.41406 14.7266C9.41406 16.9882 7.5741 18.8281 5.3125 18.8281C3.0509 18.8281 1.21094 16.9882 1.21094 14.7266ZM18.2031 18.8281H8.62301C9.67625 17.9764 10.396 16.7282 10.5532 15.3125H16.6406C16.9642 15.3125 17.2266 15.0502 17.2266 14.7266C17.2266 14.403 16.9642 14.1406 16.6406 14.1406H10.5532C10.4577 13.2805 10.1546 12.4821 9.69508 11.7969H16.6406C16.9642 11.7969 17.2266 11.5345 17.2266 11.2109C17.2266 10.8873 16.9642 10.625 16.6406 10.625H8.62301C7.86047 10.0084 6.92336 9.59969 5.89844 9.48586V1.75781C5.89844 1.43473 6.16129 1.17188 6.48438 1.17188H14.8828V4.49219C14.8828 4.81578 15.1452 5.07812 15.4688 5.07812H18.7891V18.2422C18.7891 18.5653 18.5262 18.8281 18.2031 18.8281Z"
                    fill="#5C5C5C"
                  />
                  <path
                    d="M16.6406 7.10938H8.04688C7.72328 7.10938 7.46094 7.37172 7.46094 7.69531C7.46094 8.01891 7.72328 8.28125 8.04688 8.28125H16.6406C16.9642 8.28125 17.2266 8.01891 17.2266 7.69531C17.2266 7.37172 16.9642 7.10938 16.6406 7.10938Z"
                    fill="#5C5C5C"
                  />
                  <path
                    d="M6.875 15.3125C7.19859 15.3125 7.46094 15.0502 7.46094 14.7266C7.46094 14.403 7.19859 14.1406 6.875 14.1406H5.89844V12.3828C5.89844 12.0592 5.63609 11.7969 5.3125 11.7969C4.98891 11.7969 4.72656 12.0592 4.72656 12.3828V14.7266C4.72656 15.0502 4.98891 15.3125 5.3125 15.3125H6.875Z"
                    fill="#5C5C5C"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_3371_984">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <Link
                to="/Transactionstatus"
                className="text-decoration-none text-black"
                style={{ marginLeft: "15px" }}
              >
                Transaction Status
              </Link>
            </li>
          </ul>
        )}
        {mobileapp && (
          <ul className={step1 === 901 ? "nav-item  active" : "nav-item  "}>
            <li
              onClick={(e) => setStep1(901)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <FontAwesomeIcon icon={faUserPlus} style={{ fontSize: "16px" }} />
              <Link
                to="/DrishtiUserManagement"
                className="text-decoration-none text-black"
                style={{ marginLeft: "15px" }}
              >
                Drishti User Management
              </Link>
            </li>
          </ul>
        )}

        {/* {fosCreation && ( */}
          <ul className={step1 === 902 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(902)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <FontAwesomeIcon icon={faUserPlus} style={{ fontSize: "16px" }} />
              <span
                className={`text-decoration-none text-black ${isFmtOpen ? "open" : ""}`}
                onClick={toggleFmt}
                style={{ marginLeft: "15px", cursor: "pointer" }}
              >
                FMT Management{" "}
                {isFmtOpen ? (
                  <FontAwesomeIcon icon={faCaretUp} className="dropdownicon me-2" />
                ) : (
                  <FontAwesomeIcon icon={faCaretDown} className="dropdownicon me-2" />
                )}
              </span>

              {isFmtOpen && (
                <ul className={`submenu3 ${isFmtOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/FosCreation"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      FOS Creation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/AssignRettofos"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Assign Retailer to FOS
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/Deleteretailerfromfos"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Delete Retailer to the FOS
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        {/* )} */}
        {varep && (
          <ul className={step1 === 13 ? "nav-item  active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(13)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-4px",
              }}
            >
              <svg
                width="17"
                height="22"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.86 9.86L18.34 18.34M29.66 29.66L38.14 38.14M38.14 9.86L29.66 18.34L36.72 11.28M9.86 38.14L18.34 29.66M44 24C44 35.0457 35.0457 44 24 44C12.9543 44 4 35.0457 4 24C4 12.9543 12.9543 4 24 4C35.0457 4 44 12.9543 44 24ZM32 24C32 28.4183 28.4183 32 24 32C19.5817 32 16 28.4183 16 24C16 19.5817 19.5817 16 24 16C28.4183 16 32 19.5817 32 24Z"
                  stroke="#1E1E1E"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span
                className={`text-decoration-none text-black  
              ${isVarepReports ? "open" : ""}`}
                onClick={toggleVarepReports}
                style={{ marginLeft: "15px" }}
              >
                Multi Recharge{" "}
                {isVarepReports ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isVarepReports && (
                <ul className={`submenu3 ${isVarepReports ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/VarepReports"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Multi Recharge Reports
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/VarepQueue"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Multi Recharge Queue
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/MultirechargeRetry"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Multi Recharge Retry
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/Varepcancel"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Multi Recharge cancel
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/Multirechargecancelreport"
                      className="text-decoration-none  text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Multi Recharge cancel Report
                    </Link>
                  </li>
                </ul>
              )}{" "}
            </li>
          </ul>
        )}
        {showBulk && (
          <ul className={step1 === 12 ? "nav-item active" : "nav-item"}>
            <li
              onClick={() => setStep1(12)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-3px",
              }}
            >
              <FontAwesomeIcon icon={faBolt} style={{ fontSize: "16px" }} />

              <span
                className={`text-decoration-none text-black ${isBulkOpen ? "open" : ""}`}
                onClick={toggleBulk}
                style={{ marginLeft: "16px" }}
              >
                Bulk Recharge{" "}
                {isBulkOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isBulkOpen && (
                <ul className={`submenu3 ${isBulkOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/BulkRecharge"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Bulk Recharge
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/BulkRechargeReport"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Bulk Recharge Report
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {eAuction && (
          <ul className={step1 === 112 ? "nav-item active" : "nav-item"}>
            <li
              onClick={() => setStep1(112)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-3px",
              }}
            >
              <FontAwesomeIcon icon={faGavel} style={{ fontSize: "16px" }} />

              <span
                className={`text-decoration-none text-black ${isEauction ? "open" : ""}`}
                onClick={toggleEauc}
                style={{ marginLeft: "16px" }}
              >
                E-Auction Management{" "}
                {isEauction ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isEauction && (
                <ul className={`submenu3 ${isEauction ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/Eauctiondate"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Auction Date Modification
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Eauctionupload"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      E-Auction Upload
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {isCafPostpaid && (
          <ul className={step1 === 192 ? "nav-item active" : "nav-item"}>
            <li
              onClick={() => setStep1(192)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-3px",
              }}
            >
              <FontAwesomeIcon
                icon={faFileSignature}
                style={{ fontSize: "16px" }}
              />

              <span
                className={`text-decoration-none text-black ${isinVoice ? "open" : ""}`}
                onClick={toggleInvoc}
                style={{ marginLeft: "16px" }}
              >
                CAF Commission{" "}
                {isinVoice ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isinVoice && (
                <ul className={`submenu3 ${isinVoice ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/IntialssaCaf"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      CAF Bill Approval
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/CAFFinalapproval"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      FinalApproval
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/CAFTracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      CAF Tracker
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/CafUnregister"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      CAF Unregister
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        <ul className={step1 === 1002 ? "nav-item active" : "nav-item"}>
          <li
            onClick={() => setStep1(1002)}
            style={{
              marginTop: "15px",
              marginBottom: "12px",
              marginLeft: "-3px",
            }}
          >
            <FontAwesomeIcon icon={faHandshake} style={{ fontSize: "16px" }} />

            <span
              className={`text-decoration-none text-black ${isFosOpen ? "open" : ""}`}
              onClick={toggleFos}
              style={{ marginLeft: "16px" }}
            >
              FOS Commission{" "}
              {isFosOpen ? (
                <FontAwesomeIcon
                  icon={faCaretUp}
                  className="dropdownicon me-2"
                />
              ) : (
                <FontAwesomeIcon
                  icon={faCaretDown}
                  className="dropdownicon me-2"
                />
              )}
            </span>

            {isFosOpen && (
              <ul className={`submenu3 ${isFosOpen ? "open" : ""}`}>
                 <li>
                  <Link
                    to="/FOSBillGenerate"
                    className="text-decoration-none text-black"
                    style={{ marginLeft: "16px" }}
                  >
                    FOS Bill Genearate
                  </Link>
                </li>
                <li>
                  <Link
                    to="/FosBillApproval"
                    className="text-decoration-none text-black"
                    style={{ marginLeft: "16px" }}
                  >
                    FOS Bill Approval
                  </Link>
                </li>
                <li>
                  <Link
                    to="/FosInvoiceunreg"
                    className="text-decoration-none text-black"
                    style={{ marginLeft: "16px" }}
                  >
                    FOS Invoice Un-Registered
                  </Link>
                </li>
                <li>
                  <Link
                    to="/FosFinalApproval"
                    className="text-decoration-none text-black"
                    style={{ marginLeft: "16px" }}
                  >
                    FOS Final Approval
                  </Link>
                </li>
                 <li>
                  <Link
                    to="/FosTracker"
                    className="text-decoration-none text-black"
                    style={{ marginLeft: "16px" }}
                  >
                    FOS Tracker
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>

        {showDiffer && (
          <ul className={step1 === 152 ? "nav-item active" : "nav-item"}>
            <li
              onClick={() => setStep1(152)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-3px",
              }}
            >
              <FontAwesomeIcon
                icon={faHourglassHalf}
                style={{ fontSize: "16px" }}
              />

              <span
                className={`text-decoration-none text-black ${isDeferredOpen ? "open" : ""}`}
                onClick={toggleDeferred}
                style={{ marginLeft: "16px" }}
              >
                Deferred Commission{" "}
                {isDeferredOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isDeferredOpen && (
                <ul className={`submenu3 ${isDeferredOpen ? "open" : ""}`}>
                  {/* <li>
          <Link
            to="/Generateinvoice"
            className="text-decoration-none text-black"
            style={{ marginLeft: "16px" }}
          >
           Genrate Invoice
          </Link>
        </li> */}
                  <li>
                    <Link
                      to="/GetPendinginvoice"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Deferred Bill Approval
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/DIfferedInvoiceunregistered"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Un-Registered
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/FinalApproval"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Final Approval
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/DefferTracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      Deferred Tracker
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showMnp && (
          <ul className={step1 === 72 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(72)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "0px",
              }}
            >
              <FontAwesomeIcon
                icon={faMobileScreen}
                style={{ fontSize: "16px" }}
              />

              <span
                className={`text-decoration-none text-black ${
                  isMnpManagementOpen ? "open" : ""
                }`}
                onClick={(e) => {
                  // e.stopPropagation();
                  toggleMnpManagement();
                }}
                style={{ marginLeft: "15px", cursor: "pointer" }}
              >
                MNP Management{" "}
                {isMnpManagementOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isMnpManagementOpen && (
                <ul className={`submenu3 ${isMnpManagementOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/Mnpapproval"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      MNP Approval
                    </Link>
                  </li>

              
                   <li>
                    <Link
                      to="/MnpUnregister"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      MNP Unregister
                    </Link>
                  </li>
                      <li>
                    <Link
                      to="/MnpTracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      MNP Tracker
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showfrcStv && (
          <ul className={step1 === 73 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(73)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "0px",
              }}
            >
              <FontAwesomeIcon
                icon={faMobileRetro}
                style={{ fontSize: "16px" }}
              />

              <span
                className={`text-decoration-none text-black ${
                  isFRCnagementOpen ? "open" : ""
                }`}
                onClick={(e) => {
                  // e.stopPropagation();
                  toggleFrcManagement();
                }}
                style={{ marginLeft: "15px", cursor: "pointer" }}
              >
                FRC Management{" "}
                {isFRCnagementOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isFRCnagementOpen && (
                <ul className={`submenu3 ${isFRCnagementOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/Frcapproval"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      FRC Approval
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Frcunregistered"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      FRC Un Registered
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Frctracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      FRC Tracker
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {simUpgrade && (
          <ul className={step1 === 74 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(74)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "0px",
              }}
            >
              <FontAwesomeIcon icon={faSimCard} style={{ fontSize: "16px" }} />

              <span
                className={`text-decoration-none text-black ${
                  isSimUpgradeOpen ? "open" : ""
                }`}
                onClick={(e) => {
                  toggleSimUpgrade();
                }}
                style={{ marginLeft: "15px", cursor: "pointer" }}
              >
                SIM Upgrade{" "}
                {isSimUpgradeOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isSimUpgradeOpen && (
                <ul className={`submenu3 ${isSimUpgradeOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/SimUpgradeunregistered"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      SIM Upgrade Un Registered
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/SimUpgradeapproval"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      SIM Upgrade Approval
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/SimupgradeTracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      SIM Upgrade Tracker
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showCbp && (
          <ul className={step1 === 75 ? "nav-item active" : "nav-item"}>
            <li
              onClick={(e) => setStep1(75)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "0px",
              }}
            >
              <FontAwesomeIcon
                icon={faRightLeft}
                style={{ fontSize: "16px" }}
              />

              <span
                className={`text-decoration-none text-black ${
                  isCbpOpen ? "open" : ""
                }`}
                onClick={(e) => {
                  toggleCbp();
                }}
                style={{ marginLeft: "15px", cursor: "pointer" }}
              >
                CBP{" "}
                {isCbpOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>

              {isCbpOpen && (
                <ul className={`submenu3 ${isCbpOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/Cbpunregister"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      CBP Un-Registered
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/Cbptracker"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "16px" }}
                    >
                      CBP Tracker
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showDenomination && (
          <ul className={step1 === 200 ? "nav-item active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(200)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-1px",
              }}
            >
              <svg
                width="18"
                height="22"
                viewBox="0 0 24 24"
                className="delaer-icon"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="12"
                  cy="6"
                  r="4"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                />
                <circle
                  cx="12"
                  cy="6"
                  r="8"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  opacity="0.4"
                />
                <circle
                  cx="12"
                  cy="6"
                  r="12"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  opacity="0.2"
                />
                <path
                  d="M4 12C4 14.2091 7.58172 16 12 16C16.4183 16 20 14.2091 20 12"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M4 18C4 20.2091 7.58172 22 12 22C16.4183 22 20 20.2091 20 18"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <span
                className={`text-decoration-none text-black ${isDenominationOpen ? "open" : ""}`}
                onClick={toggleDenomination}
                style={{ marginLeft: "15px", marginTop: "0px" }}
              >
                Denomination{" "}
                {isDenominationOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isDenominationOpen && (
                <ul className={`submenu3 ${isDenominationOpen ? "open" : ""}`}>
                  <li>
                    <Link
                      to="/DenominationCreate"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Denomination Create/Update
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/DenominationDelete"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Denomination Delete
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/DenominationDownload"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Denomination Download
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/DenominationReport"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Denomination Report
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showPrepaidCommission && (
          <ul className={step1 === 203 ? "nav-item active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(203)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-1px",
              }}
            >
              <svg
                width="18"
                height="22"
                viewBox="0 0 24 24"
                className="delaer-icon"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="2"
                  y="6"
                  width="20"
                  height="14"
                  rx="2"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                />
                <path d="M2 10H22" stroke="#1E1E1E" strokeWidth="2.5" />
                <circle
                  cx="17"
                  cy="16"
                  r="3"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                />
                <path
                  d="M17 14V18M15 16H19"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <span
                className={`text-decoration-none text-black ${isPrepaidCommissionOpen ? "open" : ""}`}
                onClick={togglePrepaidCommission}
                style={{ marginLeft: "15px", marginTop: "0px" }}
              >
                Prepaid Commission{" "}
                {isPrepaidCommissionOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isPrepaidCommissionOpen && (
                <ul
                  className={`submenu3 ${isPrepaidCommissionOpen ? "open" : ""}`}
                >
                  <li>
                    <Link
                      to="/PrepaidCommissionCreate"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Prepaid Commission Create/Update
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PrepaidCommissionDelete"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Prepaid Commission Delete
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PrepaidCommissionDownload"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Prepaid Commission Download
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PrepaidCommissionReport"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Prepaid Commission Report
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showPostpaidCommission && (
          <ul className={step1 === 202 ? "nav-item active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(202)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-1px",
              }}
            >
              <svg
                width="18"
                height="22"
                viewBox="0 0 24 24"
                className="delaer-icon"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V4C4 2.89543 4.89543 2 6 2Z"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 6H16"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M8 10H16"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M8 14H14"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M8 18H12"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M17 14L19 16L17 18"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 14L17 16L19 18"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.4"
                />
              </svg>

              <span
                className={`text-decoration-none text-black ${isPostpaidCommissionOpen ? "open" : ""}`}
                onClick={togglePostpaidCommission}
                style={{ marginLeft: "15px", marginTop: "0px" }}
              >
                Postpaid Commission{" "}
                {isPostpaidCommissionOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isPostpaidCommissionOpen && (
                <ul
                  className={`submenu3 ${isPostpaidCommissionOpen ? "open" : ""}`}
                >
                  <li>
                    <Link
                      to="/PostpaidCommissionCreate"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Postpaid Commission Create/Update
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PostpaidCommissionDelete"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Postpaid Commission Delete
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PostpaidCommissionDownload"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Postpaid Commission Download
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/PostpaidCommissionReport"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Postpaid Commission Report
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        {showLandlineCommission && (
          <ul className={step1 === 201 ? "nav-item active" : "nav-item "}>
            <li
              onClick={(e) => setStep1(201)}
              style={{
                marginTop: "15px",
                marginBottom: "12px",
                marginLeft: "-1px",
              }}
            >
              <svg
                width="18"
                height="22"
                viewBox="0 0 24 24"
                className="delaer-icon"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 16.92V20C22 21.1046 21.1046 22 20 22C10.6112 22 3 14.3888 3 5C3 3.89543 3.89543 3 5 3H8.08C9.18457 3 10.08 3.89543 10.08 5C10.08 6.09595 10.2112 7.16428 10.4626 8.19122C10.6018 8.74438 10.3938 9.33112 9.92893 9.79598L7.85355 11.8714C9.41538 15.0525 11.9475 17.5846 15.1286 19.1464L17.204 17.0711C17.6689 16.6062 18.2556 16.3982 18.8088 16.5374C19.8357 16.7888 20.904 16.92 22 16.92Z"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="17" cy="7" r="1.5" fill="#1E1E1E" />
                <circle cx="14" cy="4" r="1.5" fill="#1E1E1E" />
                <path
                  d="M17 10C18.6569 10 20 8.65685 20 7"
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <span
                className={`text-decoration-none text-black ${isLandlineCommissionOpen ? "open" : ""}`}
                onClick={toggleLandlineCommission}
                style={{ marginLeft: "15px", marginTop: "0px" }}
              >
                Landline Commission{" "}
                {isLandlineCommissionOpen ? (
                  <FontAwesomeIcon
                    icon={faCaretUp}
                    className="dropdownicon me-2"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className="dropdownicon me-2"
                  />
                )}
              </span>
              {isLandlineCommissionOpen && (
                <ul
                  className={`submenu3 ${isLandlineCommissionOpen ? "open" : ""}`}
                >
                  <li>
                    <Link
                      to="/LandlineCommissionCreate"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Landline Commission Create/Update
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/LandlineCommissionDelete"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Landline Commission Delete
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/LandlineCommissionDownload"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Landline Commission Download
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/LandlineCommissionReport"
                      className="text-decoration-none text-black"
                      style={{ marginLeft: "20px" }}
                    >
                      Landline Commission Report
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        )}

        <ul className={step1 === 11 ? "nav-item  active" : "nav-item "}>
          <li
            onClick={(e) => setStep1(11)}
            style={{
              marginTop: "15px",
              marginBottom: "10px",
              marginLeft: "-0px",
            }}
          >
            <svg
              width="17"
              height="22"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 26H4.66667C3.95942 26 3.28115 25.719 2.78105 25.219C2.28095 24.7189
 2 24.0406 2 23.3333V4.66667C2 3.95942 2.28095 3.28115 2.78105 2.78105C3.28115 2.28095
  3.95942 2 4.66667 2H10M19.3333 20.6667L26 14M26 14L19.3333 7.33333M26 14H10"
                stroke="#1E1E1E"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <span
              onClick={Logout}
              className="text-decoration-none     text-black"
              style={{ marginLeft: "15px" }}
            >
              Logout
            </span>
          </li>
        </ul>
        <li className="mt-5"></li>
      </ul>
    </nav>
  );
};

export default Sidebar;
