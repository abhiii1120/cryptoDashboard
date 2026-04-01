import React from "react";
import { Route, Routes } from "react-router";
import Analytics from "../components/screens/dashboards/Analytics";
import E_Commerce from "../components/screens/dashboards/E_Commerce";
import Crypto from "../components/screens/dashboards/Crypto";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Analytics />}></Route>
        <Route path="/crypto" element={<Crypto />}></Route>
        <Route path="/e-commerce" element={<E_Commerce />}></Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
