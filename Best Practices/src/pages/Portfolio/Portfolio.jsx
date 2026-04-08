import React from 'react'
import "../../styles/Portfolio.css"
import portfolioImage from "../../assets/images/Portfolio/portfolio-test-image.jpg"
import formImage from "../../assets/images/Contact/cta-image.png"

import { Link } from 'react-router-dom'

const Portfolio = () => {
  return (
    <div className='portfolio-main-container'>

      {/* Banner Section -> Portfolio */}
      <section className="portfolio-banner-section">

        <div className="portfolio-container">

          <div className="portfolio-banner-info">
            <h1 className="heading-first-portfolio">Portfolio</h1>
            <p className='banner-para-portfolio'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <Link to="/contact">
            <button className='portfolio-banner-btn'>contact us</button>
          </Link>
        </div>
      </section>

      {/* Section 2 for Images */}
      <div className="portfolio-images-container">
        <section className="images-section-first">
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
        </section>

        {/* Section 3 for Images */}
        <section className="images-section-first">
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
          <img className='portfolio-image' src={portfolioImage} alt="" />
        </section>
      </div>

      {/* Form Section -> Portfolio */}
      <section className="second-contact-form-section" >

        <div className="second-form-first-section">

          <div className="second-contact-form-header">
            <h2 className='heading-two-contact'>Let's work together</h2>
            <p className='contact-form-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
          </div>

          <form action="" className='form-special'>
            <div className='form-row-second'>
              <div className="input-detail">
                <span className='input-text'>Email *</span>
                <input type="email" name="" id="" placeholder='Enter Your Email' />
              </div>

              <div className="input-detail">
                <span className='input-text'>Message *</span>
                <input type="text" name="" id="" placeholder='Message' />
              </div>
            </div>

            <button type="submit" className='contact-btn-special'>
              <span>send</span>
            </button>
          </form>
        </div>

        <div className="form-image-container">
          <img className='form-image' src={formImage} alt="" />
        </div>
      </section >

    </div>
  )
}

export default Portfolio
