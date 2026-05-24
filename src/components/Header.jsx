import React from 'react';
import "./Header.css";
import logo from "../assets/Codifico.png";
import { useState,useEffect,useTransition } from 'react';
import { useNavigate,useLocation} from "react-router-dom";
import { FaSearch } from "react-icons/fa";


const Header = () => {
    const navigate = useNavigate();
    const[query,setQuery]=useState('');
    const [scrolled, setScrolled] = useState(false);
    const[isPending,startTransition]=useTransition();
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const location = useLocation();
     const handleClick = () => {
     navigate("/Login");

  };
  const handeInput=(e)=>{
    startTransition(()=>setQuery(e.target.value));
  }
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
       ☰
      </div>
      <div className="logo">
        <img src={logo} alt="" style={{padding:'0px',width:'200px',height:'100px'}}/>
      </div>
      {/* <div>
        <div className="search-wrapper">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search..."
              className="search-input"
              onChange={handeInput}
            />
           <span className="search-icon">
            <FaSearch />
          </span>
          </div>
        </div>
             
      </div> */}
      <nav>
  <ul className={`nav-links ${menuOpen ? "open" : ""}`}>

    <li
      onClick={() => { setMenuOpen(false); navigate("/");  }}
      className={location.pathname === "/" ? "active" : ""}
    >
      Home
    </li>

    {/* <li
      onClick={() => { setMenuOpen(false); navigate("/Services");  }}
      className={location.pathname === "/Services" ? "active" : ""}
    >
      Services
    </li> */}
  <li className="dropdown">
  <span className="dropdown-title" onClick={() => setDropdownOpen(!dropdownOpen)}>Services ▾</span>

  <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
    <li onClick={() => { setMenuOpen(false); navigate("/projects"); }}>
      Projects
    </li>
    <li onClick={() => { setMenuOpen(false); navigate("/collaborations"); }}>
      Collaborations
    </li>
    <li onClick={() => { setMenuOpen(false); navigate("/batches"); }}>
      Our Batches
    </li>
    <li onClick={() => { setMenuOpen(false); navigate("/policies"); }}>
      Terms & Policies
    </li>
  </ul>
</li>
    <li
      onClick={() => { setMenuOpen(false); navigate("/Apply");  }}
      className={location.pathname === "/Apply" ? "active" : ""}
    >
      Apply Internship
    </li>
          <li
      onClick={() => { setMenuOpen(false); navigate("/Contact"); }}
      className={location.pathname === "/Contact" ? "active" : ""}
    >
      Contact
    </li>

  {/* <button onClick={() => navigate("/Login")} className="primary">
    Login
  </button> */}
</ul>
         {/* <Link to="/">{Login}</Link> */}
      </nav>
      
    </header>
  )
}

export default Header;