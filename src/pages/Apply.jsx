import React from "react";
import Footer from "../components/Footer";
import "./Apply.css";

const Apply = () => {
  return (
    <>
    <div className="apply-container">
      <h2>Codifico Express Internship Form</h2>
      <p>Fill the Information to get notified</p>

      <a 
      href="https://docs.google.com/forms/d/e/1FAIpQLSfASBj6jtv7G8TwpYoXiml1f2CLkEEnRLlJythoF8zmF5ns6A/viewform"
      target="_blank"
      rel="noopener noreferrer"
      className="apply-btn"
      >  Fill Out Application Form
    </a>
    </div>
    <div><Footer/></div>
    </>
  );
};

export default Apply;