import React from 'react'
import "../../styles/CustomerSoftwareDevelop.css"
import softwareDevelopImage from "../../assets/images/Services/services-customerservice-image.webp"
import softwareDevelopFirst from "../../assets/icons/softwareDevelopFirst.svg"
import softwareDevelopSecond from "../../assets/icons/softwareDevelopSecond.svg"
import softwareDevelopThird from "../../assets/icons/softwareDevelopThird.svg"
import formImage from "../../assets/images/Contact/cta-image.png"

const CustomerSoftwareDevelop = () => {
  return (
    <div className='customer-software-develop'>

      {/* Main Section -> Customer Software Develop */}
      <div className="software-develop-banner">
        <div className="software-develop-first-part">
          <div className="software-develop-header">
            <h2 className='software-develop-heading-second'>Customer Software Development</h2>
            <p className='software-develop-banner-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy.</p>
          </div>
          <div className="software-develop-main-part">
            <p className="software-develop-main-para">
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
            <p className="software-develop-main-para">
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>
        </div>
        <div className="soft-develop-image-box">
          <div className='software-develop-image-container'>
            <img className='software-develop-image' src={softwareDevelopImage} alt="" />
          </div>
        </div>
      </div>

      {/* Tool We Use Section -> Customer Software Develop */}
      <section className="tool-section-main">
        <div className="tool-parent-container">
          <div className="tool-section-header">
            <h2 className='software-develop-heading-second'>Tools We Use</h2>
            <p className='software-develop-banner-para'>
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.
            </p>
          </div>
          <div className="tool-main">
            <div className="tool-para-container">
              <p className='software-develop-main-para'>
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
              </p>
              <p className='software-develop-main-para'>
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
              </p>
              <p className='software-develop-main-para'>
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
              </p>
            </div>
          </div>
          <div className="tool-we-use-section">
            <div className="tool-main-container">
              <div className="tool-container">
                <img src={softwareDevelopFirst} alt="" />
              </div>
              <div className="tool-container">
                <img src={softwareDevelopSecond} alt="" />
              </div>
              <div className="tool-container">
                <img src={softwareDevelopThird} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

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

export default CustomerSoftwareDevelop
