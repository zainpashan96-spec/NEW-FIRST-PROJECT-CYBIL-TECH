import React from 'react'
import "../../styles/Footer.css"
import logo from "../../assets/icons/logo.svg"
import pakistanFlagImage from "../../assets/images/Home/pakistan-flag-image.png"
import unitedStates from "../../assets/images/Home/united-states-image.png"
import telephoneIcon from "../../assets/icons/contact-icon.svg"
import footerIconFirst from "../../assets/icons/footer-icon-first.svg"
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className="footer-main-container">
      <div className="footer-container">


        <div className="logo-container">
          <img className='footer-logo' src={logo} alt="" />
        </div>


        <div className="footer-info">


          <div className="footer-info-main">
            <div className="footer-info-section footer-section-space">
              <p className='simple-para-footer'>2105 Vista Weste NW STE E 3100</p>
              <p className='simple-para-footer'>Albuquerque NM 87120-3693.</p>
            </div>
            <div className="footer-info-section footer-section-border">
              <p className='simple-para-footer'>2105 Vista Weste NW STE E 3100</p>
              <p className='simple-para-footer'>Albuquerque NM 87120-3693.</p>
            </div>
          </div>


          <div className="footer-special-sections">

            <div className="footer-special-section-second">
              <div className="footer-second-sub-section">
                <img className='footer-flag-icon' src={unitedStates} alt="" />
                <img className='footer-contact-icon' src={telephoneIcon} alt="" />
              </div>
              <div className="footer-second-sub-section">
                <img className='footer-flag-icon' src={pakistanFlagImage} alt="" />
                <img className='footer-contact-icon' src={telephoneIcon} alt="" />
              </div>
            </div>

            <div className="footer-section">
              <p className='special-para-footer'>Privacy & Policy</p>
            </div>
            <div className="footer-section">
              <p className='special-para-footer'>vectors</p>
            </div>
            <div className="footer-section">
              <p className='special-para-footer'>Terms & Condition</p>
            </div>
            <div className="footer-section">
              <div className="footer-sub-section">
                <Link to="/">
                  <p className='footer-highlight-text'>CYBIL TECH</p>
                </Link>
                {/* <img src={footerIconFirst} alt="" /> */}
                <p className='special-para-footer'>2026</p>
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  )
}

export default Footer
