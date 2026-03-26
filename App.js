// import React from 'react';
// import { Link } from 'react-bootstrap-icons';
import { ScrollMenu, VisibilityContext } from 'react-horizontal-scrolling-menu';
import 'react-horizontal-scrolling-menu/dist/styles.css';
import React, { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AuthService from "./services/auth.service";
import { RiArrowDropDownFill, RiArrowDropDownLine, RiArrowDropLeftFill, RiArrowDropRightFill, RiArrowDropRightLine, RiLogoutBoxFill, RiLogoutBoxLine, RiLogoutBoxRFill, RiLogoutBoxRLine, RiDeviceFill, RiShareBoxFill, RiHonourLine } from "react-icons/ri";
// import BoardAdmin from "./component/board-admin.component";
// import BoardModerator from "./component/board-moderator.component";
import BoardUser from "./component/board-user.component";
import Home from "./component/home.component";
import Login from "./component/login.component";
// import Profile from "./component/profile.component";
import AddUser from "./component/AddUser";
import Register from "./component/register.component";
import EventBus from "./common/EventBus";
import Edit from "./component/Edit/Edit";
import Form from "./component/Form/form/Form";
import Create from "./component/Form/company/Create";
import ComEdit from "./component/Form/company/ComEdit";
// import List from "./component/Form/company/List";
import LoanList from "./component/Loan/LoanList";
import LoanApp from "./component/Loan/LoanApp";
import View from "./component/Loan/View";
import Edit1 from "./component/Loan/Edit1";
import LoanCal from "./component/Loan/LoanCal";
import Ledgerindex from "./component/Ledger/Ledgerindex";
import Ledger from "./component/Ledger/Ledger";
import LedgerEdit from "./component/Ledger/LedgerEdit";
import Setpindex from "./component/loansetp/Setpindex";
import Grantedindex from "./component/Granted/Grantedindex";
import LoanGranted from "./component/Granted/LoanGranted";
import GrantedEdit from "./component/Granted/GrantedEdit";
import Recovery from "./component/Recovery/Recovery";
import Receipt from "./component/Receipt/Receipt";
import BulkUpload from "./component/Bulk/BulkUpload";
import Index from "./component/Bulk/Index";
import ExcelIndex from "./component/Bulk/ExcelIndex";
import LoanClosing from "./component/Recovery/LoanClosing";
import Report from "./component/Recovery/Report";
import LoanStep from "./component/loansetp/LoanStep";
import SetpEdit from "./component/loansetp/SetpEdit";
import Receiptindex from "./component/Receipt/Receiptindex";
import ReceiptEdit from "./component/Receipt/ReceiptEdit";
import BulkEdit from "./component/Bulk/BulkEdit";
import CustomerIndex from "./component/Customer/CustomerIndex";
import CustomerCreate from "./component/Customer/CustomerCreate";
import MinIndex from "./component/Min/MinIndex";
import MinCreate from "./component/Min/MinCreate";
import MaxIndex from "./component/Max/MaxIndex";
import MaxCreate from "./component/Max/MaxCreate";
import LedgerOneIndex from "./component/LedgerOne/LedgerOneIndex";
import LedgerOneCreate from "./component/LedgerOne/LedgerOneCreate";
import LoanSetupIndex from "./component/LoanSetup/LoanSetupIndex";
import LoanSetupCreate from "./component/LoanSetup/LoanSetupCreate";
import LoanAppIndex from "./component/LoanApp/LoanAppIndex";
import LoanAppCreate from "./component/LoanApp/LoanAppCreate";
import LoanGrantedIndex from "./component/LoanGranted/LoanGrantedIndex";
import LoanGrantedCreate from "./component/LoanGranted/LoanGrantedCreate";
import LoanGrantedView from "./component/LoanGranted/LoanGrantedView";
import { Dropdown, DropdownButton, Stack } from "react-bootstrap";
import LoanAppView from "./component/LoanApp/LoanAppView";
import ReceiptOneIndex from "./component/ReceiptOne/ReceiptOneIndex";
import ReceiptOneCreate from "./component/ReceiptOne/ReceiptOneCreate";
import Listone from "./component/ListOne/ListOne";
import ReportIndex from "./component/Report/ReportIndex"
import ReportCreate from "./component/Report/ReportCreate";
import CustomerView from "./component/Customer/CustomerView";
import LedgerOneView from "./component/LedgerOne/LedgerOneView";
import LoansetupView from "./component/LoanSetup/LoansetupView";
import ReceiptOneView from "./component/ReceiptOne/ReceiptOneView";
import SValidIndex from "./component/SValidation/SValidIndex";
import SValidCreate from "./component/SValidation/SValidCreate";
import LoanAppEdit from "./component/LoanApp/LoanAppEdit";
import LAReportIndex from "./component/LAReport/LAReportIndex";
import LaMasterReport from "./component/LAReport/Laall";
import CustomerEdit from "./component/Customer/CustomerEdit";
import { PersonFill, HouseDoorFill, MoonFill, FullscreenExit, BellFill, GearFill, ChatFill, EnvelopeFill, CartFill, CloudUploadFill, BookmarkFill, Clipboard2Fill, Mouse3Fill, FileEarmarkTextFill, GridFill, ShieldFillCheck, Server, PenFill, PersonPlusFill, Exclude, CurrencyRupee, Box2Fill, BoxArrowDownLeft, BoxArrowInDown, BoxArrowInUp, TagFill, HandIndexThumbFill, ShareFill } from 'react-bootstrap-icons';
import RecovIndex from "./component/RecUpload/Recov/RecovIndex";
import RecovCreate from "./component/RecUpload/Recov/RecovCreate";
import RecovView from "./component/RecUpload/Recov/RecovView";
import RecPostIndex from "./component/RecUpload/RecPost/RecPostIndex";
import RecPostCreate from "./component/RecUpload/RecPost/RecPostCreate";
import RecPostView from "./component/RecUpload/RecPost/RecPostView";
import RecPostViewTwo from "./component/RecUpload/RecPost/RecPostViewTwo";
import LgReportindex from "./component/Report/LgReport/LgReportindex";
import ShareAcIndex from "./component/Share/ShareAc/ShareAcIndex";
import ShareAcCreate from "./component/Share/ShareAc/ShareAcCreate";
import ShareAcView from "./component/Share/ShareAc/ShareAcView";
import CmtdAcIndex from "./component/Cmtd/CmtdAc/CmtdAcIndex";
import CmtdAcCreate from "./component/Cmtd/CmtdAc/CmtdAcCreate";
import CmtdAcView from "./component/Cmtd/CmtdAc/CmtdAcView";
import EmiRestIndex from "./component/EmiRestucture/EmiRestIndex";
import BoothIndex from "./component/Election/Booth/BoothIndex";
import ConsistIndex from "./component/Election/Consistuency/ConsistIndex";
import AsignConsIndex from "./component/Election/AsignConst/AsignConsIndex";
import AsignBoothIndex from "./component/Election/AsignBooth/AsignBoothIndex";
import AsignConsCreate from "./component/Election/AsignConst/AsignConsCreate";
import ConsisCreate from "./component/Election/Consistuency/ConsisCreate";
import BoothCreate from "./component/Election/Booth/BoothCreate";
import AsignBoothCreate from "./component/Election/AsignBooth/AsignBoothCreate";
import AsignConsView from "./component/Election/AsignConst/AsignConsView";
import AsignConsEdit from "./component/Election/AsignConst/AsignConsEdit";
import AsignBoothEdit from "./component/Election/AsignBooth/AsignBoothEdit";
import AsignBoothView from "./component/Election/AsignBooth/AsignBoothView";
import VoterIndex from "./component/Election/VoterList/VoterIndex";
import AsignConstCustIndex from "./component/Election/AsignConstCustomer/AsignConstCustIndex";
import AsignBoothCustIndex from "./component/Election/AsignBoothCustomer/AsignBoothCustIndex";
import LgReportIndexOne from "./component/Report/LgReport/LgReportIndexone";
import AppEntryIndex from './component/CashAward/AppEntry/AppEntryIndex';
import AppEntryCreate from './component/CashAward/AppEntry/AppEntryCreate';
import CertiIndex from './component/CashAward/Certification/CertiIndex';
import SuspenseClearanceReportDetail from './component/Report/SuspenseClearance/SuspenseClearanceReport'
import { MdElectricMoped, MdOutlineWhereToVote } from 'react-icons/md';
import { AiOutlineMedicineBox } from 'react-icons/ai';

import { HiCurrencyRupee } from "react-icons/hi";
// import { FaRupeeSign } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";

import { SiElectronbuilder, SiShanghaimetro } from "react-icons/si";
import PaymentIndex from './component/CashAward/Payments/PaymentIndex';
import AppEntryView from './component/CashAward/AppEntry/AppEntryView';
import AppEntryEdit from './component/CashAward/AppEntry/AppEntryEdit';
import CertifiedIndex from './component/CashAward/CertifiedIndex/CertifiedIndex';
import UncertifiedIndex from './component/CashAward/UncertifiedIndex/UncertifiedIndex';
import { FiShare, FiShare2 } from 'react-icons/fi';
import LacertifiedIndex from './component/Loanmodule/LACertified/LacertifiedIndex';
import LaCertifiedCreate from './component/Loanmodule/LACertified/LaCertifiedCreate';
import CmtdReIndex from './component/Report/CmtdReport/CmtdReIndex';
import CmtdPostDepIndex from './component/Report/CmtdPostDepo/CmtdPostDepIndex';
import CmtdDepoCheck from './component/Report/CmtdPostDepo/CmtdDepoCheck';
import LedgerDateWise from './component/Report/ledger/LedgerDateWise';
import PostSheetIndex from './component/RecUpload/PostSheet/PostSheetIndex';
import PostSheetView from './component/RecUpload/PostSheet/PostSheetView';
import SuspenseSheetIndex from './component/RecUpload/SuspenseSheet/SuspenseSheetIndex';
import SuspenseSheetView from './component/RecUpload/SuspenseSheet/SuspenseSheetView';
import TrialBalance from './component/Report/TBalance/TrialBalance';
import LcIndex from './component/LoanCircular/LcIndex';
import LcCreate from './component/LoanCircular/LcCreate';
import LcView from './component/LoanCircular/LcView';
import AsignBoothCustomerIndex from './component/Election/AsignBoothCustomer/AsignBoothCustomerIndex';
import LoanCertifyIndex from './component/LoanCertify/LoanCertifyIndex';
import LoanCertifyCreate from './component/LoanCertify/LoanCertifyCreate';
import LoanCertifyView from './component/LoanCertify/LoanCertifyView';
import SuretyRIndex from './component/SuretyReplace/SuretyRIndex';
import SuretyREdit from './component/SuretyReplace/SuretyREdit';
import ExcessRIndex from './component/ExcessRefund/ExcessRIndex';
import ExcessRCreate from './component/ExcessRefund/ExcessRCreate';
import SuretyReplace from './component/SuretyReplace/SuretyReplace';
import Refundentryindex from './component/Refundentry/Refundentryindex';
import RefundEntryCreate from './component/Refundentry/RefundEntryCreate';
import CustomerMasterEdit from './component/Customer/CustomerMasterEdit';
import ExcessRView from './component/ExcessRefund/ExcessRView';
import RefundEntryView from './component/Refundentry/RefundEntryView';
import PaymentVoucherIndex from './component/Voucher/Payments/PaymentVoucherIndex';
import PaymentVoucherCreate from './component/Voucher/Payments/PaymentVoucherCreate';
import ReceiptVIndex from './component/Voucher/Receipt/ReceiptVIndex';
import ReceiptVCreate from './component/Voucher/Receipt/ReceiptVCreate';
import PaymentVoucherView from './component/Voucher/Payments/PaymentVoucherView';
import JournalVIndex from './component/Voucher/JournalVoucher/JournalVIndex';
import JournalVCreate from './component/Voucher/JournalVoucher/JournalVCreate';
import JournalVView from './component/Voucher/JournalVoucher/JournalVView';
import ReceiptVView from './component/Voucher/Receipt/ReceiptVView';
import ShareDividentIndex from './component/Share/ShareDivident/ShareDividentIndex';
import LoanAppCal from './component/LoanApp/calculator/LoanAppCal';
import InterestCal from './component/LoanApp/InterestCalculator/InterestCal';
import LoanAppUpload from './component/TempmigrateData/LoanAppUpload';
import LoanGrandMigrationupload from './component/TempmigrateData/LoanGrandMigrationupload';
import LgReportMaste from './component/Report/LgReportMaster';
import NeftMasterReport from './component/Report/NeftmasterReport';
import NewLoanAppIndex from './component/NewLoan/NewloanApp/NewLoanAppIndex';
import NewLoanAppCreate from './component/NewLoan/NewloanApp/NewLoanAppCreate';
import OpeningLoanMigration from './component/TempmigrateData/OpeningLoanMigration';
import LedgerOneEdit from './component/LedgerOne/LedgerOneEdit';
import LoanCBEntryIndex from './component/Loan/LoanCBEntry/LoanCBEntryIndex';
import LoanCBEntryCreate from './component/Loan/LoanCBEntry/LoanCBEntryCreate';
import LoanGrantPrintview from './component/LoanGranted/LoanGrantPrintview';
import ShareAcPrintView from './component/Share/ShareAc/ShareAcPrintView';
import AdsDataEntryIndex from './component/Loan/ADSDataEntry/AdsDataEntryIndex';
import ADSDataEntryCreate from './component/Loan/ADSDataEntry/ADSDataEntryCreate';
import ShareAcMigration from './component/TempmigrateData/ShareAcMigration';
import LoanCertifyReport from './component/Report/LoanCertifyReport';
import LgPrintReport from './component/Report/LgPrintReport';
import SuretyRCreate from './component/SuretyReplace/SuretyRCreate';
import EmiRestructureMainIndex from './component/EmiRestucture/EmiRestructureMainIndex';
import FromBalanceQuery from './component/Report/FromBalanceQuery';
import LoanCBEntryView from './component/Loan/LoanCBEntry/LoanCBEntryView';
import LaOverDueReport from './component/Report/LAOverDue/LaOverDueReport';
import DefaultLoanOnly from './component/Report/LAOverDue/DefaultLoanOnly';
import LedgerStatement from './component/Ledger/LedgerStatement/LedgerStatement';
import ReceiptReconciliation from './component/Voucher/Receipt/ReceiptReconciliation';
import PaymentReconciliation from './component/Voucher/Payments/PaymentReconciliation';
import AdsDataEntryView from './component/Loan/ADSDataEntry/AdsDataEntryView';
import FullBalanceQuery from './component/Report/FullBalanceQuery';
import LaAppQueryIndex from './component/Report/LaApplicationQuery/LaAppQueryIndex';
import LaCancelreport from './component/Report/LaCancelreport';
import RecPostViewEdit from './component/RecUpload/RecPost/RecPostViewEdit';
import AdmFee from './component/Report/LgReport/AdmFee';
import SuspenseSheetReport from './component/Report/RecoveryUpd/SuspenseSheetReport';
import PostSheetReport from './component/Report/RecoveryUpd/PostSheetReport';
import ShareCertificateReport from './component/Report/ShareReport/ShareCertificateReport';
import LaEnquiryReport from './component/Report/LaEnquiryReport';
import ShareTranDatamigrate from './component/TempmigrateData/ShareTranDatamigrate';
import LgStatusUpdate from './component/TempmigrateData/LgStatusUpdate';
import JlInIndex from './component/Jl/JlInIndex';
import JlCreate from './component/Jl/JlCreate';
import Cmtddupliindex from './component/RecUpload/Cmtd/CmtdDupli/Cmtddupliindex';
import CmtdDupliCreate from './component/RecUpload/Cmtd/CmtdDupli/CmtdDupliCreate';
import CmtdPostSheetIndex from './component/RecUpload/CmtdPermSheet/CmtdPostSheet/CmtdPostSheetIndex';
import CmtdSusSheetIndex from './component/RecUpload/CmtdPermSheet/CmtdPostSheet/CmtdSusSheetIndex';
import ShareIncreIndex from './component/Share/ShareIncre/ShareIncreIndex';
import JlOutIndex from './component/Jl/JlOut/JlOutIndex';
import JlOutCreate from './component/Jl/JlOut/JlOutCreate';
import JlInJvIndex from './component/Jl/JlInJv/JlInJvIndex';
import JlInView from './component/Jl/JlInView';
import JailInJvMainIndex from './component/Jl/JlInJv/JailInJvMainIndex';
import JlOutShare from './component/Jl/JlOut/JlOutShare';
import JlOutCmtd from './component/Jl/JlOut/JlOutCmtd';
import JvTransInReg from './component/Report/JailInReport/JvTransInReg';
import JvTransOutreg from './component/Report/JvOutReport/JvTransOutreg';
import JlOutView from './component/Jl/JlOut/JlOutView';
import JvTransOutLoanRep from './component/Report/JvOutReport/JvTransOutLoanRep';
import JvTransOutCmtdRepo from './component/Report/JvOutReport/JvTransOutCmtdRepo';
import RefundDataEntryIndex from './component/SrS/RefunddataEntry/RefundDataEntryIndex';
import RefundDataEntryCreate from './component/SrS/RefunddataEntry/RefundDataEntryCreate';
import RefundDataEntryView from './component/SrS/RefunddataEntry/RefundDataEntryView';
import DepoTypeIndex from './component/DepoSetup/DepoType/DepoTypeIndex';
import DepoTypeCreate from './component/DepoSetup/DepoType/DepoTypeCreate';
import DepoSchemeIndex from './component/DepoSetup/DepoScheme/DepoSchemeIndex';
import DepoSchemeCreate from './component/DepoSetup/DepoScheme/DepoSchemeCreate';
import InterestRateIndex from './component/DepoSetup/InterestRate/InterestRateIndex';
import InterestRateCreate from './component/DepoSetup/InterestRate/InterestRateCreate';
import ChequeSerNoIndex from './component/DepoSetup/ChequeSerNo/ChequeSerNoIndex';
import ChequeSerNoCreate from './component/DepoSetup/ChequeSerNo/ChequeSerNoCreate';
import DepoAppIndex from './component/DepositeApp/DepoAppIndex';
import DepoAppCreate from './component/DepositeApp/DepoAppCreate';
import CmtdInterestIndex from './component/Cmtd/CmtdInterest/CmtdInterestIndex';
import PiCheckReport from './component/Report/PICheck/PiCheckReport';
import FinaldataEntryIndex from './component/SrS/FinaldataEntry/FinaldataEntryIndex';
import CustReport from './component/Report/CustReport/CustReport';
import CmtdBalQueryIndex from './component/Cmtd/CmtdBalQuery/CmtdBalQueryIndex';
import ShareBalQueIndex from './component/Share/ShareBalQue/ShareBalQueIndex';
import MisRefundReg from './component/Report/ExcessRefundreport/MisRefundReg';
import RefundVoucher from './component/Report/ExcessRefundreport/RefundVoucher';
import SusClearEntryIndex from './component/Suspense/SusClearEntry/SusClearEntryIndex';
import SusClearEntryCreate from './component/Suspense/SusClearEntry/SusClearEntryCreate';
import PasRefundIndex from './component/PasRefund/PasRefundIndex';
import PasRefundCreate from './component/PasRefund/PasRefundCreate';
import CmtdSusSheetView from './component/RecUpload/CmtdPermSheet/CmtdPostSheet/CmtdSusSheetView';
import PasReportIndex from './component/Report/PasReport/PasReport/PasReportIndex';
import OutloanBalQuery from './component/Loan/outLoanQuery/OutloanBalQuery';
import FinalDataEntryView from './component/SrS/FinaldataEntry/FinalDataEntryView';
import LaEnquiryPrint from './component/Report/LaEnquiryPrint';
import LaCancelPrint from './component/Report/LaCancelPrint';
import LscListDateWise from './component/Report/LscReport/LscListDateWise';
import LscListDateWisePrint from './component/Report/LscReport/LscListDateWisePrint';
import LoanCircularRepoIndex from './component/Report/LoanCircularReport/LoanCircularRepoIndex';
import LaAnalysRepoIndex from './component/Report/LoanAnalysisRepo/LaAnalysRepoIndex';
import PendingLaList from './component/Report/PendingLa/PendingLaList';
import LoanAnalysisPrint from './component/Report/LoanAnalysisRepo/LoanAnalysisPrint';
import PendingLaListPrint from './component/Report/PendingLa/PendingLaListPrint';
import SrsDataEntryList from './component/SrS/FinaldataEntry/SrsDataEntryList';
import CmtdInterestTool from './component/Tool/CmtdInterestTool';
import OnRefRegReport from './component/Report/SrsReport/OnRefRgReport/OnRefRegReport';
import OnRefRegReportPrint from './component/Report/SrsReport/OnRefRgReport/OnRefRegReportPrint';
import PendingRefundApp from './component/Report/SrsReport/PendRefReport/PendingRefundApp';
import PendRefundAppPrint from './component/Report/SrsReport/PendRefReport/PendRefundAppPrint';
import RefVouReportAc from './component/Report/SrsReport/RefundVoucher/RefVouReportAc';
import RefundForLetter from './component/Report/SrsReport/RefundForwording/RefundForLetter';
import OnCcRegRepoPrint from './component/Report/SrsReport/CCRegister/OnCcRegRepoPrint';
import OnCcRegreport from './component/Report/SrsReport/CCRegister/OnCcRegreport';
import CcVoucherRepo from './component/Report/SrsReport/CCVoucher/CcVoucherRepo';
import RefundAppReg from './component/Report/SrsReport/RefundAppReg/RefundAppReg';
import RefundAppRegPrint from './component/Report/SrsReport/RefundAppReg/RefundAppRegPrint';
import MemberHListIndex from './component/Report/SrsReport/MemHonAward/MemberHListIndex';
import RLHIndex from './component/Report/SrsReport/RLHReport/RLHIndex';
import CCLetterAcwise from './component/Report/SrsReport/CCLetter/CCLetterAcwise';
import NeftFileConIndex from './component/Report/SrsReport/NeftFileCon/NeftFileConIndex';
import FinalRefNeftLIndex from './component/Report/SrsReport/FinalRefNeftL/FinalRefNeftLIndex';
import NeftRefFLettIndex from './component/Report/SrsReport/NeftRefundFileLetter/NeftRefFLettIndex';
import RLHReportPrint from './component/Report/SrsReport/RLHReport/RLHReportPrint';
import NeftFileConPrint from './component/Report/SrsReport/NeftFileCon/NeftFileConPrint';
import MemberHListPrint from './component/Report/SrsReport/MemHonAward/MemberHListPrint';
import FinalRefNeftLPrint from './component/Report/SrsReport/FinalRefNeftL/FinalRefNeftLPrint';
import SavingAcMasterIndex from './component/SdFd/SavingAcMaster/SavingAcMasterIndex';
import SavingAcMasterCreate from './component/SdFd/SavingAcMaster/SavingAcMasterCreate';
import SavingAcMasterView from './component/SdFd/SavingAcMaster/SavingAcMasterView';
import SavingAcMasterEdit from './component/SdFd/SavingAcMaster/SavingAcMasterEdit';
import SdBalanceQueryIndex from './component/Deposite/SdBalanceQuery/SdBalanceQueryIndex';
import SdWithIndex from './component/Deposite/SdWithdrowals/SdWithIndex';

// import SdInterestCreate from './component/Deposite/SdBalanceQuery/SdInterest';
import SdWithCreate from './component/Deposite/SdWithdrowals/SdWithCreate';
import SdWithView from './component/Deposite/SdWithdrowals/SdWithView';
import InterestSdIndex from './component/Deposite/InterestSD/InterestSdIndex';
import MonthlyInClosing from './component/Deposite/InterestSD/MonthlyInClosing';
import SdOpenAcList from './component/Report/SdReport/OpenAcList/SdOpenAcList';
import SdOpenAcListPrint from './component/Report/SdReport/OpenAcList/SdOpenAcListPrint';
import SdCloseAcList from './component/Report/SdReport/CloseAcList/SdCloseAcList';
import SdCloseAcListPrint from './component/Report/SdReport/CloseAcList/SdCloseAcListPrint';
import SdAcLive from './component/Report/SdReport/SdAcLive/SdAcLive';
import SdAcLivePrint from './component/Report/SdReport/SdAcLive/SdAcLivePrint';
import DayBookSumWd from './component/Report/SdReport/DayBookSumWd/DayBookSumWd';
import DayBookSumWdPrint from './component/Report/SdReport/DayBookSumWd/DayBookSumWdPrint';
import AcStateAcwise from './component/Report/SdReport/AcStateAcWise/AcStateAcwise';
import SdAcSummary from './component/Report/SdReport/SdAcSumm/SdAcSummary';
import SdAcSummaryPrint from './component/Report/SdReport/SdAcSumm/SdAcSummaryPrint';
import SdAcDebitBal from './component/Report/SdReport/SdDrBal/SdAcDebitBal';
import SdAcDrBalPrint from './component/Report/SdReport/SdDrBal/SdAcDrBalPrint';
import SdIntList from './component/Report/SdReport/SdIntList/SdIntList';
import SdIntListPrint from './component/Report/SdReport/SdIntList/SdIntListPrint';
// import InterestSdIndex from './component/Deposite/InterestSD/InterestSdIndex'
// import PendingRefundApp from './component/Report/ShareReport/PendingRefundApp'
import LaPreprocessingReport from "./component/LAReport/LaPreprocessing";
import LscReport from "./component/LAReport/LscReport";
import LgBankSummary from './component/Report/LgReport/LgBankSummary';
import LgSummary from './component/Report/LgReport/LgSummary';
import StampDuty from './component/Report/LgReport/StampDuty';
import AdditionalShareSummary from './component/Report/ShareReport/AdditionalShareSummary';
import AdditionalShareReport from './component/Report/ShareReport/AdditionalShareReport';
import NeftListLoan from './component/Report/NeftListLoan';
import ChequeListLoan from './component/Report/ChequeListLoan';
import JailInShareReg from './component/Report/JailInReport/JailInShareReg';
import JvTransOutShareReg from './component/Report/JvOutReport/JvTransOutShareReg';
import JailInShareRegPrint from './component/Report/JailInReport/JailInShareRegPrint';
import JvTransOutShareRegPrint from './component/Report/JvOutReport/JvTransOutShareRegPrint';
import LscReportPrint from './component/LAReport/LscReportPrint';
import LaPreProcessPrint from './component/LAReport/LaPreProcessPrint';
import GlAcJvSummary from './component/Report/JvOutReport/GlAcJvSummary';
import JvMasterReport from './component/Report/VoucherReport/JvMasterReport/JvMasterReport';
import JvSummary from './component/Report/VoucherReport/JvSummary/JvSummary';
import JvSummaryPrint from './component/Report/VoucherReport/JvSummary/JvSummaryPrint';
import RecPayReportIndex from './component/Report/RecPayReport/RecPayReportIndex';
import PaymentRegisterR from './component/Report/RecPayReport/PaymentRegisterR';
import CheckBookIndex from './component/CheckBook/CheckBookIndex';
import ChequeBookCreate from './component/CheckBook/ChequeBookCreate';
import ChequeBookView from './component/CheckBook/ChequeBookView';
import ExcessRefundVoucher from './component/Report/ExcessRefundreport/ExcessRefundVoucher';
import ExRefForLetAcWise from './component/Report/ExcessRefundreport/ExRefForLetAcWise';
import ExRefNeftCon from './component/Report/ExcessRefundreport/ExRefNeftCon';
import ExcessRefundNeftList from './component/Report/ExcessRefundreport/ExcessRefundNeftList';
import PasRefundNeftLCon from './component/Report/PasReport/PasReportNeftLCon/PasRefundNeftLCon';
import AdsRegisterReport from './component/Report/AdsReport/AdsRegisterReport';
import AdsAdviceReport from './component/Report/AdsReport/AdsAdviceReport';
import PasRefundNeftList from './component/Report/PasReport/PasRefundList/PasRefundNeftList';
import PasRecFromSurety from './component/Report/PasReport/PasRecFromSurety';
import PasAmtRecFromSurety from './component/Report/PasReport/PasAmtRecFromSurety';
import PasRefundRegDateW from './component/Report/PasReport/PasRefundRegDateW';
import LaMasterPrint from './component/LAReport/LaMasterPrint';
import ReportRemittence from './component/Report/RecoveryUpd/ReportRemittence';
import ExRefAppReg from './component/Report/ExcessRefundreport/ExessRefundreg/ExRefAppReg';
import ExRefAppRegPrint from './component/Report/ExcessRefundreport/ExessRefundreg/ExRefAppRegPrint';
import PasRefForLetAcW from './component/Report/PasReport/PasRefForLetAcW';
import SuspenseCleRegCN from './component/Report/SuspenseClearance/SuspenseCleRegCN';
import SuspenseClearByJv from './component/Report/SuspenseClearance/SuspenseClearByJv';
import SuspenseBalanceReport from './component/Report/SuspenseClearance/SuspenseBalanceReport';
import PasRefundFileLetter from './component/Report/PasReport/PasRefundFileLetter';
import SuspenseYearWiseBU from './component/Report/SuspenseClearance/SuspenseYearWiseBU';
import SuspenseClearenceNeftList from './component/Report/SuspenseClearance/SuspenseClearenceNeftList';
import SuspenseClearNeftListCon from './component/Report/SuspenseClearance/SuspenseClearNeftListCon';
import SusClearFileLetter from './component/Report/SuspenseClearance/SusClearFileLetter';
import RemitterReport from './component/Report/RemitterReport/RemitterReport';
import ExcessRefundFileLet from './component/Report/ExcessRefundreport/ExcessRefundFileLet';
import PaspenListReport from './component/Report/PasReport/PaspenListReport';
import LoanGrantNeftList from './component/Report/LgReport/LoanGrantNeftList';
import LoanGrantNeftListConv from './component/Report/LgReport/LoanGrantNeftListConv';
import LoanGrantFileLetter from './component/Report/LgReport/LoanGrantFileLetter';
import DReceiptDateWise from './component/Report/LgReport/DReceiptDateWise';
import LoanIntReportDw from './component/Report/LgReport/LoanIntReportDw';
import CbLoanGrantedReg from './component/Report/CBEntryReport/CbLoanGrantedReg';
import SuretyDetailsIndex from './component/Loan/SuretyDetails/SuretyDetailsIndex';
import LoanAnticipateDetails from './component/Report/LgReport/LoanAnticipateDetails';
import SrsCCStatusReport from './component/Report/SrsReport/SrsCCStatusReport';
import FullLoanBalanceReport from './component/Report/LgReport/FullLoanBalanceReport';
import SDNeftFileConv from './component/Report/SdReport/SDNeftFileConv';
import SDNeftList from './component/Report/SdReport/SDNeftList';
import SdNeftFileLetter from './component/Report/SdReport/SdNeftFileLetter';
import DivFileUpldIndex from './component/Dividend/DivFileUpld/DivFileUpldIndex';
import DividendMaster from './component/Dividend/DividendMaster';
import DividendMasterIndex from './component/Dividend/DivFileUpld/DividendMasterIndex';
import DividendNeftlist from './component/Report/Dividendreport/DividendNeftlist';
import DividendNeftConv from './component/Report/Dividendreport/DividendNeftConv';
import DividendFileLetter from './component/Report/Dividendreport/DividendFileLetter';
import DividendStatusQuery from './component/Report/Dividendreport/DividendStatusQuery';
import CmtdRegisterReport from './component/Report/CmtdReport/CmtdRegisterReport';
import WelfareGrantAppEnt from './component/WelfareGrant/WelFareGrantAppEnt/WelfareGrantAppEnt';
import WelfareGrantAppEntView from './component/WelfareGrant/WelFareGrantAppEnt/WelfareGrantAppEntView';
import WelFareMasterAmtIndex from './component/WelfareGrant/WelfareMasterAmount/WelFareMasterAmtIndex';
import WelfareMasterAmtCreate from './component/WelfareGrant/WelfareMasterAmount/WelfareMasterAmtCreate';
import WelfareAppEnt from './component/Report/WelfareReport/WelfareAppEnt';
import WelfarePayAppEntry from './component/WelfareGrant/WelfarePayment/WelfarePayAppEntry';
import WaiverOfLoan from './component/Report/WelfareReport/WaiverOfLoan';
import SDJlOutEntryCreate from './component/SdFd/SDJlOutDataEntry/SDJlOutEntryCreate';
import SdJlOutDataEntryIndex from './component/SdFd/SDJlOutDataEntry/SdJlOutDataEntryIndex';
import SdjlOutDataEntryView from './component/SdFd/SDJlOutDataEntry/SdjlOutDataEntryView';
import SdjlInIndex from './component/SdFd/SdJLInDataEntry/SdjlInIndex';
import SdjlInCreate from './component/SdFd/SdJLInDataEntry/SdjlInCreate';
import SdJlInView from './component/SdFd/SdJLInDataEntry/SdJlInView';
import SdJlInJvPass from './component/SdFd/SdJLInDataEntry/SdJlInJvPass';
import SdJlInreport from './component/Report/SdReport/SdJlInreport';
import SdJlOutReport from './component/Report/SdReport/SdJlOutReport';
import SdIdleIndex from './component/SdFd/SdIdle/SdIdleIndex';
import SdClearenceCreate from './component/SdFd/SdClearence/SdClearenceCreate';
import SdClearenceIndex from './component/SdFd/SdClearence/SdClearenceIndex';
import SdIdleClearReport from './component/Report/SdReport/SdIdleClearReport';
import SdIdleNeftList from './component/Report/SdReport/SdIdleNeftList';
import SdIdleNeftConversion from './component/Report/SdReport/SdIdleNeftConversion';
import SdIdleNeftFileLetter from './component/Report/SdReport/SdIdleNeftFileLetter';
import SdIdleBalanceReport from './component/Report/SdReport/SdIdleBalanceReport';
import PaymentVoucherReport from './component/Report/VoucherReport/PaymentVoucherReport';
import ReceiptVoucherReport from './component/Report/VoucherReport/ReceiptVoucherReport';
import JvVoucherReport from './component/Report/VoucherReport/JvVoucherReport';
import WelfareGrantEntryList from './component/WelfareGrant/WelfarePayment/WelfareGrantEntryList';
import WelfarepayListTable from './component/WelfareGrant/WelfarePayment/WelfarepayListTable';
import WelfarePaymentApproval from './component/WelfareGrant/WelfarePayment/WelfarePaymentApproval';
import WelfarePaymentRegReport from './component/Report/WelfareReport/WelfarePaymentRegReport';
import WelfarePaymentSummary from './component/Report/WelfareReport/WelfarePaymentSummary';
import CashAwardAppPendList from './component/Report/CashAwardReport/CashAwardAppPendList';
import WelfareNeftList from './component/Report/WelfareReport/WelfareNeftList';
import WelfareNeftFileCon from './component/Report/WelfareReport/WelfareNeftFileCon';
import WelfareFileLetter from './component/Report/WelfareReport/WelfareFileLetter';
import CertifirdIndexTable from './component/CashAward/CertifiedIndex/CertifirdIndexTable';
import CertifiedIndexView from './component/CashAward/CertifiedIndex/CertifiedIndexView';
import DepositeIntCal from './component/Deposite/DepoIntCal/DepositeIntCal';
import SchemeMastCreate from './component/Deposite/SchemeMaster/SchemeMastCreate';
import SchemeMasterIndex from './component/Deposite/SchemeMaster/SchemeMasterIndex';
import SchemeMasterView from './component/Deposite/SchemeMaster/SchemeMasterView';
import DepoRecEntryIndex from './component/Deposite/DepoRecEntry/DepoRecEntryIndex';
import DepoRecEntryCreate from './component/Deposite/DepoRecEntry/DepoRecEntryCreate';
import DepoRecEntryView from './component/Deposite/DepoRecEntry/DepoRecEntryView';
import DepoRecAppRegList from './component/Deposite/DepoRecAppReg/DepoRecAppRegList';
import FdWithDrawalView from './component/Deposite/FdWithDrawal/FdWithDrawalView';
import TransFromSdLbs from './component/Deposite/TransFromSdLbs/TransFromSdLbs';
import FdPreMatWithCreate from './component/Deposite/FdPreMatureWith/FdPreMatWithCreate';
import DepoRenealCreate from './component/Deposite/DepoRecRenEntry/DepoRenealCreate';
import IntAccTfdprindds from './component/Deposite/IntAccTfdprindds';
import DepositWithStartEnd from './component/Deposite/DepositWithdApprov/DepositWithStartEnd';
import DWApprovalTable from './component/Deposite/DepositWithdApprov/DWApprovalTable';
import DepositApprovalView from './component/Deposite/DepositWithdApprov/DepositApprovalView';
import MipYearEnd from './component/Deposite/MIP/MipYearEnd';
import DepositRenewalCreate from './component/Deposite/DepositRenewal/DepositRenewalCreate';
import JlInReceiptDataEntry from './component/Deposite/DepoJlIn/JlInReceiptDataEntry';
import DepoJlInApvInd from './component/Deposite/DepoJlInApprov/DepoJlInApvInd';
import DepoJlInApvTable from './component/Deposite/DepoJlInApprov/DepoJlInApvTable';
import DepoJlInView from './component/Deposite/DepoJlInApprov/DepoJlInView';
import DepoJlOutCreate from './component/Deposite/DepoJlOut/DepoJlOutCreate';
import DepoJlOutIndex from './component/Deposite/DepoJlOutApprov/DepoJlOutIndex';
import DepoJlOutTable from './component/Deposite/DepoJlOutApprov/DepoJlOutTable';
import DepoJlOutView from './component/Deposite/DepoJlOutApprov/DepoJlOutView';
import TdsCalIndex from './component/Tds/TdsCal/TdsCalIndex';
import StatementOfAc from './component/Report/SdReport/StatementOfAc/StatementOfAc';
import DepoRecAppRegView from './component/Deposite/DepoRecAppReg/DepoRecAppRegView';
import FdWithCreate from './component/Deposite/FdWithDrawal/FdWithCreate';
import TransFromSdRd from './component/Deposite/TransFromSdRd/TransFromSdRd';
import DepoVouDateWise from './component/Report/DepositVouchers/DepoVouDateWise';
import YearWiseDivSum from './component/Report/Dividendreport/YearWiseDivSum';
import DividendRecoStatement from './component/Report/Dividendreport/DividendRecoStatement';
import DividendRegister from './component/Report/Dividendreport/DividendRegister';
import ReceiptReconView from './component/Voucher/Receipt/ReceiptReconView';
import CashAwSchollarshipReport from './component/Report/CashAwardReport/CashAwSchollarshipReport';
import CashAwSchPendingRec from './component/Report/CashAwardReport/CashAwSchPendingRec';
import CashAwScholCertReport from './component/Report/CashAwardReport/CashAwScholCertReport';
import CashAwardCertifyreport from './component/Report/CashAwardReport/CashAwardCertifyreport';
import CashAwCateSummary from './component/Report/CashAwardReport/CashAwCateSummary';
import DepoLiveReport from './component/Report/DepositReport/DepoLiveReport';
import JlInProformaReport from './component/Report/JailInReport/JlInProformaReport';
import DepoWithdReg from './component/Report/DepositReport/DepoWithdReg';
import ExRecLNCAcDataEncre from './component/ExRecLNCAc/ExRecLNCAcDataEncre';
import ExRecLNCAcList from './component/ExRecLNCAc/ExRecLNCAcList';
import ExRecLNCAcTable from './component/ExRecLNCAc/ExRecLNCAcTable';
import ExRecLNCAcView from './component/ExRecLNCAc/ExRecLNCAcView';
import UnclaimSharNCCreate from './component/UnclaimedShaNCmtd/UnclaimSharNCCreate';
import PasDedByJvCreate from './component/PasDedByJv/PasDedByJvCreate';
import ExrefMigCreate from './component/ExRefMigration/ExrefMigCreate';
import ExNShortRecAmt from './component/Report/ExcessRefLNC/ExNShortRecAmt';
import ShareBalRegReport from './component/Report/ShareReport/ShareBalRegReport';
import IntAcrDueBotPaid from './component/Report/DepositReport/IntAcrDueBotPaid';
import ShareBalsummary from './component/Report/ShareReport/ShareBalsummary';
import LedgerStatementShow from './component/Ledger/LedgerStatement/LedgerStatementShow';
import LmccDRQ from './component/Report/DepositReport/LmccDRQ';
import FDQuery from './component/Deposite/FDQuery';
import DepositLiveRepPrint from './component/Report/DepositReport/DepositLiveRepPrint';
import ExrecLoanCmtdJvcreate from './component/ExRecLNCAc/ExrecLoanCmtdJv/ExrecLoanCmtdJvcreate';
import ExrefMigAppTable from './component/ExRefMigration/ExrefMigAppTable';
import ExrefMigAppView from './component/ExRefMigration/ExrefMigAppView';
import ExRefMigApp from './component/ExRefMigration/ExRefMigApp';
import MigrationExcessCreate from './component/MigrationExcess/MigrationExcessCreate';
import MigrationDateGet from './component/MigrationExcess/MigrationDateGet';
import MigrationExcessTable from './component/MigrationExcess/MigrationExcessTable';
import MigrationExcessApprove from './component/MigrationExcess/MigrationExcessApprove';
import InterestCalculatormig from './component/LoanApp/InterestCalculator/InterestCalculatormig';
import T2 from './component/Report/TBalance/T2';
import UnclearedChequeList from './component/Report/VoucherReport/UnclearedChequeList';
import FdPreMatWithReport from './component/Report/DepositReport/FdPreMatWithReport';
import UnclaimedChequeRec from './component/UnclaimedShaNCmtd/UnclaimedChequeRec';
import LoanPendingIndex from './component/LoanApp/LoanPendingIndex';
import DepositReceiptRegister from './component/Report/DepositReport/DepositReceiptRegister';
import LoanAppCancelEntry from './component/LoanApp/LoanAppCancelEntry';
import LoanAppCancelList from './component/LoanApp/LoanAppCancelList';
import SdToRdMulScheme from './component/Deposite/SdToRdMulScheme';
import UncliamedDataEntryDate from './component/UnclaimedShaNCmtd/UncliamedDataEntryDate';
import UncliamedPayDateListTable from './component/UnclaimedShaNCmtd/UncliamedPayDateListTable';
import UnclaimedApprovealView from './component/UnclaimedShaNCmtd/UnclaimedApprovealView';
import UnclaimedRegister from './component/Report/Unclaimedreport/UnclaimedRegister';
import RecovToSusCreate from './component/RecUpload/RecoveryToSus/RecovToSusCreate';
import YearWiseUcPay from './component/Report/Unclaimedreport/YearWiseUcPay';
import UnclaimedRegisterPrint from './component/Report/Unclaimedreport/UnclaimedRegisterPrint';
import SusToLCSD from './component/Voucher/JournalVoucher/SusToLCSD';
import DepositMatButNotPaid from './component/Report/DepositReport/DepositMatButNotPaid';
import DepositMaturityRegister from './component/Report/DepositReport/DepositMaturityRegister';
import StatementsOfDepoAc from './component/Report/DepositReport/StatementsOfDepoAc';
import StatementsOfDepoAcPrint from './component/Report/DepositReport/StatementsOfDepoAcPrint';
import SDAbstractBookre from './component/Report/SdReport/SDAbstractBookre';
import SdabstractBookDepo from './component/Report/SdReport/SdabstractBookDepo';
import FdPreMatWithReportPrint from './component/Report/DepositReport/FdPreMatWithReportPrint';
import RecovAdditionalAmtReport from './component/Report/ExcessRefundreport/RecovAdditionalAmtReport';
import RecovAdditionalAmtRePrint from './component/Report/ExcessRefundreport/RecovAdditionalAmtRePrint';
import JvPayRecJvCreate from './component/Voucher/JvPayRecJvCreate';
import JvPayRecCreate from './component/Voucher/JvPayRecCreate';
import JvPayRecPayCreate from './component/Voucher/JvPayRecPayCreate';
import ExcessAmtCreditByJv from './component/Voucher/ExcessAmtCreditByJv';
import WelAppEntryReg from './component/Report/WelfareReport/WelAppEntryReg';
import FDQueryPrint from './component/Deposite/FDQueryPrint';
import LoanCoDeByJvCre from './component/LoanControl/LoanCoDeByJvCre';
import JvPayRecRec from './component/Voucher/JvPayRecRec';
import SdAbstractBookRePrint from './component/Report/SdReport/SdAbstractBookRePrint';
import SdAbstractBookDepoPrint from './component/Report/SdReport/SdAbstractBookDepoPrint';
import ExcessRecovOnLCreg from './component/Report/ExcessRecovLC/ExcessRecovOnLCreg';
import ExcessRecovOnLCRegPrint from './component/Report/ExcessRecovLC/ExcessRecovOnLCRegPrint';
import ExNShortRecAmtPrint from './component/Report/ExcessRefLNC/ExNShortRecAmtPrint';
import ShareToShareIdleCreate from './component/ShareToIdle/ShareToShareIdleCreate';
import SLCDateEntryIdle from './component/ShareToIdle/SLCDateEntryIdle';
import ShareIdleListForApprove from './component/ShareToIdle/ShareIdleListForApprove';
import ShareIdleById from './component/ShareToIdle/ShareIdleById';
import IdleToSLCCreate from './component/IdleToShareLoanCmtd/IdleToSLCCreate';
import IdleToLCSDateEntry from './component/IdleToShareLoanCmtd/IdleToLCSDateEntry';
import IdleShareLoanCmtdListAppv from './component/IdleToShareLoanCmtd/IdleShareLoanCmtdListAppv';
import IdleToLSCById from './component/IdleToShareLoanCmtd/IdleToLSCById';
import LCSTransToIdleReport from './component/Report/ShareLoanCmtdIdleReport/LCSTransToIdleReport';
import LCSTransFromIdlereport from './component/Report/ShareLoanCmtdIdleReport/LCSTransFromIdlereport';
import LCSTransFromIdlereportPrint from './component/Report/ShareLoanCmtdIdleReport/LCSTransFromIdlereportPrint';
import LCSTransToIdleReportPrint from './component/Report/ShareLoanCmtdIdleReport/LCSTransToIdleReportPrint';
import PaymentRejectedList from './component/Voucher/Payments/PaymentRejectedList';
import ReceiptsRejectedList from './component/Voucher/Receipt/ReceiptsRejectedList';
import ReceiptsRejectUpdate from './component/Voucher/Receipt/ReceiptsRejectUpdate';
import PaymentVoucherById from './component/Voucher/Payments/PaymentVoucherById';
import JvGetByIdView from './component/Voucher/JournalVoucher/JvGetByIdView';
import JvRejectedList from './component/Voucher/JournalVoucher/JvRejectedList';
import JvUpdate from './component/Voucher/JournalVoucher/JvUpdate';
import PaymentRejectUpdate from './component/Voucher/Payments/PaymentRejectUpdate';
import JvApproveRejectList from './component/Voucher/JournalVoucher/JvApproveRejectList';
import RefundDataEntryUpdate from './component/SrS/RefunddataEntry/RefundDataEntryUpdate';
import DepoRecRejectedList from './component/Deposite/DepoRecRejectedList';
import DepoRecRejUpdate from './component/Deposite/DepoRecRejUpdate';
import DepoRecRenRejList from './component/Deposite/DepoRecRenRejList';
import DepoMatWtList from './component/Deposite/DepositWithdApprov/DepoMatWtList';
import DepoMatWtUpdate from './component/Deposite/DepositWithdApprov/DepoMatWtUpdate';
import DepoPreMatRejList from './component/Deposite/DepositWithdApprov/DepoPreMatRejList';
import DepoPreMatRejUpdate from './component/Deposite/DepositWithdApprov/DepoPreMatRejUpdate';
import SdWithRejectedlist from './component/Deposite/SdWithdrowals/SdWithRejectedlist';
import SdWithRejUpdate from './component/Deposite/SdWithdrowals/SdWithRejUpdate';
import LoanReCertify from './component/LoanCertify/LoanReCertify';
import LoanCertifyApDateEntry from './component/LoanCertify/LoanCertifyApDateEntry';
import LoanCertifyApDateList from './component/LoanCertify/LoanCertifyApDateList';
import LoanRecertifyEdit from './component/LoanCertify/LoanRecertifyEdit';
import ReceiptreconcilationList from './component/Voucher/Receipt/ReceiptreconcilationList';
import DepoRecAppIndexList from './component/Deposite/DepoRecAppReg/DepoRecAppIndexList';
import WelfareGrantRejectList from './component/WelfareGrant/WelfarePayment/WelfareGrantRejectList';
import WelfareGrantUpdate from './component/WelfareGrant/WelfarePayment/WelfareGrantUpdate';
import MonthlyClosingNew from './component/Deposite/InterestSD/MonthlyClosingNew';
import CustomerPagination from './component/Customer/CustomerPagination';
import MasterJvCreateAll from './component/Voucher/JournalVoucher/MasterJvCreateAll';
import RolesIndex from './component/Roles/RolesIndex';
import RolesCreate from './component/Roles/RolesCreate';
import LoanAgainstCmtdEntry from './component/LoanAgainstCmtd/LoanAgainstCmtdEntry';



import DepositRenewalRegIndex from './component/Report/DepositReport/DepositRenewalRegister/DepositRenewalRegIndex';
import DepositRenewalRegList from './component/Report/DepositReport/DepositRenewalRegister/DepositRenewalRegList';
import DepositRenewalRegPrint from './component/Report/DepositReport/DepositRenewalRegister/DepositRenewalRegPrint';
import DepositWithdrawlRegIndex from './component/Report/DepositReport/DepositeWithdrawlRegister/DepositWithdrawlRegIndex';
import DepositWithdrawlRegList from './component/Report/DepositReport/DepositeWithdrawlRegister/DepositWithdrawlRegList';
import DepositWithdrawlRegPrint from './component/Report/DepositReport/DepositeWithdrawlRegister/DepositWithdrawlRegPrint';
import ShareSummeryIndex from './component/Report/ShareReport/ShareSummery/ShareSummeryIndex';
import ShareSummeryList from './component/Report/ShareReport/ShareSummery/ShareSummeryList';
import ShareSummeryPrint from './component/Report/ShareReport/ShareSummery/ShareSummeryPrint';
import ESLoanAddIndex from './component/Loan/ESLoanAddReports/ESLoanAddIndex';
import ESLoanAddList from './component/Loan/ESLoanAddReports/ESLoanAddList';
import ESLoanAddPrint from './component/Loan/ESLoanAddReports/ESLoanAddPrint';
import ESLoanClearanceIndex from './component/Loan/ESLoanClearanceReports/ESLoanClearanceIndex';
import ESLoanClearanceList from './component/Loan/ESLoanClearanceReports/ESLoanClearanceList';
import ESLoanClearancePrint from './component/Loan/ESLoanClearanceReports/ESLoanClearancePrint';
import ESLoanBalanceIndex from './component/Loan/ESLoanBalanceReports/ESLoanBalanceIndex';
import ESLoanBalanceList from './component/Loan/ESLoanBalanceReports/ESLoanBalanceList';
import ESLoanBalancePrint from './component/Loan/ESLoanBalanceReports/ESLoanBalancePrint';
import LCSTransferIndex from './component/Loan/LCSTransfer/LCSTransferIndex';
import LCSTransferList from './component/Loan/LCSTransfer/LCSTransferList';
import LCSTransferPrint from './component/Loan/LCSTransfer/LCSTransferPrint';
import LCSReceivedIndex from './component/Loan/LCSReceived/LCSReceivedIndex';
import LCSReceivedList from './component/Loan/LCSReceived/LCSReceivedList';
import LCSReceivedPrint from './component/Loan/LCSReceived/LCSReceivedPrint';
import LCSBalanceIndex from './component/Loan/LCSBalance/LCSBalanceIndex';
import LCSBalanceList from './component/Loan/LCSBalance/LCSBalanceList';
import LCSBalancePrint from './component/Loan/LCSBalance/LCSBalancePrint';
import UnclaimedSCAddIndex from './component/Report/Unclaimedreport/UnclaimedSCAdd/UnclaimedSCAddIndex';
import UnclaimedSCAddList from './component/Report/Unclaimedreport/UnclaimedSCAdd/UnclaimedSCAddList';
import UnclaimedSCAddPrint from './component/Report/Unclaimedreport/UnclaimedSCAdd/UnclaimedSCAddPrint';
import UnclaimedSCCleIndex from './component/Report/Unclaimedreport/UnclaimedSCClearance/UnclaimedSCCleIndex';
import UnclaimedSCCleList from './component/Report/Unclaimedreport/UnclaimedSCClearance/UnclaimedSCCleList';
import UnclaimedSCClePrint from './component/Report/Unclaimedreport/UnclaimedSCClearance/UnclaimedSCClePrint';
import UnclaimedSCBalIndex from './component/Report/Unclaimedreport/UnclaimedSCBalance/UnclaimedSCBalIndex';
import UnclaimedSCBalList from './component/Report/Unclaimedreport/UnclaimedSCBalance/UnclaimedSCBalList';
import UnclaimedSCBalPrint from './component/Report/Unclaimedreport/UnclaimedSCBalance/UnclaimedSCBalPrint';
import ExcessRecLCAddIndex from './component/Report/ExcessRecovLC/ExcessRecLCAdd/ExcessRecLCAddIndex';
import ExcessRecLCAddList from './component/Report/ExcessRecovLC/ExcessRecLCAdd/ExcessRecLCAddList';
import ExcessRecLCPrint from './component/Report/ExcessRecovLC/ExcessRecLCAdd/ExcessRecLCPrint';
import ExcessRecLCCleIndex from './component/Report/ExcessRecovLC/ExcessRecLCClearance/ExcessRecLCCleIndex';
import ExcessRecLCClePrint from './component/Report/ExcessRecovLC/ExcessRecLCClearance/ExcessRecLCClePrint';
import ExcessRecLCCleList from './component/Report/ExcessRecovLC/ExcessRecLCClearance/ExcessRecLCCleList';
import ExcessRecLCBalIndex from './component/Report/ExcessRecovLC/ExcessRecLCBal/ExcessRecLCBalIndex';
import ExcessRecLCBalList from './component/Report/ExcessRecovLC/ExcessRecLCBal/ExcessRecLCBalList';
import ExcessRecLCBalPrint from './component/Report/ExcessRecovLC/ExcessRecLCBal/ExcessRecLCBalPrint';

import ADRRIndex from './component/Report/DepositReport/ADRRFromOtherDivByJV/ADRRIndex';
import ADRRList from './component/Report/DepositReport/ADRRFromOtherDivByJV/ADRRList';
import ADRRPrint from './component/Report/DepositReport/ADRRFromOtherDivByJV/ADRRPrint';
import ADRTIndex from './component/Report/DepositReport/ADRTFromOtherDivByJV/ADRTIndex';
import ADRTList from './component/Report/DepositReport/ADRTFromOtherDivByJV/ADRTList';
import ADRTPrint from './component/Report/DepositReport/ADRTFromOtherDivByJV/ADRTPrint';

import IntrestRFWIndex from './component/Report/DepositReport/InterestRFWReport/IntrestRFWIndex';
import IntrestRFWList from './component/Report/DepositReport/InterestRFWReport/IntrestRFWList';
import IntrestRFWPrint from './component/Report/DepositReport/InterestRFWReport/IntrestRFWPrint';
import SdAccSumIndex from './component/Report/SdReport/SDAccSummaryLatest/SdAccSumIndex';
import SdAccSumList from './component/Report/SdReport/SDAccSummaryLatest/SdAccSumList';
import SdAccSumPrint from './component/Report/SdReport/SDAccSummaryLatest/SdAccSumPrint';
import DepoMatWitRegIndex from './component/Report/DepositReport/DepoMatWitReg/DepoMatWitRegIndex';
import DepoMatWitRegList from './component/Report/DepositReport/DepoMatWitReg/DepoMatWitRegList';
import DepoMatWitRegPrint from './component/Report/DepositReport/DepoMatWitReg/DepoMatWitRegPrint';
import DepoPreMatWitRegIndex from './component/Report/DepositReport/DepoPreMatWitReg/DepoPreMatWitRegIndex';
import DepoPreMatWitRegList from './component/Report/DepositReport/DepoPreMatWitReg/DepoPreMatWitRegList';
import DepoPreMatWitRegPrint from './component/Report/DepositReport/DepoPreMatWitReg/DepoPreMatWitRegPrint';

import CustomerIndexPage from './component/SamReusable/demoCheck/customerIndex';
import CustomerList from './component/SamReusable/demoCheck/customerList';
import CustomerPrint from './component/SamReusable/demoCheck/customerPrint';
import CustomerIndexPage2 from './component/SamReusable/demoCheck2/customerIndex';
import CustomerList2 from './component/SamReusable/demoCheck2/customerList';
import CustomerPrint2 from './component/SamReusable/demoCheck2/customerPrint';

import DepositInterestRegIndex from './component/Report/DepositReport/DepositInterestReg/DepositInterestRegIndex';
import DepositInterestRegList from './component/Report/DepositReport/DepositInterestReg/DepositInterestRegList';
import DepositInterestRegPrint from './component/Report/DepositReport/DepositInterestReg/DepositInterestRegPrint';
import DepoIntRegOnMipIndex from './component/Report/DepositReport/DepoIntRegOnMip/DepoIntRegOnMipIndex';
import DepoIntRegOnMipList from './component/Report/DepositReport/DepoIntRegOnMip/DepoIntRegOnMipList';
import DepoIntRegOnMipPrint from './component/Report/DepositReport/DepoIntRegOnMip/DepoIntRegOnMipPrint';
import CmtdAccCloIntRepoIndex from './component/Report/CmtdReport/CmtdAccCloIntRepo/CmtdAccCloIntRepoIndex';
import CmtdAccCloIntRepoList from './component/Report/CmtdReport/CmtdAccCloIntRepo/CmtdAccCloIntRepoList';
import CmtdAccCloIntRepoPrint from './component/Report/CmtdReport/CmtdAccCloIntRepo/CmtdAccCloIntRepoPrint';
import SDMinReportIndex from './component/Report/SdReport/SDMinReport/SDMinReportIndex';
import SDMinReportList from './component/Report/SdReport/SDMinReport/SDMinReportList';
import SDMinReportPrint from './component/Report/SdReport/SDMinReport/SDMinReportPrint';
import NoAccess from './component/NoAccess';
import ProtectedRoute from './services/ProtectedRoute';
import BackupOperation from './component/OperationBackup/OperationBackup';
import T2Table from './component/Report/TBalance/T2Table';
import DepositRecptRegPrint from './component/Report/DepositReport/DepositRecptRegPrint';
import RolesUpdate from './component/Roles/RolesUpdate';
import CompanyService from './services/company.service';
import IntAcrDueBotPaidPrint from './component/Report/DepositReport/IntAcrDueBotPaidPrint';
import ReportRemittenceprint from './component/Report/RecoveryUpd/ReportRemittenceprint';
import ExcessUpdatesIndexList from './component/ExcessUpdates/ExcessUpdatesIndexList';
import ExcessUpdatesPrint from './component/ExcessUpdates/ExcessUpdatesPrint';
import ExcessUpdatesCreate from './component/ExcessUpdates/ExcessUpdatesCreate';
import ExcessUpdateCREATE from './component/ExcessUpdates/ExcessUpdateCREATE';
import ShortUpdatesIndexList from './component/ShortUpdates/ShortUpdatesIndexList';
import ShortUpdatesCreate from './component/ShortUpdates/ShortUpdatesCreate';
import ShortUpdateCREATE from './component/ShortUpdates/ShortUpdateCREATE';
import SAUpdateIndexupdate from './component/SdFd/SavingAcMaster/SAUpdateIndexupdate';
import NeftmasterReportPrint from './component/Report/NeftmasterReportPrint';
import AdmissionFeeCreate from './component/AdmissionFee/AdmissionFeeCreate';
import JVUpdateIndex from './component/JVUpdatesam/JVUpdateIndex';
import JVUpdatePage from './component/JVUpdatesam/JVUpdatePage';
import JVUpdatePrint from './component/JVUpdatesam/JVUpdatePrint';
import ReciptsUpdateSamIndex from './component/ReciptsUpdateSam/ReciptsUpdateSamIndex';
import ReciptsUpdateSamUpdate from './component/ReciptsUpdateSam/ReciptsUpdateSamUpdate';
import ReciptsUpdateSamPrint from './component/ReciptsUpdateSam/ReciptsUpdateSamPrint';
import PaymentUpdateSamIndex from './component/PaymentUpdateSam/PaymentUpdateSamIndex';
import PaymentUpdateSamUpdate from './component/PaymentUpdateSam/PaymentUpdateSamUpdate';
import PaymentUpdateSamPrint from './component/PaymentUpdateSam/PaymentUpdateSamPrint';
import LaallPrint from './component/LAReport/LaallPrint';
import SuspenseClearanceReportPrint from './component/Report/SuspenseClearance/SuspenseClearanceReportPrint';
import ShareIncreCreate from './component/Share/ShareIncre/ShareIncreCreate';
import JvVoucherReportIndex from './component/Report/VoucherReport/JvVoucherReportIndex';
import SuspensBalanceReportList from './component/Report/SuspensBalanceReportSAM/SuspensBalanceReportList';
import SuspensBalanceReportPrint from './component/Report/SuspensBalanceReportSAM/SuspensBalanceReportPrint';
import SuspensBalanceReportIndex from './component/Report/SuspensBalanceReportSAM/SuspensBalanceReportIndex';
import QueryModelIndex from './component/QuerySam/QueryModelIndex';
import QueryModelUpdate from './component/QuerySam/QueryModelUpdate';
import QueryModelView from './component/QuerySam/QueryModelView';
import QueryModelCreate from './component/QuerySam/QueryModelCreate';
import DiviNeftConList from './component/Report/Dividendreport/DiviSam/DiviNeftConList';
import SuspensClearanceIndex from './component/Report/SuspenceClearanceNEFTSam/SuspenceClearanceIndex';
import SuspensClearanceList from './component/Report/SuspenceClearanceNEFTSam/SuspenceClearanceList';
import SuspensClearancePrint from './component/Report/SuspenceClearanceNEFTSam/SuspenceClearancePrint';

import PaymentVoucherSamList from './component/Report/VoucherReport/PaymentVoucherSam/PaymentVoucherSamList';
import LgReportSamPrint from './component/Report/LgReportSam/LgReportSamPrint';
import LgReportSamList from './component/Report/LgReportSam/LgReportSamList';
import AdmeeListSam from './component/Report/LgReport/AdmeeSam/AdmeeListSam';
import StampDutyListSam from './component/Report/LgReport/StampDutySam/StampDutyListSam';
import UnclaimedShareNCJvCreate from './component/UnclaimedShaNCmtd/UnclaimedShareNCJvCreate';
import ExRefMigAppTransByJv from './component/ExRefMigration/ExRefMigAppTransByJv';
import PrivateRoute from './component/PrivateRoute';
import NotFound from './component/NotFound';
import ADJIIndex from './component/Report/DepositReport/ADJIOutSummary/ADJIIndex';
import ADJIList from './component/Report/DepositReport/ADJIOutSummary/ADJIList';
import ADJIPrint from './component/Report/DepositReport/ADJIOutSummary/ADJIPrint';
import Login2 from './pages/Login';
import MonthlysusdetailsRepoIndex from './component/Report/SuspenseClearance/MonthlySusDetails/MonthlysusdetailsRepoIndex';
import MonthlysusdetailsPrint from './component/Report/SuspenseClearance/MonthlySusDetails/MonthlysusdetailsPrint';
import PasOperationIndex from './component/PasOperationsSam/PasOperationIndex';
import PasOperationUpdate from './component/PasOperationsSam/PasOperationUpdate';

import styles from "./pages/btn.module.css";
import UnclaimedShareNCPartJvCreate from './component/UnclaimedShaNCmtd/UnclaimedShareNCPartJvCreate';
import JlCreateNew from './component/Jl/JlCreateNew';
import SdBalanceQueryIndexNew from './component/Deposite/SdBalanceQuery/SdBalanceQueryIndexNew';
import WelfareGrantAppEntNew from './component/WelfareGrant/WelFareGrantAppEnt/WelfareGrantAppEntNew';
import CertifiedSamView from './component/CashAward/CertifiedIndex/CertifiedSamView';
import CertifiedSamUpdate from './component/CashAward/CertifiedIndex/CertifiedSamEdit';
import SamCertifiedIndextable from './component/CashAward/CertifiedIndex/SamCertifiedIndextable';
import UpdateLoanGrantStatusSAM from './component/Loan/UpdateStatusLoanSam';
import SamSDFDIndextable from './component/SdFd/SDJlOutDataEntry/SDJLSamIndex';
import ShareAccDataIndex from './component/Report/ShareReport/ShareAccountDataSam/ShareAccDataIndex';
import ShareAccStatementList from './component/Report/ShareReport/ShareAccountDataSam/ShareAccDataList';
import ShareAccDataPrint from './component/Report/ShareReport/ShareAccountDataSam/ShareAccDataPrint';
import TdsCalculateYearly from './component/Tds/TdsCal/TdsCalculateYearly';
import TdsCalculateYearlyCheck from './component/Tds/TdsCal/TdsCalculateYearlyCheck';
import CmtdInterestCalculatorYearly from './component/Cmtd/CmtdInterest/CmtdInterestCalculatorYearly';
import CmtdInterestYearlyList from './component/Cmtd/CmtdInterest/CmtdInterestYearlyList';
import SdIntCalYearlyindex from './component/SD/SdIntCalYearlyindex';
import SdIntCalYearlyApprov from './component/SD/SdIntCalYearlyApprov';
import CmtdRegSamIndex from './component/SamCmtdRegister/CmtdRegisterSamindex';
import CmtdRegSamList from './component/SamCmtdRegister/CmtdRegSamList';
import CmtdRegSamPrint from './component/SamCmtdRegister/CmtdRegSamPrint';
import PanWiseIntTdsIndex from './component/Report/PanWiseIntTdsList/PanWiseIntTdsIndex';
import PanWiseIntTdsLis from './component/Report/PanWiseIntTdsList/PanWiseIntTdsLis';
import PanWiseIntTDSL from './component/Report/PanWiseIntTdsList/PanWiseIntTDSL';
import PanWiseIntTdsPrint from './component/Report/PanWiseIntTdsList/PanWiseIntTdsPrint';
import JvReportssSamindex from './component/Report/JvReportssSAM/JvReportssSamindex';
import JvReportssSamList from './component/Report/JvReportssSAM/JvReportssSamList';
import JvReportssSamPrint from './component/Report/JvReportssSAM/JvReportssSamPrint';
import LoanOutstandingsamIndex from './component/Loan/LoanOutstandingRepoSam/LoanOutstandingsamIndex';
import LoanOutstandingsamList from './component/Loan/LoanOutstandingRepoSam/LoanOutstandingsamList';
import LoanOutstandingsamPrint from './component/Loan/LoanOutstandingRepoSam/LoanOutstandingsamPrint';
import CMTDBalQueryIndex from './component/Report/CmtdReport/CMTDBalQuery/CMTDBalQueryIndex';
import CMTDWithoutInterestRepoInd from './component/Report/CmtdReport/CMTDWithoutIntRepo/CMTDWithoutIntRepoIndex';
import CMTDWithoutInterestRepoList from './component/Report/CmtdReport/CMTDWithoutIntRepo/CMTDWithoutIntRepoList';
import CMTDYearlyInterestRepoIndex from './component/Report/CmtdReport/CMTDYearlyInterestRepo/CMTDYearlyInterestRepoIndex';
import CMTDYearlyInterestRepoList from './component/Report/CmtdReport/CMTDYearlyInterestRepo/CMTDYearlyInterestRepoList';
import SDYearlyInterestRepoIndex from './component/Report/SdReport/SDYearlyinterestRepo/SDYearlyinterestRepoIndex';
import SDYearlyInterestRepoList from './component/Report/SdReport/SDYearlyinterestRepo/SDYearlyinterestRepoList';
import CreateNewLgCreate from './component/CreateNewLg/CreateNewLgCreate';
import DpopaiUnpailList from './component/Dividend/DpopaiUnpailList';
import DpoPaidUnpaidPara from './component/Dividend/DpoPaidUnpaidPara';
import CreateFakecertified from './component/LoanCertify/CreateFakecertified';
import LoanAnticiListCheck from './component/Report/LgReport/LoanAnticiListCheck';
import LoanAnticiListdata from './component/Report/LgReport/LoanAnticiListdata';
import BankBookIndex from './component/BankBook/BankBookIndex';
import BankBookPrint from './component/BankBook/BankBookPrint';
import StampDutyPrint from './component/Report/LgReport/StampDutySam/StampDutyPrint';
import FilterPage from './component/Report/dotPrintRepo/MatureTraFdtoSd/IndexPage';
import ListPage from './component/Report/dotPrintRepo/MatureTraFdtoSd/ListPage';
import PreMaturedView from './component/Report/dotPrintRepo/MatureTraFdtoSd/PreMatueview';
import ViewReport from './component/Report/dotPrintRepo/MatureTraFdtoSd/ViewPage';
import RenewalView from './component/Report/dotPrintRepo/MatureTraFdtoSd/RenewalView';
import AdvLoanSIndex from './component/Report/LgReport/AdvLoanSatement/AdvLoanSIndex';
import AdvLoanSPrint from './component/Report/LgReport/AdvLoanSatement/AdvLoanSPrint';
import AdvLoanSPrint2 from './component/Report/LgReport/AdvLoanSatement/AdvLoanSList';
import ShareCertificatePrintList from './component/Report/LgReport/ShareCertificatePrint/ShareCertificatePrintList';
import CreatefakeLoanApp from './component/LoanApp/CreatefakeLoanApp';
import PASAMTRecoveredByJv from './component/Report/PasAmtRecoveredByJv/PasAmtRecoveredByJvIndex';
import PASAMTRecoveredByJvList from './component/Report/PasAmtRecoveredByJv/PasAmtRecoveredByJvList';
import DepoRecieptPrint from './component/Report/DepositReport/DepoReciept/DepoRecieptPrint';
import NeftListConvSamIndex from './component/Loan/NeftListConv/NeftListConvSamIndex';
import NeftListConveSamList from './component/Loan/NeftListConv/NeftListConveSamList';
import NeftListConvSamPrint from './component/Loan/NeftListConv/NeftListConvSamPrint';
import CustomerKycDetailList from './component/Customer/CustomerKycDetails/CustomerKycDetailList';
import CustomerKycDetailsview from './component/Customer/CustomerKycDetails/CustomerKycDetailsview';


// import Login from "./component/login.component";

// import { Route, Routes } from 'react-router-dom';
const getItems = () =>
  Array(1)
    .fill(0)
// .map((_, ind) => ({ id: `element-${ind}` }));

function App() {

  const style = { fontSize: "25px" }
  const [showModeratorBoard, setShowModeratorBoard] = useState(false);
  const [showAdminBoard, setShowAdminBoard] = useState(false);
  const [currentUser, setCurrentUser] = useState(undefined);
  const [allPermission, setPermission] = useState([])
  const [userNameCheck, setUserNameCheck] = useState("");
  const [branchName, setBranchName] = useState("");


   

  useEffect(() => {
    CompanyService.getBranchById(1).then((responsecom02) => {
      setBranchName(responsecom02.data.branchName)
    })
    const user = AuthService.getCurrentUser();
    if (user) {
      setUserNameCheck(user.staffId)

    }
    // console.log(user, "useruser")
    // setUserNameCheck(user.staffId)


    if (user) {
      setCurrentUser(user);
      setShowModeratorBoard(user.roles.includes("ROLE_MODERATOR"));
      setShowAdminBoard(user.roles.includes("ROLE_ADMIN"));
      setPermission(user)

    }

    EventBus.on("logout", () => {
      logOut();
    });

    return () => {
      EventBus.remove("logout");
    };
    //permission_30/07/2025

  }, []);
  // const currentPath = window.location.pathname;
  // const isLoginPage = currentPath === '/';

  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  const navigate = useNavigate();

  const logOut = () => {
    AuthService.logout();
    setShowModeratorBoard(false);
    setShowAdminBoard(false);
    setCurrentUser(undefined);
    navigate("/")
  };
  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <a
      href="#"
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
    >{children}</a>
  ));
  function Fullscreen() {
    if (
      (document.fullScreenElement && document.fullScreenElement === null) ||
      (!document.mozFullScreen && !document.webkitIsFullScreen)
    ) {
      if (document.documentElement.requestFullScreen) {
        document.documentElement.requestFullScreen();
      } else if (document.documentElement.mozRequestFullScreen) {
        document.documentElement.mozRequestFullScreen();
      } else if (document.documentElement.webkitRequestFullScreen) {
        document.documentElement.webkitRequestFullScreen(
          Element.ALLOW_KEYBOARD_INPUT
        );
      }
    } else {
      if (document.cancelFullScreen) {
        document.cancelFullScreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitCancelFullScreen) {
        document.webkitCancelFullScreen();
      }
    }
  }


  const [items, setItems] = React.useState(getItems);
  const [selected, setSelected] = React.useState([]);
  const [position, setPosition] = React.useState(0);

  const isItemSelected = (id) => !!selected.find((el) => el === id);

  const handleClick =
    (id) =>
      ({ getItemById, scrollToItem }) => {
        const itemSelected = isItemSelected(id);

        setSelected((currentSelected) =>
          itemSelected
            ? currentSelected.filter((el) => el !== id)
            : currentSelected.concat(id)
        );
      };
  const Darkmode = () => {
    document.querySelector(".app").classList.toggle("dark-mode");
  };


  useEffect(() => {
    const initialValue = document.body.style.zoom;

    // Change zoom level on mount
    document.body.style.zoom = "100%";

    return () => {
      // Restore default value
      document.body.style.zoom = initialValue;
    };
  }, []);
  // console.log(currentUser, "currentUser")
  // const checkPermission = (e) => {
  //   console.log(e, "ffdfdfdfdfdf")
  //   var checkstatusper = allPermission.permissions.filter(item => item == e)
  //   console.log(checkstatusper, "ffdfdfdfdfdf")
  //   if (checkstatusper.length > 0) {

  //   }

  // }
  const permissionsCheckValidation = (e) => {
    return allPermission?.permissions?.some(p => p === e);
  };

  const currentuser = JSON.parse(localStorage.getItem("user"));
  console.log("current user : ", currentuser)

  return (
    <><div className='' style={{ backgroundColor: '#dbdbdb' }}>
      <div className='back_thColor'>
        

        <div className="back_ground" >
          <Routes>
            <Route index element={<Login />} />
            <Route path="" element={<Login />} />

          </Routes>
        </div>
        {!isLoginPage && (
          <>
            {currentUser && (

              <nav className="d-flex justify-content-between align-items-center py-2">


                <div className="d-flex justify-content-between align-items-center gap-4">

                  <div className="d-flex first_header">
                    <div className="responsive-logo">
                      {/* {currentUser && (
              <li className="nav-item">
                <Link to={"/home"} className="nav-link">
                  <HouseDoorFill className='Loan-Icon' /> Home
                </Link>
              </li>
            )} */}
                      {/* <Link to='#' className="header-logo"> */}
                      <img
                        src={require("../src/assets/images/brand/logo-3.png")}
                        className="header-brand-img desktop-logo"
                        alt={"logo"}
                      />
                      {/* </Link> */}
                    </div>
                  </div>
                  <div className="main-header-center ms-3 d-none d-lg-block">
                    {/* <input type='search' placeholder='search for anything ...' className='form-control' /> */}
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center gap-3 pe-5">

                  {/* className="d-flex order-lg-2 ms-auto header-right-icons side_icon" */}
                  {/* <div className="">
                <div className="Loan-Icon_style" onClick={() => Darkmode()}>

                  <MoonFill className="Loan-Icon_theme"
                  />
                </div>

              </div> */}
                  {/* <div className="Loan-Icon_style">
                    <Link
                      to="#"
                      className="nav-link icon full-screen-link nav-link-bg"
                      onClick={Fullscreen}
                    >
                      <FullscreenExit className="Loan-Icon_bell" />
                    </Link>
                  </div> */}
                  <div className="">
                    <span className='pt-5'>USER : <b>{userNameCheck}</b> </span>
                  </div>
                  <div className="" >
                    <span className='pt-5'>BRANCH : <b>{branchName}</b></span>
                  </div>

                  <div >

                    {currentUser ? (
                      <button
                        className={`btn d-flex align-items-center ${styles.logoutBtn}`}
                        onClick={logOut}
                      >
                        <RiLogoutBoxRLine className={styles.logoutIcon} />
                        <span className="ms-2">Logout</span>
                      </button>

                    ) : (
                      <div className="navbar-nav ml-auto">

                      </div>
                    )}
                  </div>

                 
                </div>
                {/* </div>      */}
              </nav>
            )}
          </>
        )}

        {!isLoginPage && (
          <>
            <nav className="sticky-top" style={{ backgroundColor: "#fff" }}>

              <ScrollMenu LeftArrow={LeftArrow} RightArrow={RightArrow}>

                <div className="  navbar-nav mr-auto second_padding_left">
                  {currentUser && (
                    <li className="nav-item main_drop" >

                      <Link to={"/home"} className="nav-link" >
                        <span className='master_name'> Home </span>

                      </Link>
                    </li>
                  )}

                </div>
                <div className="navbar-nav mr-auto second_padding ">

                  {currentUser && (
                    <li className="nav-item master_back">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name'>Master</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style Ganesh_drop" >
                       

                          {
                            permissionsCheckValidation("role:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/user"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> User
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/roles/rolesindex"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Roles
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:view") ? (
                              <>
                                <Dropdown >
                                  <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " /> PARAMETERS
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " />
                                  </Dropdown.Toggle>

                                  <Dropdown.Menu className="drop_down_style second_drop">
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loansetupindex"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Setup
                                        </p>                            </Link>
                                    </Dropdown.Item>
                                    {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/minindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Min
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/maxindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Max
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/welfaregrant/welfaremasteramount/welfaremasteramtindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Amount Master
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/svalidation/svalidindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Surety
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loanapp/calculator/loanappcal"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Calculator
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </>
                            ) : ("")
                          }

                          {
                            permissionsCheckValidation("customer:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/customer/customerpaginationindex/customerIk"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Customers
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                           <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/report/customerkyc/list"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Customers KYC Details
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                          {
                            permissionsCheckValidation("customer:update") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/customer/customermasteredit"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Customer Update
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }

                          {
                            permissionsCheckValidation("ledger:view") ? (
                              <>
                                <Dropdown >
                                  <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " /> Ledger
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " />
                                  </Dropdown.Toggle>

                                  <Dropdown.Menu className="drop_down_style second_drop">
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/ledgeroneindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Ledger
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                    {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                                  </Dropdown.Menu>
                                </Dropdown>
                              </>
                            ) : ("")
                          }

                          {
                            permissionsCheckValidation("chequeCreation:view") ? (
                              <>
                                <Dropdown >
                                  <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " /> Cheque Book
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " />
                                  </Dropdown.Toggle>

                                  <Dropdown.Menu className="drop_down_style second_drop">
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/checkbook/checkbookindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cheque Book
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </Dropdown.Menu>
                                </Dropdown>
                              </>
                            ) : ("")
                          }

                          {
                            permissionsCheckValidation("role:view") ? (
                              <>
                                <Dropdown >
                                  <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " /> Excess & Short
                                    <RiArrowDropRightLine className=" RiArrowDropRightLine " />
                                  </Dropdown.Toggle>

                                  <Dropdown.Menu className="drop_down_style second_drop">
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/master/excessupdates"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/master/excessupdates/excessupdatescreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Update
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/master/shortupdates"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Short
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/master/shortupdates/shortupdatescreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Short Update
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                    {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                                  </Dropdown.Menu>
                                </Dropdown>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/admissionfee/admissionfeecreate"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Admission Fees
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {/* added on 16/09/2025 */}
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/master/jvlistpage"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV
                                    </p>
                                  </Link>
                                </Dropdown.Item>

                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>

                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/master/receiptlistpage"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipts
                                    </p>
                                  </Link>
                                </Dropdown.Item>

                              </>
                            ) : ("")
                          }        {
                            permissionsCheckValidation("role:create") ? (
                              <>

                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/master/paymentlistpage"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payments
                                    </p>
                                  </Link>
                                </Dropdown.Item>

                              </>
                            ) : ("")
                          }


                          {/* added by sam */}

                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/reports/pasoperations"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Paying Surety
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/loan/loangrantstatusupdate"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Status Update
                                    </p>                          </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }





                          {/* <>
                            <Dropdown.Item className="drop_hover">
                              <Link to={"/master/querymodel"} className="">
                                <p className='p_data'>
                                  <RiArrowDropRightLine className="RiArrowDropRightLine" /> Query
                                </p>
                              </Link>
                            </Dropdown.Item>
                          </> */}



                          {/* added on 16/09/2025 */}

                        </Dropdown.Menu>



                      </Dropdown>
                    </li>
                  )}

                </div>
                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item master_back">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name'> Transactions </span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style" >
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className=" RiArrowDropRightLine " /> Loan Section
                              <RiArrowDropRightLine className=" RiArrowDropRightLine " />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("newLoan:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/newloan/newloanapp/newloanappcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> New Loan Application Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanApp:create") ? (
                                  <>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loanapp-create"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Existing Loan Application Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanApp:create") ? (
                                  <>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loanagainstcmtd/loanaginstcmtdentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Against CMTD Application Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              {
                                permissionsCheckValidation("loanApp:view") ? (
                                  <>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loanapp/loanappcancelentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cancel / Update Loan Application
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              {
                                permissionsCheckValidation("loanCertify:create") ? (
                                  <>

                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loancertify/loancertifycreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Certify
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                              {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/loanapp/loanappendingindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Update Loan Application
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              {
                                permissionsCheckValidation("loanCertify:update") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loancertify/loanrecertifycreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Re-Certify
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanCertify:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loancertify/loancertifydateentryforapprovallist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Certify Approval/Reject
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanGrant:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loangranted/loangranted-create"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanCb:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loan/loancbentry/loancbentrycreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan C.B. Entry

                                        </p>                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanBalanceQuery:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/report/fromBalancequery"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Balance Query
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("fullLoanQuery:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/report/fullbalancequery"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Full Loan Query
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("outstandingLoanBalanceQuery:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loan/outstandingloanbalancequery"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Outstanding Loan Balance Query
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("suretyDetails:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loan/suretydetails/suretydetailsindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Surety Details
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanContralAmountDebitByJv:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/loancontrol/loancontroldebyjv"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Control Amount Debit By Jv
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          {
                            permissionsCheckValidation("suretyReplacement:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/suretyreplace/suretyreplacecreate"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Surety Replacement Data Entry ( SRS )
                                    </p>                        </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("changeNoOfInstallments:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/emirestructure"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Change No Of Installments
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("loanInterestCalculator:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/loanApp/interestcalculator/interestcal"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Interest Calculator
                                    </p>                                      </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("ads:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/loan/amendeddeductionstatement/adsdataentrycreate"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> A. D. S. Data Entry
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }




                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("shareAc:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/shareacindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share A/C
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharecertificate/additionalsharereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> ADDITIONAL SHARE REPORT
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharecertificate/additionalsharesummary"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> ADDITIONAL SHARE SUMMARY
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              {
                                permissionsCheckValidation("shareIncrementShare:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/share/shareincre/shareincreindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Incremenetshare
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("shareDividend:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/share/sharedivident/sharedividentindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Divident
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("shareBalanceQuery:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/share/sharebalquery/sharebalqueryindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Balance Query
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                              {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan/CMTD/Share Transfer To Idle
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("loanCmtdshareTransferToLoancmtdshareIdle:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sharetoidle/sharetoidlecreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan/CMTD/Share TFD To Loan/CMTD/Share Idle Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loanCmtdshareTransferToLoancmtdshareIdle:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sharetoidle/shareloancmtdentryidletable"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan/CMTD/Share Transfer To Idle Approval
                                        </p>                        </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loancmtdshareIdleToLoanCmtdshareAc:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/idletoshareloancmtd/idletoshareloancmtdcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan/CMTD/Share Idle Amt TFD To Loan/CMTD/Share A/c Data Entry
                                        </p>                        </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loancmtdshareIdleToLoanCmtdshareAc:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/idletoshareloancmtd/idletoshareloancmtddateentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Idle Transfer To Loan/CMTD/Share Approval
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }



                              {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("cmtdAc:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtdacindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD A/C
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {/* {
                                permissionsCheckValidation("cmtdInterestCalculator:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtd/cmtdinterest/cmtdinterestindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Interest Calculator
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              } */}
                              {
                                permissionsCheckValidation("cmtdBalanceQuery:view") ? (
                                  <>
                                    {/* <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtd/cmtdbalancequery/cmtdbalancequeryindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Balance Query
                                        </p>                                      </Link>
                                    </Dropdown.Item> */}
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtd/cmtdbalancequerysam/index"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Balance Query
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("cmtdMonthlyExpected:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtdpostdeptindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Monthly Expected
                                        </p>    </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("cmtdMonthlyExpected:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/cmtd/cmtdinterestcalculatoryearly"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Interest Calculator ( Yearly )
                                        </p>    </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              {/* <Dropdown.Item className="drop_hover"><RiArrowDropRightLine className="RiArrowDropRightLine" />Min</Dropdown.Item> */}

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Saving Deposit Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop" style={{ marginTop: "-200px" }}>
                              {
                                permissionsCheckValidation("savingAcMaster:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover" >
                                      <Link to={"/sdfd/savingacmaster/savingacmasterindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Saving A/c Master
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("sdBalanceQuery:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposite/sdwithdrowals/sdbalancequerynew"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Balance Query
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("createSdWithdrawals:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposite/sdwithdrowals/sdwithdrowalscreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Create SD Withdrawals
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("createSdWithdrawals:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposite/sdwithdrowals/sdwithdrowalsindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Approve/Reject SD Withdrawals
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("createSdWithdrawals:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sdwithdrawal/sdwithdrawalrejectedlist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" />  SD Withdrawals Rejected List
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                             
                              {
                                permissionsCheckValidation("savingDepositInterestCalculatorYearly:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sd/sdinterestcalculatoryearly"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Saving Deposit Interest Calculator ( Yearly )
                                        </p>                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("sdMinimunBalanceMonthlyExtraction:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sd/monthlyclosingnew"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Minimum Balance Monthly Extraction
                                        </p>                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("jlOut:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      {/* <Link to={"/sdfd/sdjioutdataentryindex"} className=""> */}
                                      <Link to={"/sdfd/sdjioutdataentryindexLatest"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JL Out Data Entry
                                        </p>                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/deposite/interestSd/interestmonthlyclosing"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Minimum Balance Monthly Extraction
                                  </p>                                      </Link>
                              </Dropdown.Item> */}
                              {
                                permissionsCheckValidation("jlIn:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/sdfd/sdjlinindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JL In Data Entry
                                        </p>                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                              <Dropdown className='drop-Down_ok'>
                                <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                                  {/* <p className=''> */}
                                  <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle
                                  <RiArrowDropRightLine className="RiArrowDropRightLine" />
                                  {/* </p>    */}
                                  {/* </Link> */}
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="drop_down_style second_drop">
                                  {
                                    permissionsCheckValidation("sdIdleList:view") ? (
                                      <>
                                        <Dropdown.Item className="drop_hover">
                                          <Link to={"/sdfd/sdidle/sdidleindex"} className="">
                                            <p className='p_data'>
                                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle List
                                            </p>

                                          </Link>
                                        </Dropdown.Item>
                                      </>
                                    ) : ("")
                                  }
                                  {
                                    permissionsCheckValidation("sdIdleClearance:view") ? (
                                      <>
                                        <Dropdown.Item className="drop_hover">
                                          <Link to={"/sdfd/sdclearence/sdclearenceindex"} className="">
                                            <p className='p_data'>
                                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle clearance
                                            </p>
                                          </Link>
                                        </Dropdown.Item>
                                      </>
                                    ) : ("")
                                  }
                                </Dropdown.Menu>
                              </Dropdown>
                            </Dropdown.Menu>

                          </Dropdown>
                       
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt , Payment & Journal Vouchers
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />

                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("receiptVoucher:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/receipt/receiptvouchercreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt Voucher Data Entry
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("receiptVoucher:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/receipt/receiptreconciliation"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt Approve / Reject
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("receiptVoucher:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/receipts/receiptsrejectedlist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt Rejected List
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("paymentVoucher:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/payment/paymentvouchercreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payment Voucher Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("paymentVoucher:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/payment/paymentreconciliation"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payment Approve/Reject
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("paymentVoucher:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/payment/paymentrejectedlist"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payment Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("journalVoucher:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/journalvoucher/journalvcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Journal Voucher Data Entry
                                        </p>                          </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("journalVoucher:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/jv/jvapproverejectlist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Approve/Reject
                                        </p>                          </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("journalVoucher:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/jv/jvrejectedlist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Rejected List
                                        </p>                          </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }



                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Recovery Uploading Loan , CMTD & SD
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("chequeCreation:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/recovindex"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cheque Creation
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("recoveryPosting:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/recpostindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Recovery Posting
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              
                              {
                                permissionsCheckValidation("cmtdRecoveryDuplicates:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/recupload/cmtd/cmtddupli/cmtdduplicreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & SD Recovery Duplicates
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                            
                              {
                                permissionsCheckValidation("postSheet:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/postsheetindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Post Sheet
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("suspenseSheet:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/suspensesheetindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense  Sheet
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                              {/* </Dropdown.Menu>
                </Dropdown> */}
                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan JL IN & OUT Data Entry
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("sharesLoanCmtdPostingForJvTransferIn:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/jl/jlindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Shares , Loan & CMTD Posting For JV Transfer In
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("jvTransferIn:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/jl/jlinjv/jlinjvmainindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer In Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("jvTransferOut:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/jl/jvout/jvoutindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer Out Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }




                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("refundApplication:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/srs/refunddataentry/refunddataentryindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Refund Application Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("refundApplication:update") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/srs/srsdataentryupdate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Update Refund Application Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("finalRefund:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/srs/finaldataentry/srsdataentrylist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Final Refund Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }




                           


                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("excessRefundApplication:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/excessrefund/excessrefundindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Application Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("excessRefund:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/refundentry/refundentryindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }



                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess & Short Recovery (Migration)
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("excessShortMigrationRefund:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/migrationexcess/migrationexcesscreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess & Short ( Migration ) Refund Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("excessShortMigrationRefund:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/migrationexcess/migrationdateget"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess & Short ( Migration ) Refund Approved
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }



                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> TDS
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("tdsCalculator:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/tds/tdscalindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> TDS Calculator
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("tdsCalculator:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/tds/tdscalindex/tdscalculatoryearly"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> TDS Calculator Yearly
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/pasreport/pasreportindex"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Pending List
                    </p>                        </Link>
                </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("pasRefund:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/pasrefund/pasrefundindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Refund Data Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("pasRefund:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/report/pasreport/pasreportindex"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Pending List
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("pasAmountDeductedByJv:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/pasdeductedbyjv/pasdeductedbyjvcreate"} >
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Amt Deducted By Jv
                                        </p>                        </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                            </Dropdown.Menu>
                          </Dropdown>



                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Section
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("suspenseClearanceLoancmtdSd:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/suspense/suspenseclearence/dataentrycreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense clearance  Data Entry ( Loan , CMTD , SD )
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("suspenseAmountTransferToExcessshortInLoanAcTool:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/voucher/jv/suspensetoloancmtdsd"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Amount Transfer To Excess/Short In Loan A/C

                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("loancmtdSdAmountTransferToSuspenseAc:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/recoveryupd/recovtosuscreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & SD Amt Transfer To Suspense
                                        </p>                          </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Grant
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("welfareGrant:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/welfaregrant/welfaregrantapplentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Grant Application Entry
                                        </p>

                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("welfarePayment:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/report/welfarepayement/welfarepaymentappentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Payment Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("welfarePayment:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/welfare/welfaregrantappentrylist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Payment Grant Approval
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("welfarePayment:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/welfare/welfareallrejectedlist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Payment Grant Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cash Award/Scholarship
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("cashAwardScholarshipApplication:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover" >
                                      <Link to="/applicationentrycreate" className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cash Award/Scholarship Application Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("cashAwardScholarshipCertification:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/certificationindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Certification
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("cashAwardScholarshipFinalPayment:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/certifiedindex"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Final Payment
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                           
                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery on Loan & CMTD
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("loanExcessAmtTransferToExcessRecoveryLoanCmtd:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/excessrecloancmtdjv/excessreclccreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery Loan & CMTD Added By JV
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                              {
                                permissionsCheckValidation("loanExcessAmtTransferToExcessRecoveryLoanCmtd:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/excessrefundmig/exrefmigapptransbyjv"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery Loan & CMTD Transfered By JV
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
 
                              {
                                permissionsCheckValidation("excessRecoveryOnLoanCmtdPayment:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/excessrefundmigration/excessrefundmigrationcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery on Loan & CMTD Payment Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("excessRecoveryOnLoanCmtdPayment:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/excessrefundmig/exrefmigapptable"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery on Loan & CMTD  Payments Approval
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }


                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Shares & CMTD A/c

                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("unclaimedChequeReceiptEntry:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/unclaimed/unclaimedchequereceiptentry"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Cheque Receipt Entry

                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("unclaimedShareCmtdPayment:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/unclaimsharencmtd/unclaimedshareandcmtdcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Shares & CMTD A/c Payment Data Entry

                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("unclaimedShareCmtdPayment:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/unclaimed/unclaimeddataentrydate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Shares & CMTD A/c Approval

                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("unclaimedShareCmtdPayment:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">

                                      <Link to={"/unclaimed/unclaimedsharecmtdbyjvpartialcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Shares & CMTD JV

                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }

                            </Dropdown.Menu>

                          </Dropdown>


                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )
                  }
                </div>



                <div className="navbar-nav mr-auto  ">

                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name'>Deposit</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style Ganesh_drop" >
                          {
                            permissionsCheckValidation("schemeMaster:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposite/schememaster/schememasterindex"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Scheme Master
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }

                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Receipt Data Entry
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("depositReceiptNew:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposite/depositerecdataentry/deporecdataentrycreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Receipt New Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositReceiptNew:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositrenewal/depositrenewalcreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Renewal Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositReceiptNew:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposite/depositerecapplist/deporecapplist"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit New Receipt & Renewal Receipt For Approval
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositReceiptNew:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositreceiptrejectedlist"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Receipt Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>

                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositReceiptNew:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositrenewalreceiptrejectedlist"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Renewal Receipt Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit JL In
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("jlInReceipt:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/deporeceiptjlindataentry"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Jl In Receipt Data Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("jlInReceipt:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depojlinaprv/depojlinapvindex"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Jl In Receipt Approval
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit JL Out
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("jlOutReceipt:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depojlout/depojloutcreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Jl Out Receipt Entry
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("jlOutReceipt:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depojlout/depojloutindex"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Jl Out Approve
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          {
                            permissionsCheckValidation("transferFromSdToLbs:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposit/transferfromsdtolbs/transfromsdlbs"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Transfer from SD to LBS
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("transferFromSdToRd:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposit/transferfromsdtord/transfromsdtord"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Transfer from SD to RD
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("depositInterestCalculator:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposit/depositinterestcalculator/depositeintcal"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Interest Calculator
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("intAccuredDueAmtTfdToPrinD96d100FirstDate:approval") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposite/intacctfdtoprincipaldds"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Int Acc. Tfd to Prin ( DDS / D90 )
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("mipYearEnd:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposit/mip/mipyearend"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> MIP Year End
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }


                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Withdrawal
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              {
                                permissionsCheckValidation("depositMautredWithdrawal:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/fdwithdrawal/fdwithdrawalcreate"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Mature Withdrawal
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositMautredWithdrawal:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositmaturewithdrawallist"} className="">
                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Matured Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositMautredWithdrawal:create") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/fdpremature/fdprematurewithdrowalcreate"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Pre-Mature Withdrawal
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositMautredWithdrawal:view") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositeprematuredrejectedlist"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Pre-Mature Rejected List
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                              {
                                permissionsCheckValidation("depositMautredWithdrawal:approval") ? (
                                  <>
                                    <Dropdown.Item className="drop_hover">
                                      <Link to={"/deposit/depositwithdrawalapprov/depositwithdstartend"} className="">

                                        <p className='p_data'>
                                          <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Withdrawal & Pre-Matured For Approval
                                        </p>
                                      </Link>
                                    </Dropdown.Item>
                                  </>
                                ) : ("")
                              }
                            </Dropdown.Menu>
                          </Dropdown>
                          {
                            permissionsCheckValidation("depositMautredWithdrawal:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/deposit/fdquery"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> FD Query
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("depositMautredWithdrawal:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/report/depositreportlmccdeporecquery"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit LMCC Receipt Query
                                    </p>                        </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }

                           
                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )}

                </div>

            
                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name' >  Dividend </span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="drop_down_style">
                          {
                            permissionsCheckValidation("dividendByPaymentJv:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/dividend/dividendfileupload/divfileupldindex"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Dividend File Upload
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("dividendByPaymentJv:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/dividend/dividendmaster"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Dividend ( By Payment & Jv )
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("dpoStatusQuery:view") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/report/dividendreport/dividendstatusquery"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO Status Query
                                    </p>

                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }


                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )
                  }
                </div>

                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name' > Migration</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style">
                          <Dropdown.Item className="drop_hover">
                            <Link to={"/tempmigratedata/loanappupload"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />Loan App Migration Data
                              </p>                        </Link>
                          </Dropdown.Item>
                          <Dropdown.Item className="drop_hover">
                            <Link to={"/tempmigratedata/loangrandmigrationupload"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />Loan Grant Migration Data
                              </p>                        </Link>
                          </Dropdown.Item>
                          <Dropdown.Item className="drop_hover">
                            <Link to={"tempmigratedata/openingmigrationdata"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />Opening Loan Migration
                              </p>                        </Link>
                          </Dropdown.Item>
                          <Dropdown.Item className="drop_hover">
                            <Link to={"/migration/shareacmigrationdata"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />SHARE A/C Migration
                              </p>                        </Link>
                          </Dropdown.Item>

                          <Dropdown.Item className="drop_hover">
                            <Link to={"/tempmigration/sharetranmigrationdata"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />SHARE TRANSACTION MIGRATION
                              </p>                        </Link>
                          </Dropdown.Item>

                          <Dropdown.Item className="drop_hover">
                            <Link to={"/tempmigration/lgstatusupdate"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />LG STATUS OPEN
                              </p>                        </Link>
                          </Dropdown.Item>

                          <Dropdown.Item className="drop_hover">
                            <Link to={"/tool/cmtdinteresttool"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" />CMTD INTEREST TOOL
                              </p>                        </Link>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )
                  }
                </div>
                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name' >Report</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style">
                          
                          <Dropdown className='drop-Down_ok'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Application Report
                              <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/lareport/lareportindex"} className="">

                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Application Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/lamaster"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Application Status
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/laenquiryreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Appplication Entry/Enquiry Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lacancelreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> List Of Cancellation Loan Application
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loancircularReport/loancircularrepoindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Circular
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/lapreprocessing"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Application Pending Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/lscList/lsclistdatewise"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> LSC LIST DATE WISE
                    </p>                        </Link>
                </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/lscrecords"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> LSC List ( Date Wise )
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loananalysisreport/loananalysisrepoindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Analysis Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/pendingla/pendinglalist"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Pending Loan Application Report
                    </p>                        </Link>
                </Dropdown.Item> */}


                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/reports/kaapplicationquery/laappqueryindex"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Application Query
                    </p>                        </Link>
                </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Certify Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loancertifyreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Circular ( Certify )
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/reportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Details
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreportmaster"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/neftmasterreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Register ( Bank Wise )

                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loangrantprintreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Advise
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreport/admfeereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Admission Fee Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreport/lgsummaryreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Summary
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreport/lgsummarybankreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted Summary ( Bank Wise )
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreport/stampdutyreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Stamp Duty Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/customerreport/customerreportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Customer Query
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loangrantreport/loangrantedneftList"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted NEFT List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loangrantreport/loangrantedneftlistconversion"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted NEFT List Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>



                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loangrantreport/loangrantedfileletter"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loangrantreport/dreceiptdataentryregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Granted D-Receipt Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/loanreport/loaninterestreportdatewise"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Interest Report (Date Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreportloanAnticipatedetails"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Anticipate Details
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/lgreport/fullloanbalancereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Full Loan Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/loanoutstanding/reportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Outstanding report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/loananticilistcheck"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Anticipate List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/adviceloan/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Advice (Pre-Printed)
                                  </p>                        </Link>
                              </Dropdown.Item>


                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> C.B. Entry Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cbentryreport/cbloangrantedregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  C.B. Loan Granted Register   </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>


                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharecertificate/sharecertificatereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Certificate
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharecertificate/additionalsharereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Additional Share Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharecertificate/additionalsharesummary"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Additional Share Summary
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/shareac/sharebalanceregreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Balance Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sharereport/sharesummaryindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Balance Summary
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/sharereport/shareaccountreport/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Account Statement
                                  </p>                        </Link>
                              </Dropdown.Item>


                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/shareacreport/sharebalsummary"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Balance Summary
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cmtdreport/cmtdregisterreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Register Report
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cmtdregister/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Register Report
                                  </p>                          </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/Cmtdreport/CmtdAccCloRepo"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Account Closure Interest Report
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cmtdwithoutinterest/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Without Interest Register
                                  </p>                          </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/cmtd/cmtdyearlyinterest/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Yearly Interest
                                  </p>                          </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS Refund Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srs/refundappregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Share Refund Application Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/srspendingapplicationreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Pending Share Refund Application Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/onlinerefund/onlinerefundregreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Online Share Refund Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/refundvoucher/refundvoucheracwise"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Refund Voucher (A/C NO Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/refundforwordingReport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Refund Forwarding Letter (A/C NO Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsccreport/membershiphonorablelist/memberhindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> HMA Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsrefundreport/neftfileconversion/neftfileconversionindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS NEFT File Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsrefundreport/relieflegalheirsreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Relief  To Legal Heirs Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/finalrefundneftlist/finalrefundneftlistindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS NEFT List
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/neftrefundletter/neftrefundfileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS NEFT File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/waiverofloan"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Waiver of Loan Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS CC Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/onlineccregisterreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Online CC Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsccreport/ccvoucheracwise"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> C.C. Voucher (A/C NO Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsccreport/ccletteracnowise"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> C.C. Letter ( A/C NO Wise )
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/srsreport/srsccstatusreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SRS CC Status report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/srsreport/refundvoucher/refundvoucheracwise"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> REFUND VOUCHER (A/C NO WISE)
                    </p>                        </Link>
                </Dropdown.Item>
                <Dropdown.Item className="drop_hover">
                  <Link to={"/report/srsreport/refundforwordingReport"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> REFUND FORWORDING LETTER (A/C NO WISE)
                    </p>                        </Link>
                </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />
                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/openaclist/sdopenaclist"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Opened A/C List
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/closeaclist/sdcloseaclist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Closed A/C List
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdaclive/sdaclive"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD A/C Live Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/daybooksumwd/daybooksumwd"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Day Book  Withdrawal  Summary
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/acstatementacwise/acstateacwise"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> A/C Statement (A/C NO Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                {/* {"/report/sdreport/sdacsumm/sdacsummary"}  */}
                                <Link to={"/report/sdreport/sharesummaryindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD A/C Summary
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdacsumm/sdacsummary"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD A/C Summary
                                  </p>                        </Link>
                              </Dropdown.Item> */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdacdebitbal/sdacdebitbalance"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD A/C Debit Balance
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdintlist/sdinterestlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Interest List (yearly)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdjlinreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD JL IN Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdjloutreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD JL Out Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdneftfileconversion"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Neft File Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdneftlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Neft List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdneftfileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Neft File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdabstractbookrefund"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Abstract Book-Refund
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdabstractbookdeposit"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Abstract Book-Deposit
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdreport/sdreportMinimum"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Saving Minimum Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/sd/sdyearlyinterest/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Yearly Interest
                                  </p>                          </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          {/* <Dropdown className='drop-Down_ok pt-1'>
              <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary"> */}
                          {/* <p className=''> */}
                          {/* <RiArrowDropRightLine className="RiArrowDropRightLine" /> NEFT Report                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> */}

                          {/* </p>    */}
                          {/* </Link> */}
                          {/* </Dropdown.Toggle>
              <Dropdown.Menu className="drop_down_style second_drop">

                <Dropdown.Item className="drop_hover">
                  <Link to={"/report/neftlistloan"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> NEFT List ( Loan )
                    </p>                        </Link>
                </Dropdown.Item>
                <Dropdown.Item className="drop_hover">
                  <Link to={"/report/chequelistloan"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> CHEQUE List ( Loan )
                    </p>                        </Link>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown> */}
                          {/* <Dropdown.Item className="drop_hover">
            <Link to={"/cmtdreindex"} className="">
              <p className='p_data'>
                <RiArrowDropRightLine className="RiArrowDropRightLine" /> CMTD Report Index
              </p>                        </Link>
            </Dropdown.Item> */}
                          {/* cmtdreindex */}
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Report                             <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/postsheet/postsheetreport"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Post Sheet Report
                    </p>                        </Link>
                </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdfd/sdidleclearencereport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Clearance Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdfd/sdidleneftlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Neft List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdfd/sdidleneftconversion"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Neft List Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdfd/sdidleneftfileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Neft File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/sdfd/sdidlebalancereport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> SD Idle Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Idle Report                             <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/postsheet/postsheetreport"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Post Sheet Report
                    </p>                        </Link>
                </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/lcsTransferreport/lcsTransferreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Transfer To Idle Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/lcsReceivedreport/lcsReceivedreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Received From Idle Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/lcsbalreport/lcsbalreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Idle Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/loancmtdshareidlereport/loancmtdsharetransfertoidle"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Transfer To Idle Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loancmtdshareidlereport/loancmtdsharetransferfromidle"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan , CMTD & Share Transfer From Idle Report
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              {/* <p className=''> */}
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Remittance Summary (Loan , CMTD & SD)                                  <RiArrowDropRightLine className="RiArrowDropRightLine" />

                              {/* </p>    */}
                              {/* </Link> */}
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/postsheet/postsheetreport"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Post Sheet Report
                    </p>                        </Link>
                </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/remitterreport/remitterreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> FS Due Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/RecoveryUpd/remittencereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Recovery Uploading (Remittance Summary)
                                  </p>                        </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>

                          {/* cmtdreindex */}
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> JL IN Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jailinreport/jvtransinregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer IN Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/repot/jvin/jlintransfershareregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer IN Share Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jlinreport/jlinproformareport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV In Proforma Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> JL OUT Reports                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jvoutreport/jvtransferoutregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer OUT Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/repot/jvout/jlouttransfershareregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Transfer OUT Share Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/repot/jloutreport/glacwisejvsummary"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> GL A/C Wise JV Summary
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefundreport/excessrefundappreg"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Application Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefundreport/miscellenousrefundregister"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Register (Loan & CMTD)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/excessrefundreport/refundvoucher"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Refund Voucher
                    </p>                        </Link>
                </Dropdown.Item> */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefundvoucher/excessrefundvouchereport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Voucher
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excesssrefundreport/excessrefforwordingletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund Forwarding Letter (A/c Wise)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefund/excessrefundneftlistconversion"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund NEFT List Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefund/excessrefundneftlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund NEFT List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefund/excessrefundfileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Refund File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>


                            </Dropdown.Menu>
                          </Dropdown>


                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Recovery Loan & CMTD <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrecoveryonloanandcmtd"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess Recovery On Loan & CMTD
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanaddreport/esloanaddreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Additional Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanclearreport/esloanaclearreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Clearance Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanbalreport/esloanabalreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/excessrecreport/addreport/addreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess Recovery On Loan & CMTD Additional Amt Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/excessrecreport/clereport/clereportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess Recovery On Loan & CMTD Clearance Amt Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/excessrecreport/balreport/balreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess Recovery On Loan & CMTD Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/jvsummaryreport/jvsummary"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Summary Report
                    </p>                        </Link>
                </Dropdown.Item> */}
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/jvout/jvtransferoutcmtddetails"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV TRANS OUT CMTD REPORT
                    </p>                        </Link>
                </Dropdown.Item> */}

                            </Dropdown.Menu>
                          </Dropdown>


                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess & Short Recovery (Migration)                                <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessrefundloanncmtd/excessshortrecovamt"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess & Short Recovery (Migration)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/excessshort/excessshortrecoveryadditionalamtreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess/Short Recovery Add Amt Report
                                  </p>                        </Link>
                              </Dropdown.Item> */}

                              {/* added by somnath */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanaddreport/esloanaddreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Additional Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanclearreport/esloanaclearreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Clearance Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/esloanbalreport/esloanabalreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />Excess and Short Loan (Migration) Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>


                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Journal Voucher Report                                  <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jvmasterreport/jvmasterreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Master Report
                                  </p>                        </Link>
                              </Dropdown.Item> */}
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jvreportss/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Master Report
                                  </p>                          </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/jvsummaryreport/jvsummary"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Summary Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/voucherreport/jvvouchereport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV Voucher Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/jvout/jvtransferoutcmtddetails"} >
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV TRANS OUT CMTD REPORT
                    </p>                        </Link>
                </Dropdown.Item> */}

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt & Payment Report                                  <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/receiptandpayreport/recpayreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/receiptreport/uncleared"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Uncleared Cheque List
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/receiptandpayreport/paymentregisterreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payment Register Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                {/* <Link to={"/report/voucherreport/paymentvoucherreport"} > */}
                                <Link to={"/report/voucherreport/paymentvoucherreport"} >

                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Payment Voucher Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/voucherreport/receiptvoucherreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Receipt Voucher Report
                                  </p>                        </Link>
                              </Dropdown.Item>


                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense  Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                {/* <Link to={"/report/SuspenseClearance/SuspenseClearanceReport"} > */}
                                <Link to={"/suspence/suspenceclearance/monthlysuscleindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Monthly Suspense Register (Loan , CMTD & SD)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/suspensereport/suspenseclearbychecqueneft"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense clearance Register (By Cheque & NEFT)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/suspensereport/suspenseclearbyjv"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense clearance Register (By JV)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                {/* <Link to={"/suspence/suspencebalancereport/index"} > */}
                                <Link to={"/report/suspensereport/suspensebalancerepport"} >

                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Balance Report (Loan , CMTD & SD)
                                  </p>                        </Link>
                                {/* /report/suspensereport/suspensebalancerepport */}
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/suspenseclearense/suspnseYearwisebu"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Year Wise Break-Up  (Loan , CMTD & SD)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/suspenseclearense/suspenseclearenceneftlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Clearance NEFT List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                {/* <Link to={"/suspence/suspencecleneftreport/index"} > */}
                                <Link to={"/report/suspenseclearense/suspenseclearenseneftconlist"} >

                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Clearance NEFT List Conversion
                                  </p>                        </Link>
                                {/* {"/report/suspenseclearense/suspenseclearenseneftconlist"} */}
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/suspenseclearense/suspenseclearencefileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Suspense Clearance File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Report                                <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">


                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasrecfromsurety"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Amount Recovered From Surety (Loan Granted)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasamtrecfromsurety"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Amount Recovered From Surety (SRS)
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasrefundregdatewise"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Refund Register (Datewise)
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasrrefundforletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Refund Forwarding Letter A/c No Wise
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasrefundfileletter"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Refund File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/paspendlistreport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Pending Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasrefund/pasrefundneftlistconv"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Refund NEFT List Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/pasreport/pasreportneftlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> PAS Neft List
                                  </p>                        </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>


                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Account & Finance Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/trailbalancenew"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Trial  Balance Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/ledger/ledgerStatment/ledgerStatmentlist"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> General Ledger
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/bankbook"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Bank Book / Petty Cash Book
                                  </p>
                                </Link>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>



                          {/* <Dropdown.Item className="drop_hover">
              <Link to={"/lgreportindex"} >
                <p className='p_data'>
                  <RiArrowDropRightLine className="RiArrowDropRightLine" /> PI Report
                </p>                        </Link>
            </Dropdown.Item>
            <Dropdown.Item className="drop_hover">
              <Link to={"/report/picheck/picheckreport"} >
                <p className='p_data'>
                  <RiArrowDropRightLine className="RiArrowDropRightLine" /> PI Report New
                </p>                        </Link>
            </Dropdown.Item> */}
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> ADS Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/adsreport/adsregisterreportindex"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> ADS Register    </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/adsreport/adsadvicereport"} >
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> ADS Advice    </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Overdue Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/loanoverdue/loanoverduereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Overdue Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/loan/loanoverdue/defaulterloanonly"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Defaulter List
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfarereport/welfareappentry"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Application Pending Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfarereport/welfareappentryregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Welfare Application Entry Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfarereport/welfarepaymentregreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare Payment Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfarereport/welfarepaymentsumary"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare Payment Summary
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfareport/welfareneftlist"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare Neft List
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfareport/welfareneftfilecon"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare Neft File Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/welfareport/welfarefileletter"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare  File Letter
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Cash Award Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardapppendinglist"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Pending Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardscholreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Application Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardscholpendingreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Application Pending Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardscholcertifyreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Percentage Wise Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardcertifyreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Certify Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/cashawardreport/cashawardcatewisesummary"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Cash Award/Scholarship Category wise Summary
                                  </p>                        </Link>
                              </Dropdown.Item>
                              {/* <Dropdown.Item className="drop_hover">
                  <Link to={"/report/welfarereport/welfarepaymentsumary"} className="">
                    <p className='p_data'>
                      <RiArrowDropRightLine className="RiArrowDropRightLine" />  Welfare Payment Summary
                    </p>                        </Link>
                </Dropdown.Item> */}
                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/depositlivereport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Deposit Live Report
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/deposit/depositreceiptregisterreport"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Receipt Register
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositereport/depositMatwithdrawlregister"} className="">
                                  {/* /report/depositreport/depowithdreg */}
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Mature Withdrawal Register
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositereport/depositPreMatwithdrawlregister"} className="">
                                  {/* /report/deposit/fdprematurewithdrawalreport */}
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Pre-Mature Withdrawal
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/intacrdduebutnotpaid"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Int Accrued Due But Not Paid
                                  </p>                        </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/depositmaturebutnotpaid"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposits Matured But Not Paid
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/depositmaturityregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposits Maturity Register
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/statmentsofdepositaccounts"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Statements of Deposit Accounts
                                  </p>
                                </Link>
                              </Dropdown.Item>
                              {/* added by somnath */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositereport/depositerenewalregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Renewal Register
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositereport/depositwithdrawlregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Withdrawal Register
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/adrrindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> All Deposit Receipt Received From Other Division Report By JV
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/adrtindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> All Deposit Receipt Transfer TO Other Division Report By JV
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/adjlindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> All Deposit JL IN & Out Summary
                                  </p>
                                </Link>
                              </Dropdown.Item> */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/interestrfwindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Interest Register Frequency Wise Report
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/depositInterestregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Interest Register
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreport/depositInterestMip"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Interest Register - (MIP)
                                  </p>
                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/re"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> All Deposit Vouchers
                                  </p>                          </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/depositreceipt/print"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Deposit Receipt
                                  </p>                          </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> Unclaimed Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              {/* <Dropdown.Item className="drop_hover">
                                <Link to={"/unclaimedreport/unclaimedregister"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Unclaimed Register Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/unclaimedreport/yearwiseucpayment"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Year Wise Unclaimed Payment
                                  </p>                        </Link>
                              </Dropdown.Item> */}

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/unclaimedreport/addreport/addreportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Unclaimed Share and CMTD Additional Amount Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/unclaimedreport/clereport/clereportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Unclaimed Share and CMTD Clearance Amount Report
                                  </p>                        </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/unclaimedreport/balreport/balreportindex"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" />  Unclaimed Share and CMTD Balance Report
                                  </p>    </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>
                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/dividendneftlist"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO Neft List
                                  </p>

                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/dividendneftlistconversion"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO Neft List Conversion
                                  </p>

                                </Link>
                              </Dropdown.Item>

                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/dividendfileletter"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO File Letter
                                  </p>

                                </Link>
                              </Dropdown.Item>
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/dpopaidunpaidpara"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> DPO Paid / UnPaid List
                                  </p>

                                </Link>
                              </Dropdown.Item>


                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> TDS Report                                   <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/panwiseinteresttds/index"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Pan Wise Interest TDS List
                                  </p>                          </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>

                          <Dropdown className='drop-Down_ok pt-1'>
                            <Dropdown.Toggle as={CustomToggle} className="pt-2" id="dropdown-button-example1" variant="secondary">
                              <RiArrowDropRightLine className="RiArrowDropRightLine" /> NEFT LIST                                 <RiArrowDropRightLine className="RiArrowDropRightLine" />


                            </Dropdown.Toggle>
                            <Dropdown.Menu className="drop_down_style second_drop">
                              <Dropdown.Item className="drop_hover">
                                <Link to={"/report/neftconverlist"} className="">
                                  <p className='p_data'>
                                    <RiArrowDropRightLine className="RiArrowDropRightLine" /> Neft List Conversion
                                  </p>                        </Link>
                              </Dropdown.Item>

                            </Dropdown.Menu>
                          </Dropdown>


                        </Dropdown.Menu>


                      </Dropdown>


                    </li>
                  )
                  }
                </div>
                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name' > Developer Tool</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style">
                          {
                            permissionsCheckValidation("jvpaymentreceiptCreateForDevelopers:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/voucher/jvpayreccreate"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> JV/Payment/Receipt Create
                                    </p>                          </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("adjJvForUser:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/voucher/jv/masterjvcreateall"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Adjustment Jv
                                    </p>                          </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("excessAmountCreditByJv:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/voucher/excessamountcreditbyjv"} className="">
                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Excess Amt Credit By JV
                                    </p>                          </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/createnewlgcreate"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Create Fake LG
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/createfakecertified"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Create Fake Certified
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }
                          {
                            permissionsCheckValidation("role:create") ? (
                              <>
                                <Dropdown.Item className="drop_hover">
                                  <Link to={"/createfakeloanapplication"} className="">

                                    <p className='p_data'>
                                      <RiArrowDropRightLine className="RiArrowDropRightLine" /> Create Fake Loan Application
                                    </p>
                                  </Link>
                                </Dropdown.Item>
                              </>
                            ) : ("")
                          }

                          {/* <>
                            <Dropdown.Item className="drop_hover">
                              <Link to={"/loan/loangrantstatusupdate"} className="">
                                <p className='p_data'>
                                  <RiArrowDropRightLine className="RiArrowDropRightLine" /> Loan Status Update
                                </p>                          </Link>
                            </Dropdown.Item>
                          </> */}

                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )
                  }
                </div>
                <div className="navbar-nav mr-auto ">
                  {currentUser && (
                    <li className="nav-item">
                      <Dropdown className='main_drop' style={{ padding: "9px 14px 9px 14px" }}>
                        <Dropdown.Toggle className="" as={CustomToggle} id="dropdown-basic">
                          <span className='master_name' >Operations</span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="drop_down_style">
                          <Dropdown.Item className="drop_hover">
                            <Link to={"/operations/backupOperation"} className="">
                              <p className='p_data'>
                                <RiArrowDropRightLine className="RiArrowDropRightLine" /> Backup
                              </p>                          </Link>
                          </Dropdown.Item>


                        </Dropdown.Menu>
                      </Dropdown>
                    </li>
                  )
                  }
                </div>


                {/* <div className="navbar-nav mr-auto second_padding ">

                  {currentUser ? (
                    <div className="navbar-nav ml-auto ms-auto">

                      <li className="nav-item" >
                        <a href="/" className="nav-link" onClick={logOut}>
                          <RiLogoutBoxRLine className="person-Icon_Rupee" />  <span >LogOut</span><RiArrowDropDownFill style={style} />
                        </a>
                      </li>
                    </div>
                  ) : (
                    <div className="navbar-nav ml-auto">

                    </div>
                  )}
                </div> */}

              </ScrollMenu>
            </nav>
          </>
        )}


        {
          !isLoginPage && (
            <>
              <div className="back_ground" >
                {/* <Routes> */}
                {/* <Route index element={<Login />} />
            <Route path="" element={<Login />} /> */}

                {/* <Route path='/noaccess' element={<NoAccess />}> */}

                {/* <Route path="/roles/rolescreate" element={<ProtectedRoute moduleName="roles" type="create" permissions={allPermission} >
                    <RolesIndex />
                  </ProtectedRoute>} /> */}
                <Routes>
                  {/* LOGIN PAGE */}
                  {/* <Route
                path="/login"
                element={
                  currentuser ? <Navigate to="/home" replace /> : <>
                    {console.log("login")}
                    <Login2></Login2>

                  </>
                }
              /> */}

                  {/* DEFAULT: Redirect / to either home or login */}
                  {/* <Route
                path="/"
                element={
                  currentuser ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />
                }
              /> */}

                  {/* Private (protected) routes */}






                  {/* </Routes>


              <Routes> */}
                  <Route path="/noaccess" element={<NoAccess />} />

                  {/* <Route
                  path="/home"
                  element={
                    <ProtectedRoute
                      moduleName="customer"
                      type="create"
                      permissions={allPermission}
                    >
                      <Home />
                    </ProtectedRoute>
                  }
                /> */}
                  <Route path="/home" element={<ProtectedRoute moduleName="customer:view"> <Home /> </ProtectedRoute>} />
                  <Route path="/customer/customerpaginationindex" element={<ProtectedRoute moduleName="customer:view"> <CustomerPagination /> </ProtectedRoute>} />
                  <Route path="/customer-create" element={<ProtectedRoute moduleName="customer:create"> <CustomerCreate /> </ProtectedRoute>} />
                  <Route path="/customer/customermasteredit" element={<ProtectedRoute moduleName="customer:update"> <CustomerMasterEdit /> </ProtectedRoute>} />
                  <Route path="/ledgerone-create" element={<ProtectedRoute moduleName="ledger:create"> <LedgerOneCreate /> </ProtectedRoute>} />
                  <Route path="/ledgerone/ledgeroneedit/:id" element={<ProtectedRoute moduleName="ledger:update"> <LedgerOneEdit /> </ProtectedRoute>} />
                  <Route path="/ledgeroneindex" element={<ProtectedRoute moduleName="ledger:view"> <LedgerOneIndex /> </ProtectedRoute>} />
                  <Route path="/newloan/newloanapp/newloanappcreate" element={<ProtectedRoute moduleName="newLoan:create"> <NewLoanAppCreate /> </ProtectedRoute>} />
                  <Route path="/loanapp-create" element={<ProtectedRoute moduleName="loanApp:create"> <LoanAppCreate /> </ProtectedRoute>} />
                  <Route path="/loanapp/loanappview/:id" element={<ProtectedRoute moduleName="loanApp:view"> <LoanAppView /> </ProtectedRoute>} />
                  <Route path="/loancertify/loancertifycreate" element={<ProtectedRoute moduleName="loanCertify:create"> <LoanCertifyCreate /> </ProtectedRoute>} />
                  <Route path="/loancertify/loanRecertifyedit/:id" element={<ProtectedRoute moduleName="loanCertify:update"> <LoanRecertifyEdit /> </ProtectedRoute>} />
                  <Route path="/loancertify/loanCertifyView/:id" element={<ProtectedRoute moduleName="loanCertify:view"> <LoanCertifyView /> </ProtectedRoute>} />
                  <Route path="/loangranted/loangranted-create" element={<ProtectedRoute moduleName="loanGrant:create"> <LoanGrantedCreate /> </ProtectedRoute>} />
                  <Route path="/loan/loancbentry/loancbentrycreate" element={<ProtectedRoute moduleName="loanCb:create"> <LoanCBEntryCreate /> </ProtectedRoute>} />
                  <Route path="/report/fromBalancequery" element={<ProtectedRoute moduleName="loanBalanceQuery:view"> <FromBalanceQuery /> </ProtectedRoute>} />
                  <Route path="/report/fullbalancequery" element={<ProtectedRoute moduleName="fullLoanQuery:view"> <FullBalanceQuery /> </ProtectedRoute>} />
                  <Route path="/loan/outstandingloanbalancequery" element={<ProtectedRoute moduleName="outstandingLoanBalanceQuery:view"> <OutloanBalQuery /> </ProtectedRoute>} />
                  <Route path="/loan/suretydetails/suretydetailsindex" element={<ProtectedRoute moduleName="suretyDetails:view"> <SuretyDetailsIndex /> </ProtectedRoute>} />
                  <Route path="/loancontrol/loancontroldebyjv" element={<ProtectedRoute moduleName="loanContralAmountDebitByJv:create"> <LoanCoDeByJvCre /> </ProtectedRoute>} />
                  <Route path="/suretyreplace/suretyreplacecreate" element={<ProtectedRoute moduleName="suretyReplacement:create"> <SuretyRCreate /> </ProtectedRoute>} />
                  <Route path="/emirestructure" element={<ProtectedRoute moduleName="changeNoOfInstallments:create"> <EmiRestIndex /> </ProtectedRoute>} />
                  <Route path="/loanApp/interestcalculator/interestcal" element={<ProtectedRoute moduleName="loanInterestCalculator:create"> <InterestCal /> </ProtectedRoute>} />
                  <Route path="/loan/amendeddeductionstatement/adsdataentrycreate" element={<ProtectedRoute moduleName="ads:create"> <ADSDataEntryCreate /> </ProtectedRoute>} />
                  <Route path="/shareacindex" element={<ProtectedRoute moduleName="shareAc:view"> <ShareAcIndex /> </ProtectedRoute>} />
                  <Route path="/shareaccreate" element={<ProtectedRoute moduleName="shareAc:create"> <ShareAcCreate /> </ProtectedRoute>} />
                  <Route path="/share/shareincre/shareincreindex" element={<ProtectedRoute moduleName="shareIncrementShare:view"> <ShareIncreIndex /> </ProtectedRoute>} />
                  <Route path="/share/sharedivident/sharedividentindex" element={<ProtectedRoute moduleName="shareDividend:create"> <ShareDividentIndex /> </ProtectedRoute>} />
                  <Route path="/share/sharebalquery/sharebalqueryindex" element={<ProtectedRoute moduleName="shareBalanceQuery:view"> <ShareBalQueIndex /> </ProtectedRoute>} />
                  <Route path="/sharetoidle/sharetoidlecreate" element={<ProtectedRoute moduleName="loanCmtdshareTransferToLoancmtdshareIdle:create"> <ShareToShareIdleCreate /> </ProtectedRoute>} />
                  <Route path="/sharetoidle/shareloancmtdentryidletable" element={<ProtectedRoute moduleName="loanCmtdshareTransferToLoancmtdshareIdle:view"> <SLCDateEntryIdle /> </ProtectedRoute>} />
                  <Route path="/shareloancmtd/shareloancmtdidleview/:id" element={<ProtectedRoute moduleName="loanCmtdshareTransferToLoancmtdshareIdle:view"> <ShareIdleById /> </ProtectedRoute>} />
                  <Route path="/idletoshareloancmtd/idletoshareloancmtdcreate" element={<ProtectedRoute moduleName="loancmtdshareIdleToLoanCmtdshareAc:create"> <IdleToSLCCreate /> </ProtectedRoute>} />
                  <Route path="/idletoshareloancmtd/idletoshareloancmtddateentry" element={<ProtectedRoute moduleName="loancmtdshareIdleToLoanCmtdshareAc:view"> <IdleToLCSDateEntry /> </ProtectedRoute>} />
                  <Route path="/idletoshareloancmtd/idletoslcbyid/:id" element={<ProtectedRoute moduleName="loancmtdshareIdleToLoanCmtdshareAc:approval"> <IdleToLSCById /> </ProtectedRoute>} />
                  <Route path="/cmtdacindex" element={<ProtectedRoute moduleName="cmtdAc:view"> <CmtdAcIndex /> </ProtectedRoute>} />
                  <Route path="/cmtdaccreate" element={<ProtectedRoute moduleName="cmtdAc:create"> <CmtdAcCreate /> </ProtectedRoute>} />
                  <Route path="/cmtdacview/:id" element={<ProtectedRoute moduleName="cmtdAc:view"> <CmtdAcView /> </ProtectedRoute>} />
                  <Route path="/cmtd/cmtdinterest/cmtdinterestindex" element={<ProtectedRoute moduleName="cmtdInterestCalculator:view"> <CmtdInterestIndex /> </ProtectedRoute>} />
                  <Route path="/cmtd/cmtdbalancequery/cmtdbalancequeryindex" element={<ProtectedRoute moduleName="cmtdBalanceQuery:view"> <CmtdBalQueryIndex /> </ProtectedRoute>} />
                  <Route path="/cmtdpostdeptindex" element={<ProtectedRoute moduleName="cmtdMonthlyExpected:approval"> <CmtdPostDepIndex /> </ProtectedRoute>} />
                  <Route path="/cmtd/cmtdinterestcalculatoryearly" element={<ProtectedRoute moduleName="cmtdMonthlyExpected:approval"> <CmtdInterestCalculatorYearly /> </ProtectedRoute>} />

                  <Route path="/cmtd/cmtdinterestcalculatoryearlylist/:startDate/:endDate/:openingStartDate/:openingEndDate/:tdsEndDate" element={<ProtectedRoute moduleName="cmtdMonthlyExpected:approval"> <CmtdInterestYearlyList /> </ProtectedRoute>} />




                  <Route path="/sdfd/savingacmaster/savingacmasterindex" element={<ProtectedRoute moduleName="savingAcMaster:view"> <SavingAcMasterIndex /> </ProtectedRoute>} />
                  <Route path="/sdfd/savingacmaster/savingacmastercreate" element={<ProtectedRoute moduleName="savingAcMaster:create"> <SavingAcMasterCreate /> </ProtectedRoute>} />
                  <Route path="/deposite/sdwithdrowals/sdbalancequery" element={<ProtectedRoute moduleName="sdBalanceQuery:view"> <SdBalanceQueryIndex /> </ProtectedRoute>} />
                  <Route path="/deposite/sdwithdrowals/sdwithdrowalscreate" element={<ProtectedRoute moduleName="createSdWithdrawals:create"> <SdWithCreate /> </ProtectedRoute>} />
                  <Route path="/deposite/sdwithdrowals/sdwithdrowalsindex" element={<ProtectedRoute moduleName="createSdWithdrawals:view"> <SdWithIndex /> </ProtectedRoute>} />
                  <Route path="/deposite/sdwithdrowals/sdwithdrowalsview/:id" element={<ProtectedRoute moduleName="createSdWithdrawals:view"> <SdWithView /> </ProtectedRoute>} />
                  <Route path="/sdwithdrawal/sdwithdrawalrejectedlist" element={<ProtectedRoute moduleName="createSdWithdrawals:view"> <SdWithRejectedlist /> </ProtectedRoute>} />
                  <Route path="/sdwithdrawal/sdwithdrawalrejectedupdate/:id" element={<ProtectedRoute moduleName="createSdWithdrawals:view"> <SdWithRejUpdate /> </ProtectedRoute>} />
                  <Route path="/deposite/interestSd/interestSdindex" element={<ProtectedRoute moduleName="savingDepositInterestCalculatorYearly:view"> <InterestSdIndex /> </ProtectedRoute>} />


                  <Route path="/sd/sdinterestcalculatoryearly" element={<ProtectedRoute moduleName="savingDepositInterestCalculatorYearly:view"> <SdIntCalYearlyindex /> </ProtectedRoute>} />
                  <Route path="/sd/sdinterestcalculatorapprov/:startDate/:endDate" element={<ProtectedRoute moduleName="savingDepositInterestCalculatorYearly:view"> <SdIntCalYearlyApprov /> </ProtectedRoute>} />


                  <Route path="/sd/monthlyclosingnew" element={<ProtectedRoute moduleName="sdMinimunBalanceMonthlyExtraction:view"> <MonthlyClosingNew /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdjioutdataentryindex" element={<ProtectedRoute moduleName="jlOut:view"> <SdJlOutDataEntryIndex /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdjioutdataentryindexLatest" element={<ProtectedRoute moduleName="jlOut:view"> <SamSDFDIndextable /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdjioutdataentrycreate" element={<ProtectedRoute moduleName="jlOut:create"> <SDJlOutEntryCreate /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdjlinindex" element={<ProtectedRoute moduleName="jlIn:view"> <SdjlInIndex /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdjlincreate" element={<ProtectedRoute moduleName="jlIn:create"> <SdjlInCreate /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdidle/sdidleindex" element={<ProtectedRoute moduleName="sdIdleList:view"> <SdIdleIndex /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdclearence/sdclearenceindex" element={<ProtectedRoute moduleName="sdIdleClearance:view"> <SdClearenceIndex /> </ProtectedRoute>} />
                  <Route path="/sdfd/sdclearence/sdclearencecreate" element={<ProtectedRoute moduleName="sdIdleClearance:create"> <SdClearenceCreate /> </ProtectedRoute>} />
                  <Route path="/voucher/receipt/receiptvouchercreate" element={<ProtectedRoute moduleName="receiptVoucher:create"> <ReceiptVCreate /> </ProtectedRoute>} />
                  <Route path="/voucher/receipt/receiptreconciliation" element={<ProtectedRoute moduleName="receiptVoucher:view"> <ReceiptReconciliation /> </ProtectedRoute>} />
                  <Route path="/voucher/receipts/receiptsrejectupdate/:id" element={<ProtectedRoute moduleName="receiptVoucher:update"> <ReceiptsRejectUpdate /> </ProtectedRoute>} />
                  <Route path="/voucher/receipt/reconcilationview/:startDate/:endDate/:bankId/:transactionType/:selectType/:approvalStatus/:id" element={<ProtectedRoute moduleName="receiptVoucher:view"> <ReceiptReconView /> </ProtectedRoute>} />
                  <Route path="/voucher/payment/paymentvouchercreate" element={<ProtectedRoute moduleName="paymentVoucher:create"> <PaymentVoucherCreate /> </ProtectedRoute>} />
                  <Route path="/voucher/payment/paymentreconciliation" element={<ProtectedRoute moduleName="paymentVoucher:view"> <PaymentReconciliation /> </ProtectedRoute>} />
                  <Route path="/voucher/payment/paymentrejecteupdate/:id" element={<ProtectedRoute moduleName="paymentVoucher:update"> <PaymentRejectUpdate /> </ProtectedRoute>} />
                  <Route path="/voucher/payment/paymentvoucherbyid/:id" element={<ProtectedRoute moduleName="paymentVoucher:view"> <PaymentVoucherById /> </ProtectedRoute>} />
                  <Route path="/voucher/journalvoucher/journalvcreate" element={<ProtectedRoute moduleName="journalVoucher:create"> <JournalVCreate /> </ProtectedRoute>} />
                  <Route path="/voucher/jv/jvupdate/:id" element={<ProtectedRoute moduleName="journalVoucher:update"> <JvUpdate /> </ProtectedRoute>} />
                  <Route path="/voucher/jv/jvgetbyidview/:id" element={<ProtectedRoute moduleName="journalVoucher:view"> <JvGetByIdView /> </ProtectedRoute>} />
                  <Route path="/recovindex" element={<ProtectedRoute moduleName="chequeCreation:view"> <RecovIndex /> </ProtectedRoute>} />
                  <Route path="/recovcreate" element={<ProtectedRoute moduleName="chequeCreation:create"> <RecovCreate /> </ProtectedRoute>} />
                  <Route path="/recpostindex" element={<ProtectedRoute moduleName="recoveryPosting:view"> <RecPostIndex /> </ProtectedRoute>} />
                  <Route path="/recpostcreate" element={<ProtectedRoute moduleName="recoveryPosting:create"> <RecPostCreate /> </ProtectedRoute>} />
                  <Route path="/recpostview/:rId" element={<ProtectedRoute moduleName="recoveryPosting:create"> <RecPostView /> </ProtectedRoute>} />
                  <Route path="/recupload/cmtd/cmtddupli/cmtdduplicreate" element={<ProtectedRoute moduleName="cmtdRecoveryDuplicates:view"> <CmtdDupliCreate /> </ProtectedRoute>} />
                  <Route path="/postsheetindex" element={<ProtectedRoute moduleName="postSheet:view"> <PostSheetIndex /> </ProtectedRoute>} />
                  <Route path="/suspensesheetindex" element={<ProtectedRoute moduleName="suspenseSheet:view"> <SuspenseSheetIndex /> </ProtectedRoute>} />
                  <Route path="/jl/jlindex" element={<ProtectedRoute moduleName="sharesLoanCmtdPostingForJvTransferIn:view"> <JlInIndex /> </ProtectedRoute>} />
                  <Route path="/jl/jlcreate" element={<ProtectedRoute moduleName="sharesLoanCmtdPostingForJvTransferIn:create"> <JlCreate /> </ProtectedRoute>} />
                  <Route path="/jl/jlinjv/jlinjvmainindex" element={<ProtectedRoute moduleName="jvTransferIn:view"> <JailInJvMainIndex /> </ProtectedRoute>} />
                  <Route path="/jlib/jlinjv/jlinjvindex" element={<ProtectedRoute moduleName="jvTransferIn:create"> <JlInJvIndex /> </ProtectedRoute>} />
                  <Route path="/jl/jvout/jvoutindex" element={<ProtectedRoute moduleName="jvTransferOut:view"> <JlOutIndex /> </ProtectedRoute>} />
                  <Route path="/jl/jvout/jvoutcreate" element={<ProtectedRoute moduleName="jvTransferOut:create"> <JlOutCreate /> </ProtectedRoute>} />
                  <Route path="/srs/refunddataentry/refunddataentryindex" element={<ProtectedRoute moduleName="refundApplication:view"> <RefundDataEntryIndex /> </ProtectedRoute>} />
                  <Route path="/srs/refunddataentry/refunddataentrycreate" element={<ProtectedRoute moduleName="refundApplication:create"> <RefundDataEntryCreate /> </ProtectedRoute>} />
                  <Route path="/srs/srsdataentryupdate" element={<ProtectedRoute moduleName="refundApplication:update"> <RefundDataEntryUpdate /></ProtectedRoute>} />
                  <Route path="/srs/finaldataentry/srsdataentrylist" element={<ProtectedRoute moduleName="finalRefund:view"> <SrsDataEntryList /></ProtectedRoute>} />
                  <Route path="/srs/finaldataentry/finaldataentryindex" element={<ProtectedRoute moduleName="finalRefund:create"> <FinaldataEntryIndex /></ProtectedRoute>} />
                  <Route path="/srs/finaldataentryview/:id" element={<ProtectedRoute moduleName="finalRefund:view"> <FinalDataEntryView /></ProtectedRoute>} />
                  <Route path="/excessrefund/excessrefundindex" element={<ProtectedRoute moduleName="excessRefundApplication:view"> <ExcessRIndex /></ProtectedRoute>} />
                  <Route path="/excessrefund/excessrefundcreate" element={<ProtectedRoute moduleName="excessRefundApplication:create"> <ExcessRCreate /></ProtectedRoute>} />
                  <Route path="/refundentry/refundentryindex" element={<ProtectedRoute moduleName="excessRefund:view"> <Refundentryindex /></ProtectedRoute>} />
                  <Route path="/refundentry/refundentrycreate" element={<ProtectedRoute moduleName="excessRefund:create"> <RefundEntryCreate /></ProtectedRoute>} />
                  <Route path="/migrationexcess/migrationexcesscreate" element={<ProtectedRoute moduleName="excessShortMigrationRefund:create"> <MigrationExcessCreate /></ProtectedRoute>} />
                  <Route path="/migrationexcess/migrationdateget" element={<ProtectedRoute moduleName="excessShortMigrationRefund:view"> <MigrationDateGet /></ProtectedRoute>} />
                  <Route path="/deposit/tds/tdscalindex" element={<ProtectedRoute moduleName="tdsCalculator:view"> <TdsCalIndex /></ProtectedRoute>} />
                  <Route path="/deposit/tds/tdscalindex/tdscalculatoryearly" element={<ProtectedRoute moduleName="tdsCalculator:view"> <TdsCalculateYearly /></ProtectedRoute>} />
                  <Route path="/deposit/tds/tdscalindex/tdscalculatoryearlycheck/:financialyear" element={<ProtectedRoute moduleName="tdsCalculator:view"> <TdsCalculateYearlyCheck /></ProtectedRoute>} />


                  <Route path="/pasrefund/pasrefundindex" element={<ProtectedRoute moduleName="pasRefund:view"> <PasRefundIndex /></ProtectedRoute>} />
                  <Route path="/pasrefund/pasrefundcreate" element={<ProtectedRoute moduleName="pasRefund:create"> <PasRefundCreate /></ProtectedRoute>} />
                  <Route path="/suspense/suspenseclearence/dataentrycreate" element={<ProtectedRoute moduleName="suspenseClearanceLoancmtdSd:create"> <SusClearEntryCreate /></ProtectedRoute>} />
                  <Route path="/voucher/jv/suspensetoloancmtdsd" element={<ProtectedRoute moduleName="suspenseAmountTransferToExcessshortInLoanAcTool:create"> <SusToLCSD /></ProtectedRoute>} />
                  <Route path="/recoveryupd/recovtosuscreate" element={<ProtectedRoute moduleName="loancmtdSdAmountTransferToSuspenseAc:create"> <RecovToSusCreate /></ProtectedRoute>} />
                  <Route path="/welfaregrant/welfaregrantapplentry" element={<ProtectedRoute moduleName="welfareGrant:create"> <WelfareGrantAppEnt /></ProtectedRoute>} />
                  <Route path="/report/welfarepayement/welfarepaymentappentry" element={<ProtectedRoute moduleName="welfarePayment:create"> <WelfarePayAppEntry /></ProtectedRoute>} />
                  <Route path="/welfare/welfaregrantupdate/:id" element={<ProtectedRoute moduleName="welfarePayment:update"> <WelfareGrantUpdate /></ProtectedRoute>} />
                  <Route path="/welfare/welfarepayapproval/:id" element={<ProtectedRoute moduleName="welfarePayment:view"> <WelfarePaymentApproval /></ProtectedRoute>} />
                  <Route path="/applicationentrycreate" element={<ProtectedRoute moduleName="cashAwardScholarshipApplication:create"> <AppEntryCreate /></ProtectedRoute>} />
                  <Route path="/certificationindex" element={<ProtectedRoute moduleName="cashAwardScholarshipCertification:create"> <CertiIndex /></ProtectedRoute>} />
                  <Route path="/certifiedindex" element={<ProtectedRoute moduleName="cashAwardScholarshipFinalPayment:create"> <CertifiedIndex /></ProtectedRoute>} />
                  <Route path="/excessrecloancmtdjv/excessreclccreate" element={<ProtectedRoute moduleName="loanExcessAmtTransferToExcessRecoveryLoanCmtd:create"> <ExrecLoanCmtdJvcreate /></ProtectedRoute>} />
                  <Route path="/excessrefundmigration/excessrefundmigrationcreate" element={<ProtectedRoute moduleName="excessRecoveryOnLoanCmtdPayment:create"> <ExrefMigCreate /></ProtectedRoute>} />
                  <Route path="/excessrefundmig/exrefmigapproval/:id" element={<ProtectedRoute moduleName="excessRecoveryOnLoanCmtdPayment:view"> <ExRefMigApp /></ProtectedRoute>} />
                  <Route path="/unclaimed/unclaimedchequereceiptentry" element={<ProtectedRoute moduleName="unclaimedChequeReceiptEntry:create"> <UnclaimedChequeRec /></ProtectedRoute>} />
                  <Route path="/unclaimsharencmtd/unclaimedshareandcmtdcreate" element={<ProtectedRoute moduleName="unclaimedShareCmtdPayment:create"> <UnclaimSharNCCreate /></ProtectedRoute>} />
                  <Route path="/deposite/schememaster/schememasterindex" element={<ProtectedRoute moduleName="schemeMaster:view"> <SchemeMasterIndex /></ProtectedRoute>} />
                  <Route path="/deposite/schememaster/schememastercreate" element={<ProtectedRoute moduleName="schemeMaster:create"> <SchemeMastCreate /></ProtectedRoute>} />
                  <Route path="/deposite/depositerecdataentry/deporecdataentrycreate" element={<ProtectedRoute moduleName="depositReceiptNew:create"> <DepoRecEntryCreate /></ProtectedRoute>} />
                  <Route path="/deposit/depositrenewal/depositrenewalcreate" element={<ProtectedRoute moduleName="depositReceiptNew:create"> <DepositRenewalCreate /></ProtectedRoute>} />
                  <Route path="/deposite/depositerecapplist/deporecapplist" element={<ProtectedRoute moduleName="depositReceiptNew:approval"> <DepoRecAppRegList /></ProtectedRoute>} />
                  <Route path="/deposit/depositrecrejectupdate/:id" element={<ProtectedRoute moduleName="schemeMaster:update"> <DepoRecRejUpdate /></ProtectedRoute>} />
                  <Route path="/deposit/deporeceiptjlindataentry" element={<ProtectedRoute moduleName="jlInReceipt:create"> <JlInReceiptDataEntry /></ProtectedRoute>} />
                  <Route path="/deposit/depojlinaprv/depojlinapvindex" element={<ProtectedRoute moduleName="jlInReceipt:view"> <DepoJlInApvInd /></ProtectedRoute>} />
                  <Route path="/deposit/depojlout/depojloutcreate" element={<ProtectedRoute moduleName="jlOutReceipt:create"> <DepoJlOutCreate /></ProtectedRoute>} />
                  <Route path="/deposit/depojlout/depojloutindex" element={<ProtectedRoute moduleName="jlOutReceipt:view"> <DepoJlOutIndex /></ProtectedRoute>} />
                  <Route path="/deposit/transferfromsdtolbs/transfromsdlbs" element={<ProtectedRoute moduleName="transferFromSdToLbs:create"> <TransFromSdLbs /></ProtectedRoute>} />
                  <Route path="/deposit/transferfromsdtord/transfromsdtord" element={<ProtectedRoute moduleName="transferFromSdToRd:create"> <TransFromSdRd /></ProtectedRoute>} />
                  <Route path="/deposit/depositinterestcalculator/depositeintcal" element={<ProtectedRoute moduleName="depositInterestCalculator:create"> <DepositeIntCal /></ProtectedRoute>} />
                  <Route path="/deposite/intacctfdtoprincipaldds" element={<ProtectedRoute moduleName="intAccuredDueAmtTfdToPrinD96d100FirstDate:create"> <IntAccTfdprindds /></ProtectedRoute>} />
                  <Route path="/deposit/mip/mipyearend" element={<ProtectedRoute moduleName="mipYearEnd:create"> <MipYearEnd /></ProtectedRoute>} />
                  <Route path="/deposit/fdwithdrawal/fdwithdrawalcreate" element={<ProtectedRoute moduleName="depositMautredWithdrawal:create"> <FdWithCreate /></ProtectedRoute>} />
                  <Route path="/deposit/depositprematuretwithdrawalrejectupdate/:id/:scheme_Type" element={<ProtectedRoute moduleName="depositMautredWithdrawal:update"> <DepoPreMatRejUpdate /></ProtectedRoute>} />
                  <Route path="/deposit/fdpremature/fdprematurewithdrowalcreate" element={<ProtectedRoute moduleName="depositMautredWithdrawal:create"> <FdPreMatWithCreate /></ProtectedRoute>} />
                  <Route path="/deposit/depositmaturetwithdrawalrejectupdate/:id/:scheme_Type" element={<ProtectedRoute moduleName="depositMautredWithdrawal:create"> <DepoMatWtUpdate /></ProtectedRoute>} />
                  <Route path="/deposit/depositwithdrawalapprov/depositwithdstartend" element={<ProtectedRoute moduleName="depositMautredWithdrawal:view"> <DepositWithStartEnd /></ProtectedRoute>} />
                  <Route path="/deposit/fdquery" element={<ProtectedRoute moduleName="fdQuery:view"> <FDQuery /></ProtectedRoute>} />
                  <Route path="/report/depositreportlmccdeporecquery" element={<ProtectedRoute moduleName="depositLmccReceiptQuery:view"> <LmccDRQ /></ProtectedRoute>} />
                  <Route path="/dividend/dividendfileupload/divfileupldindex" element={<ProtectedRoute moduleName="dividendByPaymentJv:create"> <DivFileUpldIndex /></ProtectedRoute>} />
                  <Route path="/dividend/dividendmaster" element={<ProtectedRoute moduleName="dividendByPaymentJv:create"> <DividendMaster /></ProtectedRoute>} />
                  <Route path="/report/dividendreport/dividendstatusquery" element={<ProtectedRoute moduleName="dpoStatusQuery:view"> <DividendStatusQuery /></ProtectedRoute>} />
                  <Route path="/voucher/jvpayreccreate" element={<ProtectedRoute moduleName="jvpaymentreceiptCreateForDevelopers:create"> <JvPayRecCreate /></ProtectedRoute>} />
                  <Route path="/voucher/jv/masterjvcreateall" element={<ProtectedRoute moduleName="adjJvForUser:create"> <MasterJvCreateAll /></ProtectedRoute>} />
                  <Route path="/voucher/excessamountcreditbyjv" element={<ProtectedRoute moduleName="excessAmountCreditByJv:create"> <ExcessAmtCreditByJv /></ProtectedRoute>} />


                  <Route path="/pasdeductedbyjv/pasdeductedbyjvcreate" element={<ProtectedRoute moduleName="pasAmountDeductedByJv:create"> <PasDedByJvCreate /></ProtectedRoute>} />
                  <Route path="/welfare/welfarepaylisttable/:sdate/:edate" element={<ProtectedRoute moduleName="welfarePayment:view"> <WelfarepayListTable /></ProtectedRoute>} />


                  <Route path="/report/neftmasterreportprint/:sdate/:edate/:bankLedger" element={<ProtectedRoute moduleName="welfarePayment:view"> <NeftmasterReportPrint /></ProtectedRoute>} />
                  <Route path="/admissionfee/admissionfeecreate" element={<ProtectedRoute moduleName="role:create"> <AdmissionFeeCreate /></ProtectedRoute>} />


                  <Route path="/loan/loangrantstatusupdate" element={<ProtectedRoute moduleName="role:create"> <UpdateLoanGrantStatusSAM /></ProtectedRoute>} />





                  <Route path="/unclaimed/unclaimedsharecmtdjvcreate" element={<ProtectedRoute moduleName="unclaimedShareCmtdPayment:approval"> <UnclaimedShareNCJvCreate /></ProtectedRoute>} />
                  <Route path="/excessrefundmig/exrefmigapptransbyjv" element={<ProtectedRoute moduleName="excessRecoveryOnLoanCmtdPayment:approval"> <ExRefMigAppTransByJv /></ProtectedRoute>} />
                  <Route path="/unclaimed/unclaimedsharecmtdbyjvpartialcreate" element={<ProtectedRoute moduleName="unclaimedShareCmtdPayment:approval"> <UnclaimedShareNCPartJvCreate /></ProtectedRoute>} />
                  <Route path="/jl/loanJlcreatenew" element={<ProtectedRoute moduleName="sharesLoanCmtdPostingForJvTransferIn:create"> <JlCreateNew /></ProtectedRoute>} />
                  <Route path="/deposite/sdwithdrowals/sdbalancequerynew" element={<ProtectedRoute moduleName="sdBalanceQuery:view"> <SdBalanceQueryIndexNew /> </ProtectedRoute>} />

                  <Route path="/welfaregrant/welfaregrantapplentrynew" element={<ProtectedRoute moduleName="welfareGrant:create"> <WelfareGrantAppEntNew /></ProtectedRoute>} />


                  <Route path="/register" element={<Register />} />
                  <Route path="/noaccess" element={<NoAccess />} />

                  {/* <Route path="/profile" element={<Profile/>} /> */}
                  <Route path="/user" element={<BoardUser />} />
                  {/* <Route path="/mod" element={<BoardModerator/>} /> */}
                  {/* <Route path="/admin" element={<BoardAdmin/>} /> */}
                  <Route exact path='/Edit' element={<Edit />} />
                  <Route exact path='/Form' element={<Form />} />
                  <Route exact path="/add-user/:id" element={<AddUser />} />
                  <Route exact path="/create-user" element={<AddUser />} />
                  <Route exact path='/Create' element={<Create />} />
                  <Route exact path="/ComEdit" element={<ComEdit />} />
                  {/* <Route exact path='/List' element={<List/>}/> */}
                  <Route exact path='/LoanList' element={<LoanList />} />
                  <Route exact path='/LoanApp' element={<LoanApp />} />
                  <Route exact path="/View" element={<View />} />
                  <Route exact path="/Edit1" element={<Edit1 />} />
                  <Route exact path="/LoanCal" element={<LoanCal />} />
                  <Route exact path="/Ledgerindex" element={<Ledgerindex />} />
                  <Route exact path="/Ledger" element={<Ledger />} />
                  <Route exact path="/LedgerEdit" element={<LedgerEdit />} />
                  <Route exact path="/Setpindex" element={<Setpindex />} />
                  <Route exact path="/LoanStep" element={<LoanStep />} />
                  <Route exact path="/SetpEdit" element={<SetpEdit />} />
                  <Route exact path="/Grantedindex" element={<Grantedindex />} />
                  <Route exact path="/LoanGranted" element={<LoanGranted />} />
                  <Route exact path="/GrantedEdit" element={<GrantedEdit />} />
                  <Route exact path="/Recovery" element={<Recovery />} />
                  <Route exact path="/Receiptindex" element={<Receiptindex />} />
                  <Route exact path="/Receipt" element={<Receipt />} />
                  <Route exact path="/ReceiptEdit" element={<ReceiptEdit />} />
                  <Route exact path="/BulkUpload" element={<BulkUpload />} />
                  <Route exact path="/Index" element={<Index />} />
                  <Route exact path="/ExcelIndex" element={<ExcelIndex />} />
                  <Route exact path="/BulkEdit" element={<BulkEdit />} />
                  <Route exact path="/LoanClosing" element={<LoanClosing />} />
                  <Route exact path="/Report" element={<Report />} />

                  <Route exact path="/customerindex" element={<CustomerIndex />} />

                  <Route exact path="/customer-update/:id" element={<CustomerCreate />} />
                  <Route exact path='/customeredit/:id' element={<CustomerEdit />} />

                  <Route exact path="/customer/customerView/:id" element={<CustomerView />} />

                  <Route exact path="/minindex" element={<MinIndex />} />
                  <Route exact path="/min-create" element={<MinCreate />} />

                  <Route exact path="/min-update/:id" element={<MinCreate />} />
                  <Route exact path="/maxindex" element={<MaxIndex />} />
                  <Route exact path="/max-create" element={<MaxCreate />} />

                  <Route exact path="/max-update/:id" element={<MaxCreate />} />

                  <Route exact path="/ledgerone-update/:id" element={<LedgerOneCreate />} />
                  <Route exact path="/ledgerone/ledgeroneview/:id" element={<LedgerOneView />} />

                  <Route exact path="/loansetupindex" element={<LoanSetupIndex />} />
                  <Route exact path="/loansetup-create" element={<LoanSetupCreate />} />
                  <Route exact path="/loansetup-update/:id" element={<LoanSetupCreate />} />
                  <Route exact path="/loansetup/loansetupview/:id" element={<LoansetupView />} />

                  <Route exact path="/loanappindex" element={<LoanAppIndex />} />

                  <Route exact path="/loanapp-update/:id" element={<LoanAppEdit />} />
                  <Route exact path="/loangranted/loangrantedindex" element={<LoanGrantedIndex />} />
                  <Route exact path="/loangranted/loangranted-update/:id" element={<LoanGrantedCreate />} />

                  <Route exact path="/loangranted/loangrantedview/:id" element={<LoanGrantedView />} />

                  <Route exact path="/receiptone/receiptoneindex" element={<ReceiptOneIndex />} />
                  <Route exact path="/receiptone/receiptone-create" element={<ReceiptOneCreate />} />
                  <Route exact path="/receiptone/receiptone-update/:id" element={<ReceiptOneCreate />} />
                  <Route exact path="/receiptone/receiptoneview/:id" element={<ReceiptOneView />} />
                  <Route exact path="/listone/listone" element={<Listone />} />
                  <Route exact path="/report/reportindex" element={<ReportIndex />} />
                  <Route exact path="/report/report-create" element={<ReportCreate />} />
                  <Route exact path="/svalidation/svalidindex" element={<SValidIndex />} />
                  <Route exact path="/svalidation/svalid-create" element={<SValidCreate />} />
                  <Route exact path="/svalidation/svalid-update/:id" element={<SValidCreate />} />
                  <Route exact path="/lareport/lareportindex" element={<LAReportIndex />} />
                  <Route exact path="/lamaster" element={<LaMasterReport />} />
                  <Route exact path="/recovview/:id" element={<RecovView />} />
                  <Route exact path="/recpostviewtwo" element={<RecPostViewTwo />} />
                  <Route exact path="/lgreportindex" element={<LgReportindex />} />

                  <Route exact path='/shareacview/:id' element={<ShareAcView />} />



                  <Route exact path='/boothindex' element={<BoothIndex />} />
                  <Route exact path='/consistuency' element={<ConsistIndex />} />
                  <Route exact path='/asignconsistuencyindex' element={<AsignConsIndex />} />
                  <Route exact path='/asignconsistuencycreate' element={<AsignConsCreate />} />
                  <Route exact path='/asignboothindex' element={<AsignBoothIndex />} />
                  <Route exact path='/boothcreate' element={<BoothCreate />} />
                  <Route exact path='/consiscreate' element={<ConsisCreate />} />
                  <Route exact path='assignboothcreate' element={<AsignBoothCreate />} />
                  <Route exact path='/asignconsview/:id' element={<AsignConsView />} />
                  <Route exact path='/asignconsedit/:id' element={<AsignConsEdit />} />
                  <Route exact path='/asignboothedit/:id' element={<AsignBoothEdit />} />
                  <Route exact path='/asignboothview/:id' element={<AsignBoothView />} />
                  <Route exact path='/voterlistindex' element={<VoterIndex />} />
                  <Route exact path='/asignConstitutionIndex' element={<AsignConstCustIndex />} />
                  <Route exact path='/asignboothcustomer' element={<AsignBoothCustIndex />} />
                  <Route exact path='/lgreportindexone' element={<LgReportIndexOne />} />
                  <Route exact path='/applicationentryindex' element={<AppEntryIndex />} />
                  <Route exact path='/paymentsindex' element={<PaymentIndex />} />
                  <Route exact path='/applicationentryview/:id' element={<AppEntryView />} />
                  <Route exact path='/applicationentryedit/:id' element={<AppEntryEdit />} />
                  <Route exact path='/uncertifiedindex' element={<UncertifiedIndex />} />
                  <Route exact path='/loancertifiedindex' element={<LacertifiedIndex />} />
                  <Route exact path='/lacertifiedcreate' element={<LaCertifiedCreate />} />
                  <Route exact path='/cmtdreindex' element={<CmtdReIndex />} />
                  <Route exact path='/cmtdpostdeptcheck' element={<CmtdDepoCheck />} />
                  <Route exact path='/ledgerdatewise' element={<LedgerDateWise />} />
                  <Route exact path='/postsheetview/:rId' element={<PostSheetView />} />
                  <Route exact path='/suspensesheetview/:rId' element={<SuspenseSheetView />} />
                  <Route exact path='/recoveryupld/suspensecmtd/:rId' element={<CmtdSusSheetView />} />

                  <Route exact path='/tbalance/trailbalance' element={<TrialBalance />} />
                  <Route exact path='/loancircular/lcindex' element={<LcIndex />} />
                  <Route exact path='/loancircular/lccreate' element={<LcCreate />} />
                  <Route exact path='/loancircular/lcview/:id' element={<LcView />} />
                  <Route exact path='/booth/asignboothcustomerindex' element={<AsignBoothCustomerIndex />} />
                  <Route exact path='/loancertify/loancertifyindex' element={<LoanCertifyIndex />} />

                  <Route exact path='/suretyreplace/suretyrindex' element={<SuretyRIndex />} />
                  <Route exact path='/suretyreplace/suretyredit/:id' element={<SuretyREdit />} />
                  <Route exact path='/suretyreplace/suretyreplace/:id' element={<SuretyReplace />} />

                  <Route exact path='/excessrefund/excessrview/:id' element={<ExcessRView />} />
                  <Route exact path='/refundentry/refundentryview/:id' element={<RefundEntryView />} />
                  <Route exact path='/voucher/payment/paymentvoucherindex' element={<PaymentVoucherIndex />} />
                  <Route exact path='/voucher/receipt/receiptVoucherindex' element={<ReceiptVIndex />} />
                  <Route exact path='/voucher/payment/paymentvoucherview/:id' element={<PaymentVoucherView />} />
                  <Route exact path='/voucher/journalvoucher/journalvindex' element={<JournalVIndex />} />
                  <Route exact path='/voucher/journalvoucher/journalvview/:id' element={<JournalVView />} />
                  <Route exact path='/voucher/receiptvouchernew/receiptvview/:id' element={<ReceiptVView />} />

                  <Route exact path='/loanapp/calculator/loanappcal' element={<LoanAppCal />} />

                  <Route exact path='/tempmigratedata/loanappupload' element={<LoanAppUpload />} />
                  <Route exact path='/tempmigratedata/loangrandmigrationupload' element={<LoanGrandMigrationupload />} />
                  <Route exact path='/report/lgreportmaster' element={<LgReportMaste />} />
                  <Route exact path='/report/neftmasterreport' element={<NeftMasterReport />} />
                  <Route exact path='/newloan/newloanapp/newloanappindex' element={<NewLoanAppIndex />} />

                  <Route exact path='/tempmigratedata/openingmigrationdata' element={<OpeningLoanMigration />} />

                  <Route exact path='/loan/loancbentry/loancbentryindex' element={<LoanCBEntryIndex />} />
                  <Route exact path='/loangrant/loangrantprintview/:id' element={<LoanGrantPrintview />} />
                  <Route exact path='/share/shareac/shareacprintview/:id' element={<ShareAcPrintView />} />
                  <Route exact path='/loan/amendeddeductionstatement/adsdataentryindex' element={<AdsDataEntryIndex />} />
                  <Route exact path='/migration/shareacmigrationdata' element={<ShareAcMigration />} />
                  <Route exact path='/report/loancertifyreport' element={<LoanCertifyReport />} />
                  <Route exact path='/report/loangrantprintreport' element={<LgPrintReport />} />
                  <Route exact path='/emirestructure/emirestructuremainindex' element={<EmiRestructureMainIndex />} />

                  <Route exact path='/loan/loancbentry/loancbentryview/:id' element={<LoanCBEntryView />} />
                  <Route exact path='/loan/loanoverdue/loanoverduereport' element={<LaOverDueReport />} />
                  <Route exact path='/loan/loanoverdue/defaulterloanonly' element={<DefaultLoanOnly />} />
                  <Route exact path='/ledger/ledgerStatment/ledgerStatmentlist' element={<LedgerStatement />} />
                  <Route exact path='/ads/adsentryview/:id' element={<AdsDataEntryView />} />

                  <Route exact path='/reports/kaapplicationquery/laappqueryindex' element={<LaAppQueryIndex />} />
                  <Route exact path='/report/lacancelreport' element={<LaCancelreport />} />
                  <Route exact path='/recoveryupload/recpostview/:rId/:id' element={<RecPostViewEdit />} />
                  <Route exact path='/report/lgreport/admfeereport' element={<AdmFee />} />
                  <Route exact path='/report/suspensesheet/suspensesheetreport' element={<SuspenseSheetReport />} />
                  <Route exact path='/report/postsheet/postsheetreport' element={<PostSheetReport />} />
                  <Route excat path='/report/sharecertificate/sharecertificatereport' element={<ShareCertificateReport />} />
                  <Route exact path='/report/laenquiryreport' element={<LaEnquiryReport />} />
                  <Route exact path='/tempmigration/sharetranmigrationdata' element={<ShareTranDatamigrate />} />
                  <Route exact path='/tempmigration/lgstatusupdate' element={<LgStatusUpdate />} />
                  <Route exact path='/recupload/cmtd/cmtddupli/cmtddupliindex' element={<Cmtddupliindex />} />
                  <Route exact path='/recoveruUpld/cmtdpermsheet/cmtdPostSheet/cmtdpostsheetindex' element={<CmtdPostSheetIndex />} />
                  <Route exact path='/recoveruUpld/cmtdpermsheet/cmtdPostSheet/cmtdpostsheetcreate' element={<CmtdSusSheetIndex />} />

                  <Route exact path='/jl/jlinview/:id' element={<JlInView />} />
                  <Route exact path='/jl/jlout/jloutshare/:id/:date' element={<JlOutShare />} />
                  <Route exact path='/jl/jlout/jloutcmtd' element={<JlOutCmtd />} />
                  <Route exact path='/report/jailinreport/jvtransinregister' element={<JvTransInReg />} />
                  <Route exact path='/report/jvoutreport/jvtransferoutregister' element={<JvTransOutreg />} />
                  <Route exact path='/jl/jlout/jloutview/:id' element={<JlOutView />} />
                  <Route exact path='/report/jvout/jvtransferoutloandetails' element={<JvTransOutLoanRep />} />
                  <Route exact path='/report/jvout/jvtransferoutcmtddetails' element={<JvTransOutCmtdRepo />} />
                  <Route exact path='/srs/refunddataentry/refunddataentryview/:id/:srsDate' element={<RefundDataEntryView />} />
                  <Route exact path='/deposetup/depotype/depotypeindex' element={<DepoTypeIndex />} />
                  <Route exact path='/deposetup/depotype/depotypecreate' element={<DepoTypeCreate />} />
                  <Route exact path='/deposetup/deposcheme/deposchemeindex' element={<DepoSchemeIndex />} />
                  <Route exact path='/deposetup/deposcheme/deposchemecreate' element={<DepoSchemeCreate />} />
                  <Route exact path='/deposetup/interestrate/interestrateindex' element={<InterestRateIndex />} />
                  <Route exact path='/deposetup/interestrate/interestratecreate' element={<InterestRateCreate />} />
                  <Route exact path='/deposetup/chequeseriesno/chequesernoindex' element={<ChequeSerNoIndex />} />
                  <Route exact path='/deposetup/chequeseriesno/chequesernocreate' element={<ChequeSerNoCreate />} />
                  <Route exact path='/depoapplication/depoappindex' element={<DepoAppIndex />} />
                  <Route exact path='/depoapplication/depoappcreate' element={<DepoAppCreate />} />
                  <Route exact path='/report/picheck/picheckreport' element={<PiCheckReport />} />
                  <Route exact path='/report/customerreport/customerreportindex' element={<CustReport />} />


                  <Route exact path='/report/excessrefundreport/miscellenousrefundregister' element={<MisRefundReg />} />
                  <Route exact path='/report/excessrefundreport/refundvoucher' element={<RefundVoucher />} />
                  <Route exact path='/suspense/suspenseclearence/dataentryindex' element={<SusClearEntryIndex />} />
                  <Route exact path="/report/pasreport/pasreportindex" element={<PasReportIndex />} />

                  <Route exact path="/report/laenquiryreportprint/:sdate/:edate/:type" element={<LaEnquiryPrint />} />
                  <Route exact path='/report/lacancelprint/:sdate/:edate' element={<LaCancelPrint />} />
                  <Route exact path='/report/lscList/lsclistdatewise' element={<LscListDateWise />} />
                  <Route exact path='/report/lsclistdatewiseprint/:sdate/:edate' element={<LscListDateWisePrint />} />
                  <Route exact path="/report/loancircularReport/loancircularrepoindex" element={<LoanCircularRepoIndex />} />
                  <Route exact path='/report/loananalysisreport/loananalysisrepoindex' element={<LaAnalysRepoIndex />} />
                  <Route exact path='/report/pendingla/pendinglalist' element={<PendingLaList />} />
                  <Route exact path='/report/pendingla/pendinglalist' element={<PendingLaListPrint />} />

                  <Route exact path='/report/loananalysisreport/loananalysisrepoprint' element={<LoanAnalysisPrint />} />
                  <Route exact path='/tool/cmtdinteresttool' element={<CmtdInterestTool />} />

                  <Route exact path='/report/srs/refundappregister' element={<RefundAppReg />} />
                  <Route exact path='/report/srs/refundappregisterprint/:sdate/:edate' element={<RefundAppRegPrint />} />

                  <Route exact path='/report/srsreport/srspendingapplicationreport' element={<PendingRefundApp />} />
                  <Route exact path='/report/srsreport/srspendingapplicationreportprint/:sdate/:edate' element={<PendRefundAppPrint />} />
                  <Route exact path='/report/srsreport/onlinerefund/onlinerefundregreport' element={<OnRefRegReport />} />
                  <Route exact path='/report/srsreport/onlinerefund/onlinerefundregreportprint/:sdate/:edate' element={<OnRefRegReportPrint />} />
                  <Route exact path='/report/srsreport/refundvoucher/refundvoucheracwise' element={<RefVouReportAc />} />
                  <Route exact path='/report/srsreport/refundforwordingReport' element={<RefundForLetter />} />
                  <Route exact path='/report/srsreport/onlineccregisterreport' element={<OnCcRegreport />} />
                  <Route exact path='/report/srsreport/onlineccregisterreportprint/:sdate/:edate' element={<OnCcRegRepoPrint />} />
                  <Route exact path='/report/srsccreport/ccvoucheracwise' element={<CcVoucherRepo />} />
                  <Route exact path='/report/srsccreport/ccletteracnowise' element={<CCLetterAcwise />} />

                  <Route exact path='/report/srsccreport/membershiphonorablelist/memberhindex' element={<MemberHListIndex />} />
                  <Route exact path='/report/srsccreport/membershiphonorablelist/memberhprint/:sdate/:edate' element={<MemberHListPrint />} />


                  <Route exact path='/report/srsrefundreport/relieflegalheirsreport' element={<RLHIndex />} />
                  <Route exact path='/report/srsrefundreport/relieflegalheirsreportprint/:sdate/:edate' element={<RLHReportPrint />} />

                  <Route exact path='/report/srsrefundreport/neftfileconversion/neftfileconversionindex' element={<NeftFileConIndex />} />
                  <Route exact path='/report/srsrefundreport/neftfileconversion/neftfileconversionindex/:sdate/:edate/:ledgerId' element={<NeftFileConPrint />} />

                  <Route exact path='/report/srsreport/finalrefundneftlist/finalrefundneftlistindex' element={<FinalRefNeftLIndex />} />
                  <Route exact path='/report/srsreport/finalrefundneftlist/finalrefundneftlistprint/:sdate/:edate' element={<FinalRefNeftLPrint />} />


                  <Route exact path='/report/srsreport/neftrefundletter/neftrefundfileletter' element={<NeftRefFLettIndex />} />

                  <Route exact path='/sdfd/savingacmaster/savingacmasterview/:id' element={<SavingAcMasterView />} />
                  <Route exact path='/sdfd/savingacmaster/savingacmasteredit/:id' element={<SavingAcMasterEdit />} />

                  {/* <Route exact path='/deposite/sdwithdrowals/sdInterest' element={<SdInterestCreate />} /> */}
                  <Route exact path='/deposite/interestSd/interestmonthlyclosing' element={<MonthlyInClosing />} />

                  <Route exact path='/report/sdreport/openaclist/sdopenaclist' element={<SdOpenAcList />} />
                  <Route exact path='/report/sdreport/openaclist/sdopenaclistprint/:sdate/:edate' element={<SdOpenAcListPrint />} />
                  <Route exact path='/report/sdreport/closeaclist/sdcloseaclist' element={<SdCloseAcList />} />
                  <Route exact path='/report/sdreport/closeaclist/sdcloseaclistprint/:sdate/:edate' element={<SdCloseAcListPrint />} />
                  <Route exact path='/report/sdreport/sdaclive/sdaclive' element={<SdAcLive />} />
                  <Route exact path='/report/sdreport/sdaclive/sdacliveprint/:sdate' element={<SdAcLivePrint />} />
                  <Route exact path='/report/sdreport/daybooksumwd/daybooksumwd' element={<DayBookSumWd />} />
                  <Route exact path='/report/sdreport/daybooksumwd/daybooksumwdprint/:sdate' element={<DayBookSumWdPrint />} />
                  <Route exact path='/report/sdreport/acstatementacwise/acstateacwise' element={<AcStateAcwise />} />
                  <Route exact path='/report/sdreport/sdacsumm/sdacsummary' element={<SdAcSummary />} />
                  <Route exact path='/report/sdreport/sdacsumm/sdacsummaryprint/:sdate/:edate' element={<SdAcSummaryPrint />} />
                  <Route exact path='/report/sdreport/sdacdebitbal/sdacdebitbalance' element={<SdAcDebitBal />} />
                  <Route exact path='/report/sdreport/sdacdrbal/sdacdebitbalanceprint/:year' element={<SdAcDrBalPrint />} />
                  <Route exact path='/report/sdreport/sdintlist/sdinterestlist' element={<SdIntList />} />
                  <Route exact path='/report/sdreport/sdintlist/sdinterestlistprint/:sdate/:edate' element={<SdIntListPrint />} />

                  <Route exact path="/lapreprocessing" element={<LaPreprocessingReport />} />
                  <Route exact path="/lapreprocessingprint/:statusCheck/:sdate/:edate" element={<LaPreProcessPrint />} />

                  <Route exact path="/lscrecords" element={<LscReport />} />
                  <Route exact path='/report/lgreport/lgsummarybankreport' element={<LgBankSummary />} />
                  <Route exact path='/report/lgreport/lgsummaryreport' element={<LgSummary />} />
                  <Route exact path='/report/lgreport/stampdutyreport' element={<StampDuty />} />
                  <Route exact path='/report/lgreport/stampdutyreport/print' element={<StampDutyPrint />} />
                  <Route excat path='/report/sharecertificate/additionalsharesummary' element={<AdditionalShareSummary />} />
                  <Route excat path='/report/sharecertificate/additionalsharereport' element={<AdditionalShareReport />} />
                  <Route exact path='/report/neftlistloan' element={<NeftListLoan />} />
                  <Route exact path='/report/chequelistloan' element={<ChequeListLoan />} />
                  <Route exact path="/repot/jvin/jlintransfershareregister" element={<JailInShareReg />} />
                  <Route exact path="/repot/jvin/jlintransfershareregisterprint/:sdate/:edate" element={<JailInShareRegPrint />} />

                  <Route exact path="/repot/jvout/jlouttransfershareregister" element={<JvTransOutShareReg />} />
                  <Route exact path="/repot/jvout/jlouttransfershareregisterprint/:sdate/:edate" element={<JvTransOutShareRegPrint />} />
                  <Route exact path="/repot/lareport/lscreportprint/:sdate/:edate" element={<LscReportPrint />} />
                  <Route exact path="/repot/jloutreport/glacwisejvsummary" element={<GlAcJvSummary />} />
                  <Route exact path="/report/jvmasterreport/jvmasterreport" element={<JvMasterReport />} />
                  <Route exact path="/report/jvsummaryreport/jvsummary" element={<JvSummary />} />
                  <Route exact path="/report/jvsummaryreport/jvsummaryprint/:sdate/:edate" element={<JvSummaryPrint />} />
                  <Route exact path="/report/receiptandpayreport/recpayreportindex" element={<RecPayReportIndex />} />
                  <Route exact path="/report/receiptandpayreport/paymentregisterreport" element={<PaymentRegisterR />} />

                  <Route exact path="/checkbook/checkbookindex" element={<CheckBookIndex />} />
                  <Route exact path="/checkbook/chequebookcreate" element={<ChequeBookCreate />} />
                  <Route exact path="/checkbook/chequebookcreate/:id" element={<ChequeBookView />} />
                  <Route exact path="/report/excessrefundvoucher/excessrefundvouchereport" element={<ExcessRefundVoucher />} />
                  <Route exact path="/report/excesssrefundreport/excessrefforwordingletter" element={<ExRefForLetAcWise />} />
                  <Route exact path="/report/excessrefund/excessrefundneftlistconversion" element={<ExRefNeftCon />} />
                  <Route exact path="/report/excessrefund/excessrefundneftlist" element={<ExcessRefundNeftList />} />
                  <Route exact path="/report/pasrefund/pasrefundneftlistconv" element={<PasRefundNeftLCon />} />
                  <Route exact path='/report/adsreport/adsregisterreportindex' element={<AdsRegisterReport />} />
                  <Route exact path='/report/adsreport/adsadvicereport' element={<AdsAdviceReport />} />
                  <Route exact path='/report/pasreport/pasreportneftlist' element={<PasRefundNeftList />} />
                  <Route exact path='/report/pasreport/pasrecfromsurety' element={<PasRecFromSurety />} />
                  <Route exact path='/report/pasreport/pasamtrecfromsurety' element={<PasAmtRecFromSurety />} />
                  <Route exact path='/report/pasreport/pasrefundregdatewise' element={<PasRefundRegDateW />} />
                  <Route exact path='/report/lamasterprint/:sdate/:edate/:loanTitle' element={<LaMasterPrint />} />
                  <Route exact path='/report/RecoveryUpd/remittencereport' element={<ReportRemittence />} />
                  <Route exact path='/report/excessrefundreport/excessrefundappreg' element={<ExRefAppReg />} />
                  <Route exact path='/report/excessrefundreport/excessrefundappregprint/:sdate/:edate' element={<ExRefAppRegPrint />} />
                  <Route exact path='/report/SuspenseClearance/SuspenseClearanceReport' element={<SuspenseClearanceReportDetail />} />
                  <Route exact path='/report/pasreport/pasrrefundforletter' element={<PasRefForLetAcW />} />
                  <Route exact path='/report/suspensereport/suspenseclearbychecqueneft' element={<SuspenseCleRegCN />} />
                  <Route exact path='/report/suspensereport/suspenseclearbyjv' element={<SuspenseClearByJv />} />
                  <Route exact path='/report/suspensereport/suspensebalancerepport' element={<SuspenseBalanceReport />} />
                  <Route exact path='/report/pasreport/pasrefundfileletter' element={<PasRefundFileLetter />} />
                  <Route exact path='/report/suspenseclearense/suspnseYearwisebu' element={<SuspenseYearWiseBU />} />
                  <Route exact path='/report/suspenseclearense/suspenseclearenceneftlist' element={<SuspenseClearenceNeftList />} />
                  <Route exact path='/report/suspenseclearense/suspenseclearenseneftconlist' element={<SuspenseClearNeftListCon />} />
                  <Route exact path='/report/suspenseclearense/suspenseclearencefileletter' element={<SusClearFileLetter />} />
                  <Route exact path='/report/remitterreport/remitterreport' element={<RemitterReport />} />
                  <Route exact path='/report/excessrefund/excessrefundfileletter' element={<ExcessRefundFileLet />} />
                  <Route exact path='/report/pasreport/paspendlistreport' element={<PaspenListReport />} />
                  <Route exact path='/report/loangrantreport/loangrantedneftList' element={<LoanGrantNeftList />} />
                  <Route exact path='/report/loangrantreport/loangrantedneftlistconversion' element={<LoanGrantNeftListConv />} />
                  <Route exact path='/report/loangrantreport/loangrantedfileletter' element={<LoanGrantFileLetter />} />
                  <Route exact path='/report/loangrantreport/dreceiptdataentryregister' element={<DReceiptDateWise />} />
                  <Route exact path='/report/loanreport/loaninterestreportdatewise' element={<LoanIntReportDw />} />
                  <Route exact path='/report/cbentryreport/cbloangrantedregister' element={<CbLoanGrantedReg />} />

                  <Route exact path='/report/lgreportloanAnticipatedetails' element={<LoanAnticipateDetails />} />
                  <Route exact path='/report/srsreport/srsccstatusreport' element={<SrsCCStatusReport />} />

                  <Route exact path='/report/lgreport/fullloanbalancereport' element={<FullLoanBalanceReport />} />
                  <Route exact path='/report/sdreport/sdneftfileconversion' element={<SDNeftFileConv />} />
                  <Route exact path='/report/sdreport/sdneftlist' element={<SDNeftList />} />
                  <Route exact path='/report/sdreport/sdneftfileletter' element={<SdNeftFileLetter />} />


                  <Route exact path='/dividend/dividendmasterindex' element={<DividendMasterIndex />} />

                  <Route exact path='/report/dividendneftlist' element={<DividendNeftlist />} />

                  <Route exact path='/report/dividendneftlistconversion' element={<DividendNeftConv />} />
                  <Route exact path='/report/dividendfileletter' element={<DividendFileLetter />} />
                  <Route exact path='/report/dpopaidunpaidpara' element={<DpoPaidUnpaidPara />} />

                  <Route exact path='/report/dpopaidunpaidlist/:startDate/:endDate/:status' element={<DpopaiUnpailList />} />

                  <Route exact path='/report/cmtdreport/cmtdregisterreport' element={<CmtdRegisterReport />} />
                  <Route exact path='/welfaregrant/welfaregrantapplentry/welfaregrantapplview/:id' element={<WelfareGrantAppEntView />} />

                  <Route exact path='/trailbalancenew' element={<T2 />} />

                  {/* T2 */}

                  <Route exact path='/welfaregrant/welfaremasteramount/welfaremasteramtindex' element={<WelFareMasterAmtIndex />} />
                  <Route exact path='/welfaregrant/welfaremasteramount/welfaremasteramtcreate' element={<WelfareMasterAmtCreate />} />


                  {/* welfare report */}
                  <Route exact path='/report/welfarereport/welfareappentry' element={<WelfareAppEnt />} />
                  <Route exact path='/report/waiverofloan' element={<WaiverOfLoan />} />

                  {/* sd jl out  */}


                  <Route exact path='/sdfd/sdjioutdataentryview/:id' element={<SdjlOutDataEntryView />} />

                  <Route exact path='/sdfd/sdjlinview/:id' element={<SdJlInView />} />
                  <Route exact path='/sdfd/sdjlinjvpass/:id' element={<SdJlInJvPass />} />
                  <Route exact path='/report/sdreport/sdjlinreport' element={<SdJlInreport />} />
                  <Route exact path='/report/sdreport/sdjloutreport' element={<SdJlOutReport />} />
                  <Route exact path='/report/sdfd/sdidleclearencereport' element={<SdIdleClearReport />} />
                  <Route exact path='/report/sdfd/sdidleneftlist' element={<SdIdleNeftList />} />
                  <Route exact path='/report/sdfd/sdidleneftconversion' element={<SdIdleNeftConversion />} />
                  <Route exact path='/report/sdfd/sdidleneftfileletter' element={<SdIdleNeftFileLetter />} />
                  <Route exact path='/report/sdfd/sdidlebalancereport' element={<SdIdleBalanceReport />} />
                  <Route exact path='/report/voucherreport/paymentvoucherreport' element={<PaymentVoucherReport />} />
                  <Route exact path='/report/voucherreport/receiptvoucherreport' element={<ReceiptVoucherReport />} />
                  <Route exact path='/report/voucherreport/jvvouchereport' element={<JvVoucherReport />} />
                  <Route exact path='/welfare/welfareappgrantapprovview' element={<WelfareGrantAppEntView />} />
                  <Route exact path='/welfare/welfaregrantappentrylist' element={<WelfareGrantEntryList />} />

                  <Route exact path='/report/welfarereport/welfarepaymentregreport' element={<WelfarePaymentRegReport />} />
                  <Route exact path='/report/welfarereport/welfarepaymentsumary' element={<WelfarePaymentSummary />} />
                  <Route exact path='/report/welfareport/welfareneftlist' element={<WelfareNeftList />} />
                  <Route exact path='/report/welfareport/welfareneftfilecon' element={<WelfareNeftFileCon />} />
                  <Route exact path='/report/welfareport/welfarefileletter' element={<WelfareFileLetter />} />


                  <Route exact path='/report/cashawardreport/cashawardapppendinglist' element={<CashAwardAppPendList />} />

                  <Route exact path='/cashaward/certifiedindex/certifiedindextable/:startDate/:endDate/:eid/:trancType/:paymentDate/:toBankLedgerId/:branchCode' element={<CertifirdIndexTable />} />
                  <Route exact path='/cashaward/certifiedindex/certifiedindexview/:id' element={<CertifiedIndexView />} />


                  <Route exact path='/deposite/schememaster/schememasterview/:id' element={<SchemeMasterView />} />
                  <Route exact path='/report/sdreport/statementofreport/statementofreport' element={<StatementOfAc />} />

                  <Route exact path='/deposite/depositerecdataentry/deporecdataentryindex' element={<DepoRecEntryIndex />} />
                  <Route exact path='/deposite/depositerecdataentry/deporecdataentryview/:id' element={<DepoRecEntryView />} />

                  <Route exact path='/deposite/depositerecappreg/deporecappreg/:id/:fromDate/:toDate' element={<DepoRecAppRegView />} />


                  <Route exact path='/deposit/fdwithdrawal/fdwithdrawalview/:id' element={<FdWithDrawalView />} />

                  <Route exact path='/deposit/depositreceiptentry/depositrenewalcreate' element={<DepoRenealCreate />} />
                  <Route exact path='/report/srsreport/srsccstatusreport' element={<SrsCCStatusReport />} />

                  <Route exact path='/report/lgreport/fullloanbalancereport' element={<FullLoanBalanceReport />} />
                  <Route exact path='/report/depositvoucher/depositvoucherdatewise' element={<DepoVouDateWise />} />
                  <Route exact path='/dividend/dividendfileupload/divfileupldindex' element={<DivFileUpldIndex />} />

                  <Route exact path='/dividend/dividendmaster' element={<DividendMaster />} />
                  <Route exact path='/dividendreport/yearwisedividendsummary' element={<YearWiseDivSum />} />
                  <Route exact path='/dividendreport/dividendrecostatement' element={<DividendRecoStatement />} />
                  <Route exact path='/dividendreport/dividendregister' element={<DividendRegister />} />

                  <Route exact path='/welfaregrant/welfaregrantapplentry' element={<WelfareGrantAppEnt />} />

                  <Route exact path='/welfaregrant/welfaremasteramount/welfaremasteramtindex' element={<WelFareMasterAmtIndex />} />
                  <Route exact path='/welfaregrant/welfaremasteramount/welfaremasteramtcreate' element={<WelfareMasterAmtCreate />} />
                  <Route exact path='/deposit/depositwithdrawalapprovaltable/:sdate/:edate' element={<DWApprovalTable />} />
                  <Route exact path='/deposit/depositapprovalview/:id/:scheme_type/:sdate/:edate' element={<DepositApprovalView />} />

                  <Route exact path='/deposit/depojlinaprv/depojlinapvtable/:sdate/:edate' element={<DepoJlInApvTable />} />
                  <Route exact path='/deposit/depojlinaprv/depojlinapvview/:id' element={<DepoJlInView />} />
                  <Route exact path='/deposit/depojlout/depojlouttable/:sdate/:edate' element={<DepoJlOutTable />} />
                  <Route exact path='/deposit/depojlout/depositjloutview/:id' element={<DepoJlOutView />} />
                  <Route exact path='/report/cashawardreport/cashawardscholreport' element={<CashAwSchollarshipReport />} />
                  <Route exact path='/report/cashawardreport/cashawardscholpendingreport' element={<CashAwSchPendingRec />} />
                  <Route exact path='/report/cashawardreport/cashawardscholcertifyreport' element={<CashAwScholCertReport />} />
                  <Route exact path='/report/cashawardreport/cashawardcertifyreport' element={<CashAwardCertifyreport />} />
                  <Route exact path='/report/cashawardreport/cashawardcatewisesummary' element={<CashAwCateSummary />} />
                  <Route exact path='/report/depositreport/depositlivereport' element={<DepoLiveReport />} />

                  <Route exact path='/report/jlinreport/jlinproformareport' element={<JlInProformaReport />} />

                  <Route exact path='/report/depositreport/depowithdreg' element={<DepoWithdReg />} />
                  <Route exact path='/exreclncac/exreclncacdataentrycreate' element={<ExRecLNCAcDataEncre />} />
                  <Route exact path='/exreclncac/exreclncaclist' element={<ExRecLNCAcList />} />
                  <Route exact path='/exreclncac/exreclncactable/:sdate/:edate' element={<ExRecLNCAcTable />} />
                  <Route exact path='/exreclncac/exreclncacview/:id' element={<ExRecLNCAcView />} />



                  <Route exact path='/report/excessrefundloanncmtd/excessshortrecovamt' element={<ExNShortRecAmt />} />


                  <Route exact path='/report/shareac/sharebalanceregreport' element={<ShareBalRegReport />} />
                  <Route exact path='/report/depositreport/intacrdduebutnotpaid' element={<IntAcrDueBotPaid />} />



                  <Route exact path='/report/shareacreport/sharebalsummary' element={<ShareBalsummary />} />

                  <Route exact path='/ledger/ledgerStatment/ledgerStatmentshow/:ledgerId/:startDate/:endDate' element={<LedgerStatementShow />} />




                  <Route exact path='/report/deposit/depositlivereportprint/:selectScheme/:sdate' element={<DepositLiveRepPrint />} />



                  <Route exact path='/excessrefundmig/exrefmigapptable' element={<ExrefMigAppTable />} />
                  <Route exact path='/excessrefundmig/exrefmigapptableview/:startDate/:endDate' element={<ExrefMigAppView />} />




                  <Route exact path='/migrationexcess/migrationexcesstable/:startDate/:endDate' element={<MigrationExcessTable />} />
                  <Route exact path='/migrationexcess/migrationexcessapproval/:id/:startDate/:endDate' element={<MigrationExcessApprove />} />

                  <Route exact path='/loanapp/interestcalculatormigration' element={<InterestCalculatormig />} />
                  <Route exact path='/receiptreport/uncleared' element={<UnclearedChequeList />} />


                  <Route exact path='/report/deposit/fdprematurewithdrawalreport' element={<FdPreMatWithReport />} />
                  {/* <Route exact path='/report/voucherreport/unclearedchequelist' element={<UnclearedChequeList />} /> */}





                  <Route exact path='/loanapp/loanappendingindex' element={<LoanPendingIndex />} />

                  <Route exact path='/report/deposit/depositreceiptregisterreport' element={<DepositReceiptRegister />} />


                  <Route exact path='/loanapp/loanappcancelentry' element={<LoanAppCancelEntry />} />
                  <Route exact path='/loanapp/loanappcancellist/:startDate/:endDate' element={<LoanAppCancelList />} />

                  <Route exact path='/sdtordmultipleschemes' element={<SdToRdMulScheme />} />
                  <Route exact path='/unclaimed/unclaimeddataentrydate' element={<UncliamedDataEntryDate />} />
                  <Route exact path='/unclaimed/unclaimeddataentrydatelisttable/:sdate/:edate' element={<UncliamedPayDateListTable />} />
                  <Route exact path='/unclaimed/unclaimedpaymentapproval/:id/:sdate/:edate' element={<UnclaimedApprovealView />} />

                  <Route exact path='/unclaimedreport/unclaimedregister' element={<UnclaimedRegister />} />
                  <Route exact path='/unclaimedreport/yearwiseucpayment' element={<YearWiseUcPay />} />
                  <Route exact path='/unclaimedreport/unclaimedregisterprint/:sdate/:edate/:status' element={<UnclaimedRegisterPrint />} />
                  <Route exact path='/report/depositreport/depositmaturebutnotpaid' element={<DepositMatButNotPaid />} />
                  <Route exact path='/report/depositreport/depositmaturityregister' element={<DepositMaturityRegister />} />
                  <Route exact path='/report/depositreport/statmentsofdepositaccounts' element={<StatementsOfDepoAc />} />
                  <Route exact path='/report/depositreport/statmentsofdepositaccountsprint/:schemeType/:sdAcNoDubb/:sdate/:edate' element={<StatementsOfDepoAcPrint />} />


                  <Route exact path='/report/sdreport/sdabstractbookrefund' element={<SDAbstractBookre />} />

                  <Route exact path='/report/sdreport/sdabstractbookdeposit' element={<SdabstractBookDepo />} />
                  <Route exact path='/report/depositreport/fdprematuredwithdrawalreportprint/:selectScheme/:sdate/:edate' element={<FdPreMatWithReportPrint />} />
                  <Route exact path='/report/excessshort/excessshortrecoveryadditionalamtreport' element={<RecovAdditionalAmtReport />} />


                  <Route exact path='/report/excessshort/excessshortrecoveryadditionalamtreprint/:sdate/:edate' element={<RecovAdditionalAmtRePrint />} />
                  <Route exact path='/voucher/jvpayrecjvcreate/:schemeType' element={<JvPayRecJvCreate />} />
                  <Route exact path='/voucher/jvpayrecpaycreate/:schemeType' element={<JvPayRecPayCreate />} />

                  <Route exact path='/report/welfarereport/welfareappentryregister' element={<WelAppEntryReg />} />
                  <Route exact path='/deposit/fdqueryprint/:selectDate/:asOnDate' element={<FDQueryPrint />} />

                  {/* Loan Control  */}

                  <Route exact path='/voucher/jvpayrec/jvpayrecreccreate/:schemeType' element={<JvPayRecRec />} />
                  <Route exact path='/sdreport/sdabstrabookreprint/:selectType/:sdate/:edate' element={<SdAbstractBookRePrint />} />
                  <Route exact path='/sdreport/sdabstractbookdepositprint/:selectType/:sdate/:edate' element={<SdAbstractBookDepoPrint />} />
                  <Route exact path='/report/excessrecoveryonloanandcmtd' element={<ExcessRecovOnLCreg />} />
                  <Route exact path='/report/excessrecoveryonloanandcmtdprint/:sdate/:edate' element={<ExcessRecovOnLCRegPrint />} />
                  <Route exact path='/excessrecovloancmtd/exrecloancmtdprint/:edate' element={<ExNShortRecAmtPrint />} />



                  <Route exact path='/shareloancmtdidle/shareloancmtdildelist/:startDate/:endDate' element={<ShareIdleListForApprove />} />


                  <Route exact path='/idletoshareloancmtd/idlelistforapproval/:startDate/:endDate' element={<IdleShareLoanCmtdListAppv />} />

                  <Route exact path='/loancmtdshareidlereport/loancmtdsharetransfertoidle' element={<LCSTransToIdleReport />} />
                  <Route exact path='/loancmtdshareidlereport/loancmtdsharetransferfromidle' element={<LCSTransFromIdlereport />} />
                  <Route exact path='/loancmtdshareidlereport/loancmtdsharetransfertoidleprint/:sdate/:edate/:type' element={<LCSTransFromIdlereportPrint />} />
                  <Route exact path='/loancmtdshareidlereport/loancmtdsharetransfertoidleprint/:sdate/:edate/:type' element={<LCSTransToIdleReportPrint />} />
                  <Route exact path='/voucher/receipts/receiptsrejectedlist' element={<ReceiptsRejectedList />} />

                  <Route exact path='/voucher/payment/paymentrejectedlist' element={<PaymentRejectedList />} />

                  <Route exact path='/voucher/jv/jvapproverejectlist' element={<JvApproveRejectList />} />


                  <Route exact path='/voucher/jv/jvrejectedlist' element={<JvRejectedList />} />
                  <Route exact path='/voucher/payment/paymentrejectedlist' element={<PaymentRejectedList />} />
                  {/* <Route exact path='/voucher/payment/paymentrejecteupdate/:id' element={<PaymentRejectUpdate />} /> */}
                  <Route exact path='/voucher/jv/jvapproverejectlist' element={<JvApproveRejectList />} />


                  <Route exact path='/deposit/depositreceiptrejectedlist' element={<DepoRecRejectedList />} />

                  <Route exact path='/deposit/depositrenewalreceiptrejectedlist' element={<DepoRecRenRejList />} />
                  <Route exact path='/deposit/depositmaturewithdrawallist' element={<DepoMatWtList />} />
                  <Route exact path='/deposit/depositeprematuredrejectedlist' element={<DepoPreMatRejList />} />

                  <Route exact path='/loancertify/loanrecertifycreate' element={<LoanReCertify />} />
                  <Route exact path='/loancertify/loancertifydateentryforapproval' element={<LoanCertifyApDateEntry />} />
                  <Route exact path='/loancertify/loancertifydateentryforapprovallist' element={<LoanCertifyApDateList />} />

                  <Route exact path='/voucher/voucherreceiptreconlist/:startDate/:endDate/:bankId/:transactionType/:selectType/:approvalStatus' element={<ReceiptreconcilationList />} />
                  <Route exact path='/deposit/deporecappindexlist/:fromDate/:toDate' element={<DepoRecAppIndexList />} />
                  <Route exact path='/welfare/welfareallrejectedlist' element={<WelfareGrantRejectList />} />
                  <Route exact path='/roles/rolesindex' element={<RolesIndex />} />

                  <Route exact path='/createnewlgcreate' element={<CreateNewLgCreate />} />
                  <Route exact path='/createfakecertified' element={<CreateFakecertified />} />
                  <Route exact path='/createfakeloanapplication' element={<CreatefakeLoanApp />} />





                  <Route exact path='/roles/rolescreate' element={<RolesCreate />} />
                  <Route exact path='/loanagainstcmtd/loanaginstcmtdentry' element={<LoanAgainstCmtdEntry />} />


                  {/* added on 16/09/202 */}
                  <Route exact path='/master/excessupdates' element={<ExcessUpdatesIndexList />} />
                  <Route exact path='/master/excessupdates/excessupdatesprint' element={<ExcessUpdatesPrint />} />
                  <Route exact path='/master/excessupdates/excessupdatescreate' element={<ExcessUpdatesCreate />} />
                  <Route exact path='/master/excessupdates/excessupdatesCreatesd' element={<ExcessUpdateCREATE />} />

                  <Route exact path='/master/shortupdates' element={<ShortUpdatesIndexList />} />

                  <Route exact path='/master/shortupdates/shortupdatescreate' element={<ShortUpdatesCreate />} />
                  <Route exact path='/master/shortupdates/shortupdatesCreatesd' element={<ShortUpdateCREATE />} />

                  <Route exact path='/master/saupdates/saupdatesCreatesd/:id' element={<SAUpdateIndexupdate />} />
                  <Route exact path='/sdfd/savingacmaster/savingacmasteredit/:id' element={<SavingAcMasterEdit />} />
                  {/* added on 16/09/202 */}


                  {/* Deposite renewal register */}

                  <Route exact path='/report/depositereport/depositerenewalregister' element={<DepositRenewalRegIndex />} />
                  <Route exact path='/report/depositereport/depositerenewallist/:startDate/:endDate/:type' element={<DepositRenewalRegList />} />
                  <Route exact path='/report/depositereport/depositerenewalprint/' element={<DepositRenewalRegPrint />} />

                  {/* Deposite Withdrawl register */}

                  <Route exact path='/report/depositereport/depositwithdrawlregister' element={<DepositWithdrawlRegIndex />} />
                  <Route exact path='/report/depositereport/depositwithdrawllist/:scheme/:startDate/:endDate' element={<DepositWithdrawlRegList />} />
                  <Route exact path='/report/depositereport/depositwithdrawlprint/:scheme' element={<DepositWithdrawlRegPrint />} />

                  {/* DEPOSIT MATURED WITHDRAWAL REGISTER	 */}

                  <Route exact path='/report/depositereport/depositMatwithdrawlregister' element={<DepoMatWitRegIndex />} />
                  <Route exact path='/report/depositereport/depositMatwithdrawllist/:scheme/:startDate/:endDate' element={<DepoMatWitRegList />} />
                  <Route exact path='/report/depositereport/depositMatwithdrawlprint/:scheme' element={<DepoMatWitRegPrint />} />

                  {/*  DEPOSIT PRE-MATURE WITHDRAWAL REGISTER */}

                  <Route exact path='/report/depositereport/depositPreMatwithdrawlregister' element={<DepoPreMatWitRegIndex />} />
                  <Route exact path='/report/depositereport/depositPreMatwithdrawllist/:scheme/:startDate/:endDate' element={<DepoPreMatWitRegList />} />
                  <Route exact path='/report/depositereport/depositPreMatwithdrawlprint/:scheme' element={<DepoPreMatWitRegPrint />} />


                  {/* Deposite Interest register */}

                  <Route exact path='/report/depositreport/depositInterestregister' element={<DepositInterestRegIndex />} />
                  <Route exact path='/report/depositreport/depositInterestlist/:schemetype/:startDate/:endDate/:interestpayable' element={<DepositInterestRegList />} />
                  <Route exact path='/report/depositreport/depositInterestprint/' element={<DepositInterestRegPrint />} />

                  {/* Deposite Interest register MIP */}

                  <Route exact path='/report/depositreport/depositInterestMip' element={<DepoIntRegOnMipIndex />} />
                  <Route exact path='/report/depositreport/depositInterestMiplist/:startDate/:endDate/' element={<DepoIntRegOnMipList />} />
                  <Route exact path='/report/depositreport/depositInterestMipprint/' element={<DepoIntRegOnMipPrint />} />

                  {/*CMTD ACCOUNT CLOSURE INTEREST REPORT */}

                  <Route exact path='/report/Cmtdreport/CmtdAccCloRepo' element={<CmtdAccCloIntRepoIndex />} />
                  <Route exact path='/report/Cmtdreport/Cmtdreportlist/:startDate/:endDate/' element={<CmtdAccCloIntRepoList />} />
                  <Route exact path='/report/Cmtdreport/Cmtdreportprint/' element={<CmtdAccCloIntRepoPrint />} />



                  {/* Share Summary Balance */}

                  <Route exact path='/report/sharereport/sharesummaryindex' element={<ShareSummeryIndex />} />
                  <Route exact path='/report/sharereport/sharesummarylist/:openingStartDate/:openingEndDate/:startDate/:endDate' element={<ShareSummeryList />} />
                  <Route exact path='/report/sharereport/sharesummaryprint/' element={<ShareSummeryPrint />} />

                  {/* SD Account Summary */}

                  <Route exact path='/report/sdreport/sharesummaryindex' element={<SdAccSumIndex />} />
                  <Route exact path='/report/sdreport/sharesummarylist/:openingStartDate/:openingEndDate/:startDate/:endDate' element={<SdAccSumList />} />
                  <Route exact path='/report/sdreport/sharesummaryprint/' element={<SdAccSumPrint />} />


                  {/* SD MINIMUM REPORT */}

                  <Route exact path='/report/sdreport/sdreportMinimum' element={<SDMinReportIndex />} />
                  <Route exact path='/report/sdreport/sdreportlist/:startDate/:endDate/:interestpayable' element={<SDMinReportList />} />
                  <Route exact path='/report/sdreport/sdreportprint/' element={<SDMinReportPrint />} />



                  {/* Excess & Short Loan Additional Reports */}

                  <Route exact path='/loan/esloanaddreport/esloanaddreportindex' element={<ESLoanAddIndex />} />
                  <Route exact path='/loan/esloanaddreport/esloanaddreportlist/:startDate/:endDate' element={<ESLoanAddList />} />
                  <Route exact path='/loan/esloanaddreport/esloanaddreportprint' element={<ESLoanAddPrint />} />

                  {/* Excess & Short Loan Clearance Reports */}

                  <Route exact path='/loan/esloanclearreport/esloanaclearreportindex' element={<ESLoanClearanceIndex />} />
                  <Route exact path='/loan/esloanclearreport/esloanclearreportlist/:startDate/:endDate' element={<ESLoanClearanceList />} />
                  <Route exact path='/loan/esloanclearreport/esloanclearreportprint' element={<ESLoanClearancePrint />} />

                  {/* Excess & Short Loan Balance Reports */}

                  <Route exact path='/loan/esloanbalreport/esloanabalreportindex' element={<ESLoanBalanceIndex />} />
                  <Route exact path='/loan/esloanbalreport/esloanbalreportlist/:startDate/:endDate' element={<ESLoanBalanceList />} />
                  <Route exact path='/loan/esloanbalreport/esloanbalreportprint' element={<ESLoanBalancePrint />} />

                  {/* Loan, Cmtd & Share Transfer To Idle */}

                  <Route exact path='/loan/lcsTransferreport/lcsTransferreportindex' element={<LCSTransferIndex />} />
                  <Route exact path='/loan/lcsTransferreport/lcsTransferreportlist/:startDate/:endDate/:type' element={<LCSTransferList />} />
                  <Route exact path='/loan/lcsTransferreport/lcsTransferreportprint' element={<LCSTransferPrint />} />

                  {/* Loan, Cmtd & Share Received From Idle */}

                  <Route exact path='/loan/lcsReceivedreport/lcsReceivedreportindex' element={<LCSReceivedIndex />} />
                  <Route exact path='/loan/lcsReceivedreport/lcsReceivedreportlist/:startDate/:endDate/:type' element={<LCSReceivedList />} />
                  <Route exact path='/loan/lcsReceivedreport/lcsReceivedreportprint' element={<LCSReceivedPrint />} />

                  {/* Loan, Cmtd & Share Idle Balance  */}

                  <Route exact path='/loan/lcsbalreport/lcsbalreportindex' element={<LCSBalanceIndex />} />
                  <Route exact path='/loan/lcsbalreport/lcsbalreportlist/:type/:asOnDate' element={<LCSBalanceList />} />
                  <Route exact path='/loan/lcsbalreport/lcsbalreportprint' element={<LCSBalancePrint />} />

                  {/* Unclaimed Share & CMTD Additional Amount Report  */}

                  <Route exact path='/unclaimedreport/addreport/addreportindex' element={<UnclaimedSCAddIndex />} />
                  <Route exact path='/unclaimedreport/addreport/addreportlist/:startDate/:endDate/' element={<UnclaimedSCAddList />} />
                  <Route exact path='/unclaimedreport/addreport/addreportprint' element={<UnclaimedSCAddPrint />} />

                  {/* Unclaimed Share & CMTD Clearance Amount Report  */}

                  <Route exact path='/unclaimedreport/clereport/clereportindex' element={<UnclaimedSCCleIndex />} />
                  <Route exact path='/unclaimedreport/clereport/clereportlist/:startDate/:endDate/' element={<UnclaimedSCCleList />} />
                  <Route exact path='/unclaimedreport/clereport/clereportprint' element={<UnclaimedSCClePrint />} />

                  {/* Unclaimed Share & CMTD Balance Report  */}

                  <Route exact path='/unclaimedreport/balreport/balreportindex' element={<UnclaimedSCBalIndex />} />
                  <Route exact path='/unclaimedreport/balreport/balreportlist/:asOnDate' element={<UnclaimedSCBalList />} />
                  <Route exact path='/unclaimedreport/balreport/balreportprint' element={<UnclaimedSCBalPrint />} />

                  {/* Excess Recovery On Loan & CMTD Additional Amt Report  */}

                  <Route exact path='/excessrecreport/addreport/addreportindex' element={<ExcessRecLCAddIndex />} />
                  <Route exact path='/excessrecreport/addreport/addreportlist/:startDate/:endDate/' element={<ExcessRecLCAddList />} />
                  <Route exact path='/excessrecreport/addreport/addreportprint' element={<ExcessRecLCPrint />} />

                  {/* Excess Recovery On Loan & CMTD Clearance Amt Report  */}

                  <Route exact path='/excessrecreport/clereport/clereportindex' element={<ExcessRecLCCleIndex />} />
                  <Route exact path='/excessrecreport/clereport/clereportlist/:startDate/:endDate/' element={<ExcessRecLCCleList />} />
                  <Route exact path='/excessrecreport/clereport/clereportprint' element={<ExcessRecLCClePrint />} />

                  {/* Excess Recovery On Loan & CMTD BAL Amt Report  */}

                  <Route exact path='/excessrecreport/balreport/balreportindex' element={<ExcessRecLCBalIndex />} />
                  <Route exact path='/excessrecreport/balreport/balreportlist/:asOnDate' element={<ExcessRecLCBalList />} />
                  <Route exact path='/excessrecreport/balreport/balreportprint' element={<ExcessRecLCBalPrint />} />



                  {/* All Deposite Receipt Received From Other Division Report By JV */}

                  <Route exact path='/report/depositreport/adrrindex' element={<ADRRIndex />} />
                  <Route exact path='/report/depositreport/adrrlist/:startDate/:endDate/:branch/:scheme/' element={<ADRRList />} />
                  <Route exact path='/report/depositreport/adrrprint' element={<ADRRPrint />} />

                  {/* All Deposite Receipt Transfer TO Other Division Report By JV */}

                  <Route exact path='/report/depositreport/adrtindex' element={<ADRTIndex />} />
                  <Route exact path='/report/depositreport/adrtlist/:startDate/:endDate/:branch/:scheme/' element={<ADRTList />} />
                  <Route exact path='/report/depositreport/adrtprint' element={<ADRTPrint />} />


                  {/* All Deposite JL IN & Out Summary*/}

                  {/* <Route exact path='/report/depositreport/adjlindex' element={<ADJIIndex/>} />
                <Route exact path='/report/depositreport/adjllist/:startDate/:endDate' element={<ADJIList/>} />
                <Route exact path='/report/depositreport/adjlprint' element={<ADJIPrint/>} /> */}



                  {/* Interest Register Frequency Wise Report*/}

                  <Route exact path='/report/depositreport/interestrfwindex' element={<IntrestRFWIndex />} />
                  <Route exact path='/report/depositreport/interestrfwlist/:schemetype/:startDate/:endDate/:interestpayable' element={<IntrestRFWList />} />
                  <Route exact path='/report/depositreport/interestrfwprint' element={<IntrestRFWPrint />} />





                  {/* DEMO CUSTOMER*/}

                  <Route exact path='/report/customer/customerI' element={<CustomerIndexPage />} />
                  <Route exact path='/report/customer/customerL/:scheme/:startDate/:endDate' element={<CustomerList />} />
                  <Route exact path='/report/customer/customerP' element={<CustomerPrint />} />

                  {/* DEMO CUSTOMER 2 */}

                  <Route exact path='/customer/customerpaginationindex/customerIk' element={<CustomerList2 />} />
                  <Route exact path='/customer/customerpaginationindex/customerLk' element={<CustomerList2 />} />
                  <Route exact path='/customer/customerpaginationindex/customerPk' element={<CustomerPrint2 />} />
                  <Route exact path='/operations/backupOperation' element={<BackupOperation />} />

                  <Route exact path='/report/t2table/:from_date/:to_date' element={<T2Table />} />
                  <Route exact path='/report/depositreport/depositrecptregprint/:selectScheme/:sdate/:edate' element={<DepositRecptRegPrint />} />


                  <Route exact path='/roles/rolesupdate/:id' element={<RolesUpdate />} />

                  <Route exact path='/deposit/intacrdduebutnotpaidprint/:interestAccruedLedgerId/:selectDate/:schemeType' element={<IntAcrDueBotPaidPrint />} />

                  <Route exact path='/report/remittancesuspense/remittarsuspenseprint/:sdate/:edate' element={<ReportRemittenceprint />} />

                  <Route exact path='/master/jvlistpage' element={<JVUpdateIndex />} />
                  <Route exact path='/master/jvlistpage/jvupdate/:id' element={<JVUpdatePage />} />
                  <Route exact path='/master/jvlistpage/jvprint' element={<JVUpdatePrint />} />

                  <Route exact path='/master/receiptlistpage' element={<ReciptsUpdateSamIndex />} />
                  <Route exact path='/master/receiptlistpage/receiptupdate/:id' element={<ReciptsUpdateSamUpdate />} />
                  <Route exact path='/master/receiptlistpage/receiptprint' element={<ReciptsUpdateSamPrint />} />

                  <Route exact path='/master/paymentlistpage' element={<PaymentUpdateSamIndex />} />
                  <Route exact path='/master/paymentlistpage/paymentupdate/:id' element={<PaymentUpdateSamUpdate />} />
                  <Route exact path='/master/paymentlistpage/paymentprint' element={<PaymentUpdateSamPrint />} />
                  <Route exact path='/report/loan/loanapp/loanapplicationprint/:sdate/:edate/:loanTitle' element={<LaallPrint />} />
                  <Route exact path='/suspenceclearence/SuspenseClearanceReportPrint/:sdate/:edate' element={<SuspenseClearanceReportPrint />} />
                  <Route exact path='/shareaccount/shareaccountcreate' element={<ShareIncreCreate />} />
                  <Route exact path='/report/voucherreport/jvvoucherreportindex/:sdate/:edate' element={<JvVoucherReportIndex />} />


                  {/* querymodel */}

                  {/* /master/querymodel */}

                  <Route exact path='/master/querymodel' element={<QueryModelIndex />} />
                  <Route exact path='/master/querymodel/querymodelupdate/:id' element={<QueryModelUpdate />} />
                  <Route exact path='/master/querymodel/querymodelview/:id' element={<QueryModelView />} />
                  <Route exact path='/master/querymodel/querymodelcreate' element={<QueryModelCreate />} />


                  {/* suspence Balance Report*/}

                  <Route exact path='/suspence/suspencebalancereport/index' element={<SuspensBalanceReportIndex />} />
                  <Route exact path='/suspence/suspencebalancereport/list/:startDate/:endDate/:type' element={<SuspensBalanceReportList />} />
                  <Route exact path='/suspence/suspencebalancereport/print' element={<SuspensBalanceReportPrint />} />


                  {/* </Route> */}

                  {/* suspence clearance neft Report*/}

                  <Route exact path='/suspence/suspencecleneftreport/index' element={<SuspensClearanceIndex />} />
                  <Route exact path='/suspence/suspencecleneftreport/list/:startDate/:endDate/:type' element={<SuspensClearanceList />} />
                  <Route exact path='/suspence/suspencecleneftreport/print' element={<SuspensClearancePrint />} />

                  <Route exact path='/lgreport/loangrantregisterreport/print' element={<LgReportSamPrint />} />

                  <Route exact path='/dividend/dividendneftreport/list/:startDate/:endDate/:type' element={<DiviNeftConList />} />

                  <Route exact path='/loangrantreg/loangrantregreport/list/:startDate/:endDate' element={<LgReportSamList />} />
                  <Route exact path='/paymentvoucher/paymentvoucherreport/list/:startDate/:endDate/:type' element={<PaymentVoucherSamList />} />
                  <Route exact path='/lgreport/stampdutyreport/list/:startDate/:endDate' element={<StampDutyListSam />} />
                  <Route exact path='/lgreport/Admeelistreport/list/:startDate/:endDate' element={<AdmeeListSam />} />

                  <Route exact path='/suspence/suspenceclearance/monthlysuscleindex' element={<MonthlysusdetailsRepoIndex />} />
                  <Route exact path='/suspence/suspenceclearance/monthlysuscleprint/:startDate/:endDate' element={<MonthlysusdetailsPrint />} />


                  <Route exact path='/reports/pasoperations' element={<PasOperationIndex />} />
                  <Route exact path='/reports/pasoperations/update/:id' element={<PasOperationUpdate />} />

                  <Route exact path='/report/cashaward/certifiedview/:id/:ledgerId/:branchCode/:paymentdate' element={<CertifiedSamView />} />
                  <Route exact path='/report/cashaward/certifiedupdate/:id' element={<CertifiedSamUpdate />} />


                  <Route exact path='/cashaward/certifiedindex/certifiedindextable2/:startDate/:endDate/:eid/:trancType/:paymentDate/:toBankLedgerId/:branchCode' element={<SamCertifiedIndextable />} />


                  <Route exact path='/sdfd/sdjioutdataentryindexLatest' element={<SamSDFDIndextable />} />


                  {/* share account statement */}

                  <Route exact path='/sharereport/shareaccountreport/index' element={<ShareAccDataIndex />} />
                  <Route exact path='/sharereport/shareaccountreport/list/:asOnDate' element={<ShareAccStatementList />} />
                  <Route exact path='/sharereport/shareaccountreport/print' element={<ShareAccDataPrint />} />

                  {/* CMTD Register */}

                  <Route exact path='/report/cmtdregister/index' element={<CmtdRegSamIndex />} />
                  <Route exact path='/report/cmtdregister/list/:startDate/:endDate/:openingStartDate/:openingEndDate/' element={<CmtdRegSamList />} />
                  <Route exact path='/report/cmtdregister/print' element={<CmtdRegSamPrint />} />

                  {/* CMTD Without Interest Register */}

                  <Route exact path='/report/cmtdwithoutinterest/index' element={<CMTDWithoutInterestRepoInd />} />
                  <Route exact path='/report/cmtdwithoutinterest/list/:openingStartDate/:openingEndDate/:startDate/:endDate' element={<CMTDWithoutInterestRepoList />} />
                  <Route exact path='/report/cmtdregister/print' element={<CmtdRegSamPrint />} />

                  {/* CMTD  Yearly Interest*/}
                  <Route exact path='/cmtd/cmtdyearlyinterest/index' element={<CMTDYearlyInterestRepoIndex />} />
                  <Route exact path='/cmtd/cmtdyearlyinterest/list/:actualFYEndDate' element={<CMTDYearlyInterestRepoList />} />

                  {/* SD  Yearly Interest*/}
                  <Route exact path='/sd/sdyearlyinterest/index' element={<SDYearlyInterestRepoIndex />} />
                  <Route exact path='/sd/sdyearlyinterest/list/:actualFYEndDate' element={<SDYearlyInterestRepoList />} />


                  {/* CMTD  Balance Query */}
                  <Route exact path='/cmtd/cmtdbalancequerysam/index' element={<CMTDBalQueryIndex />} />

                  {/* Loan Outstanding Balance Report  */}

                  <Route exact path='/loan/loanoutstanding/reportindex' element={<LoanOutstandingsamIndex />} />
                  <Route exact path='/loan/loananticilistcheck' element={<LoanAnticiListCheck />} />
                  <Route exact path='/loan/loananticilistdata/:sdate/:edate' element={<LoanAnticiListdata />} />





                  <Route exact path='/loan/loanoutstanding/reportlist/:asOnDate' element={<LoanOutstandingsamList />} />
                  <Route exact path='/loan/loanoutstanding/reportprint' element={<LoanOutstandingsamPrint />} />

                  {/* pan no wise interest tds list */}

                  <Route exact path='/report/panwiseinteresttds/index' element={<PanWiseIntTdsIndex />} />
                  <Route exact path='/report/panwiseinteresttds/list/:startDate/:actualFYEndDate/:year' element={<PanWiseIntTdsLis />} />
                  <Route exact path='/report/panwiseinteresttds2/list/:startDate/:actualFYEndDate/:year' element={<PanWiseIntTDSL />} />
                  <Route exact path='/report/panwiseinteresttds/print' element={<PanWiseIntTdsPrint />} />

                  <Route exact path='/report/jvreportss/index' element={<JvReportssSamindex />} />
                  <Route exact path='/report/jvreportss/List/:startDate/:endDate' element={<JvReportssSamList />} />
                  <Route exact path='/report/jvreportss/Print' element={<JvReportssSamPrint />} />


                  <Route path="/re" element={<FilterPage />} />
                  <Route path="/report/list/:status/:startDate/:endDate" element={<ListPage />} />
                  <Route path="/report/view/:schemeType/:status/:startDate/:endDate/:id" element={<ViewReport />} />
                  <Route path="/report/prematureview/:schemeType/:status/:startDate/:endDate/:id" element={<PreMaturedView />} />
                  <Route path="/report/renewalview/:schemeType/:status/:startDate/:endDate/:id" element={<RenewalView />} />

                  <Route path='/bankbook' element={<BankBookIndex />} />
                  <Route exact path="/bankbook/print/:ledgerId/:sDate/:eDate/:openingSdate/:openingEdate/:type" element={<BankBookPrint />} />

                  <Route path='/loan/adviceloan/index' element={<AdvLoanSIndex />} />
                  <Route path='/loan/adviceloan/print' element={<AdvLoanSPrint />} />
                  <Route path='/loan/adviceloan/print2/:startDate/:endDate' element={<AdvLoanSPrint2 />} />
                  {/* <Route path='/loan/adviceloan/printp1' element={<FormDesigner />} /> */}

                  {/* <Route path='/share/sharecertificate/index' element={<AdvLoanSIndex />} /> */}
                  <Route path='/share/sharecertificate/print' element={<ShareCertificatePrintList />} />

                  <Route path='/report/pasamtrecoveredbyjv' element={<PASAMTRecoveredByJv />} />
                  <Route path='/report/pasamtrecoveredbyjvlist/:startDate/:endDate' element={<PASAMTRecoveredByJvList />} />

                  <Route path='/report/depositreceipt/print' element={<DepoRecieptPrint />} />

                  <Route path='/report/neftconverlist' element={<NeftListConvSamIndex />} />
                  <Route path='/report/neftconverlist/list/:startDate/:endDate/:startNo/:endNo/:ledgerId' element={<NeftListConveSamList />} />
                  <Route path='/report/neftconverlist/print' element={<NeftListConvSamPrint />} />

                  {/* CUSTOMER KYC DETAILS  */}

                  <Route path='/report/customerkyc/list' element={<CustomerKycDetailList/>} />
                  <Route path='/report/customerkyc/view/:id' element={<CustomerKycDetailsview/>} />





                </Routes>
              </div>
            </>
          )}


      </div>
    </div>
    </>

  );
}

function LeftArrow() {
  const { isFirstItemVisible, scrollPrev } =
    React.useContext(VisibilityContext);

  return (

    <div className="Loan-Icon_style_arrow" hidden={isFirstItemVisible} onClick={() => scrollPrev()}  >
      <RiArrowDropLeftFill />
    </div>
    // <button disabled={isFirstItemVisible} onClick={() => scrollPrev()}  >
    //   Left
    // </button>
  );
}

function RightArrow() {
  const { isLastItemVisible, scrollNext } = React.useContext(VisibilityContext);

  return (
    // <button disabled={isLastItemVisible} onClick={() => scrollNext()}>
    //   Right
    // </button>
    <div className="Loan-Icon_style_arrow" hidden={isLastItemVisible} onClick={() => scrollNext()} >
      <RiArrowDropRightFill />
    </div>
  );
}

function Card({ onClick }) {
  const visibility = React.useContext(VisibilityContext);
  const [showModeratorBoard, setShowModeratorBoard] = useState(false);
  const [showAdminBoard, setShowAdminBoard] = useState(false);
  const [currentUser, setCurrentUser] = useState(undefined);

  useEffect(() => {
    const user = AuthService.getCurrentUser();

    if (user) {
      setCurrentUser(user);
      setShowModeratorBoard(user.roles.includes("ROLE_MODERATOR"));
      setShowAdminBoard(user.roles.includes("ROLE_ADMIN"));
    }

    EventBus.on("logout", () => {
      logOut();
    });

    return () => {
      EventBus.remove("logout");
    };
  }, []);
  const logOut = () => {
    AuthService.logout();
    setShowModeratorBoard(false);
    setShowAdminBoard(false);
    setCurrentUser(undefined);
  };
  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <a
      href="#"
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
    >{children}</a>
  ));
  const style = { fontSize: "25px" }

 
}

export default App;