import '../../styles/Navbar.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import logo from '../../assets/icons/logo.svg'
import contactIcon from '../../assets/icons/contact-icon.svg'
import menuIcon from "../../assets/icons/menu-icon.svg"

const Navbar = () => {
  const [display, setDisplay] = useState(false);
  const [isActive, SetIsActive] = useState(false);

  return (

    <div className='navbar'>

      <div className="navbar-container">

        <div className="navbar-logo-container">
          <img className='menu-icon-navbar' src={menuIcon} alt="Menu Icon" onClick={() => setDisplay(!display)} />
          <Link to="/"><img className='logo' src={logo} alt="" /></Link>
        </div>

        {display ? (
          <div className={display ? "menu-sidebar-container" : ""}>
            <div className="menu-navbar-logo-container">
              <Link to="/"><img className='menu-logo' src={logo} alt="" /></Link>
            </div>
            <ul className='menu-nav-list'>
              <Link to="/"><li>Home</li></Link>
              <Link to="/about"><li>About</li></Link>
              <Link to="/services"><li>Services</li></Link>
              <Link to="/portfolio"><li>Portfolio</li></Link>
              <Link to="/contact"><li>Contact</li></Link>
              <Link to="/blog"><li>Blog</li></Link>
            </ul>
            <div className="menu-contact-box">
              <span className='menu-contact-number'>(+1) 21X-XXX-8272</span>
              <img className='menu-contact-icon' src={contactIcon} alt="" />
            </div>
          </div>
        ) : ""}

        <ul className='navbar-list'>
          <Link to="/" onClick={isActive ? 'link-active' : ""}>
            <li>Home</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
          <Link to="/about">
            <li className='nav-link'>About</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
          <Link to="/services">
            <li>Services</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
          <Link to="/portfolio">
            <li>Portfolio</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
          <Link to="/contact">
            <li>Contact</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
          <Link to="/blog">
            <li>Blog</li>
            <div className="dot-container">
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
          </Link>
        </ul>

        <div className="contact-box">
          <span className='contact-number'>(+1) 21X-XXX-8272</span>
          <img className='contact-icon' src={contactIcon} alt="" />
        </div>
      </div>

    </div>
  )
}

export default Navbar