import React from 'react'
import "../../styles/Services.css";
import serviceImage from "../../assets/images/Services/services-customerservice-image.webp"
import serviceImageSecond from "../../assets/images/Services/services-ecommerce-image.webp"
import serviceImageThird from "../../assets/images/Services/services-webdev-service-image.webp"
import formImage from "../../assets/images/Contact/cta-image.png"

import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className='services-main-container'>

      {/* Banner Section -> Services */}
      <section className="services-banner-section">
        <div className="services-banner-info">
          <h1 className='banner-heading-first'>Our Services</h1>
          <p className='service-banner-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
        <Link to="/contact">
          <button className="contact-btn">CONTACT US</button>
        </Link>
      </section>

      {/* Our Services -> Services */}
      <div className="services-container">

        {/* Service */}
        <section className="service-container">
          <div className="service-info">
            <h4 className='heading-four-service'>Customer Software Development</h4>
            <div className="service-content">
              <p className='service-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
              <div className="service-para-box">
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
          <img className='service-image' src={serviceImage} alt="" />
        </section>

        {/* Service */}
        <section className="service-container">
          <div className="service-info">
            <h4 className='heading-four-service'>Shopify Store Development</h4>
            <div className="service-content">
              <p className='service-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
              <div className="service-para-box">
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
          <img className='service-image' src={serviceImage} alt="" />
        </section>

        {/* Service */}
        <section className="service-container">
          <div className="service-info">
            <h4 className='heading-four-service'>Wordpress Web Development</h4>
            <div className="service-content">
              <p className='service-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
              <div className="service-para-box">
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
          <img className='service-image' src={serviceImageThird} alt="" />
        </section>

        {/* Service */}
        <section className="service-container">
          <div className="service-info">
            <h4 className='heading-four-service'>e-Commerce Website with React Js</h4>
            <div className="service-content">
              <p className='service-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
              <div className="service-para-box">
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
          <img className='service-image' src={serviceImageSecond} alt="" />
        </section>

        {/* Service */}
        <section className="service-container">
          <div className="service-info">
            <h4 className='heading-four-service'>Website Design and Development</h4>
            <div className="service-content">
              <p className='service-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
              <div className="service-para-box">
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p className='service-para-small'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
          <img className='service-image' src={serviceImageThird} alt="" />
        </section>

      </div>

      {/* Form Section */}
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

export default Services
