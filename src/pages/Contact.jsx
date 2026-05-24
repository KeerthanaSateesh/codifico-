import React, { useState } from "react";
import "./Contact.css";
import Footer from "../components/Footer";
import bgImage from"../assets/codepg.jpg";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const validate = () => {
  let newErrors = {};

  if (!form.name.trim()) {
    newErrors.name = "Full Name is required";
  }

  const rgExp = /^[a-zA-Z0-9._]+@[a-z]+\.[a-z]{2,6}$/;

  if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!rgExp.test(form.email)) {
    newErrors.email = "Enter valid email";
  }

  if (!form.subject.trim()) {
    newErrors.subject = "Subject is required";
  }

  if (!form.message.trim()) {
    newErrors.message = "Message is required";
  }

  return newErrors;
};

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert("Form submitted successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    }
  };


  return (
    <>
   <div
  className="contactPage"
 
>
  <div className="overlay"></div>

  <div className="contact-frm">
    <h2>Contact Us</h2>
    <p>
      Have questions? Fill out the form below and we’ll get back to you soon.
    </p>

    <form onSubmit={handleSubmit} noValidate>
      <div className="input-group">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className={errors.name ? "error-border" : ""}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="input-group">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "error-border" : ""}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="input-group">
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          className={errors.subject ? "error-border" : ""}
        />
        {errors.subject && <span className="error">{errors.subject}</span>}
      </div>

      <div className="input-group">
        <textarea
          name="message"
          placeholder="Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          className={errors.message ? "error-border" : ""}
        ></textarea>
        {errors.message && <span className="error">{errors.message}</span>}
      </div>

      <button type="submit">Send Message</button>
    </form>
  </div>
 
</div>
 <div><Footer/></div>
 </>
  )
};

export default Contact;