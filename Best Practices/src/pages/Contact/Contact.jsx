import React from 'react'
import "../../styles/Contact.css"
import arrowIconContact from "../../assets/icons/arrow-icon.svg"
import formImage from "../../assets/images/Contact/cta-image.png"

const Contact = () => {
  return (
    <div className='contact-container'>


      {/* Banner Section -> Contact */}
      <section className="contact-banner-section">
        <div className="cantact-banner-info">
          <h1 className='heading-first-contact'>Contact</h1>
          <p className='banner-para-contact'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </section>


      {/* Contact Form Section */}
      <section className="contact-form-section">

        <div className="contact-form-container">

          <div className="contact-form-header">
            <div className='heading-container'>
              <h2 className="heading-two-contact">Send Us Just A <span className='highlight-text-contact'>Text</span>
              </h2>
            </div>
            <p className='contact-form-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
          </div>

          <form action="">

            <div className="form-row">
              <div className="user-detail">
                <span className='input-text'>Name *</span>
                <input type="text" name="" id="" placeholder='Enter Your Name' />
              </div>

              <div className="user-detail">
                <span className='input-text'>Email *</span>
                <input type="email" name="" id="" placeholder='Enter Your Email' />
              </div>
            </div>


            <div className="form-row">
              <div className="user-detail">
                <span className='input-text'></span>
                <input type="tel" name="" id="" placeholder='+92 3039227107' />
              </div>

              <div className="user-detail">
                <span className='input-text'></span>
                <input type="date" name="" id="" />
              </div>
            </div>

            <div className="user-detail user-detail-special">
              <span className='input-text'></span>
              <input type="text" name="" id="" placeholder='Website' />
            </div>

            <div>
              <textarea name="" id="" cols="30" rows="3" placeholder='Typing start here...'></textarea>
            </div>

            <button className='contact-form-btn'>
              <span>send</span>
              <img className='contact-icon-arrow-special' src={arrowIconContact} alt="" />
            </button>

          </form>
        </div>
      </section >

      {/* Form Section -> Contact */}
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

    </div >
  )
}

export default Contact
