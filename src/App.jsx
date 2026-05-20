import React from 'react';
import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Services from './pages/Services';
// import Login  from './pages/Login';
import Contact from './pages/Contact';
import './App.css';
import Apply from './pages/Apply';

function App() {
  return (
    <>
      <Header />
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/Services" element={<Services />} />
        <Route path="/Contact" element={<Contact />} />
         <Route path="/Apply" element={<Apply />} />
         {/* <Route path="/Login" element={<Login />} /> */}
      </Routes>
    </>
  );
}

export default App;