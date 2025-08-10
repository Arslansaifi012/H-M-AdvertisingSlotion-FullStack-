import React from "react";
import {ToastContainer} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Project from "./pages/Project";
import BillBoardAdvertising from "./dropDownPages/BillBoardAdvertising";
import CorporateGift from "./dropDownPages/CorporateGift";
import DhabaAdvertising from "./dropDownPages/DhabaAdvertising";
import HighwayHoarding from "./dropDownPages/HighwayHoarding";
import InShopBranding from "./dropDownPages/InShopBranding";
import UniPolesAdvertising from "./dropDownPages/UniPolesAdvertising";
import WallWrapping from "./dropDownPages/WallWrapping";
import SignBoard from "./dropDownPages/SignBoard";
import ElectronicMedia from "./specialization/ElectronicMedia";
import PrintMedia from "./specialization/PrintMedia";
import OutOfHomeMedia from "./specialization/OutOfHomeMedia";

import BTLActivities from "./specialization/BTLActivities";
const App = () => {
  return (
    <>
    <ToastContainer></ToastContainer>
      <Routes>
        {/* Navbar ke Routes  */}
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/about" element={<About></About>}></Route>
        <Route path="/blog" element={<Blog></Blog>}></Route>
        <Route path="/contact" element={<Contact></Contact>}></Route>
        <Route path="/services" element={<Services></Services>}></Route>
        <Route path="/project" element={<Project></Project>}></Route>
        {/* Navbar  ke DropDown Routes  */}
        <Route
          path="/billboard"
          element={<BillBoardAdvertising></BillBoardAdvertising>}
        ></Route>
        <Route
          path="/corporategift"
          element={<CorporateGift></CorporateGift>}
        ></Route>
        <Route
          path="/dhabaadvertising"
          element={<DhabaAdvertising></DhabaAdvertising>}
        ></Route>
        <Route
          path="/highwayhoarding"
          element={<HighwayHoarding></HighwayHoarding>}
        ></Route>
        <Route
          path="/inshopbranding"
          element={<InShopBranding></InShopBranding>}
        ></Route>
        <Route
          path="/unipoles"
          element={<UniPolesAdvertising></UniPolesAdvertising>}
        ></Route>
        <Route
          path="/wallwrapping"
          element={<WallWrapping></WallWrapping>}
        ></Route>
        <Route path="/signboard" element={<SignBoard></SignBoard>}></Route>
        {/* Specialization ke  Routes  */}
        <Route
          path="/electronicmedia"
          element={<ElectronicMedia></ElectronicMedia>}
        ></Route>
        <Route path="/printmedia" element={<PrintMedia></PrintMedia>}></Route>
        <Route
          path="/outofhomemedia"
          element={<OutOfHomeMedia></OutOfHomeMedia>}
        ></Route>
        <Route
          path="/btlactivities"
          element={<BTLActivities></BTLActivities>}
        ></Route>
      </Routes>
    </>
  );
};

export default App;
