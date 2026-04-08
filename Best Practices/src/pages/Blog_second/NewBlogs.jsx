import React from 'react'
import blogImage from "../../assets/images/Services/services-webdev-service-image.webp"
import formImage from "../../assets/images/Contact/cta-image.png"
import { Link } from 'react-router-dom'

const NewBlogs = () => {
  return (
    <div className='blog-container-main'>

      {/* Banner Section -> Customer Software Development */}
      <section className="blog-banner-section">
        <div className="blog-banner-info">
          <h1 className="heading-first-blog">Blog</h1>
          <p className='banner-para-blog'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </section>

      {/* Customer Software Development Section */}
      <section className="customer-soft-develop-section">
        <div className="soft-dev-main-container">
          <div className="customer-soft-first-container">

            <div className="customer-soft-develop-header">
              <h3 className='customer-soft-heading-three'>New Blog</h3>
              <p className='customer-soft-header-para'>
                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
              </p>
            </div>

            <div className="customer-soft-develop-info">
              <p className="para-cus-soft-develop">
                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. orem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
            <div className="customer-soft-image-box">
              <img className='cus-soft-img-special' src={blogImage} alt="" />
            </div>
            <div className="customer-soft-another-info">
              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <p className='para-cus-soft-develop'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. orem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
          </div>
          <div className="customer-soft-second-container">
            <div className="soft-develop-img-box">
              <img className='soft-dev-image' src={blogImage} alt="" />
            </div>
            <div className="soft-develop-img-box">
              <img className='soft-dev-image' src={blogImage} alt="" />
            </div>
          </div>
        </div>

        <div className="blog-sub-section">

          {/* Blog */}
          <div className="blog-item">
            <img className='blog-image' src={blogImage} alt="" />
            <div className="blog-info-container">
              <div className="main-info-blog">
                <p>John Doe</p>
                <span>2022-11-01</span>
              </div>
              <Link to="/cusSoftDevelopBlog">
                <h6 className="heading-six-blog">Customer Software Development</h6>
              </Link>
              <p className='blog-simple-para'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
              <div className="blog-btn-section">
                <button className='blog-btn'>Backend</button>
                <button className='blog-btn'>Security</button>
              </div>
            </div>
          </div>

          {/* Blog */}
          <div className="blog-item">
            <img className='blog-image' src={blogImage} alt="" />
            <div className="blog-info-container">
              <div className="main-info-blog">
                <p>John Son</p>
                <span>2022-11-01</span>
              </div>
              <Link to="/newBlogs">
                <h6 className="heading-six-blog">New Blog</h6>
              </Link>
              <p className='blog-simple-para'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
              <div className="blog-btn-section">
                <button className='blog-btn'>Backend</button>
                <button className='blog-btn'>Security</button>
              </div>
            </div>
          </div>

          {/* Blog */}
          <div className="blog-item">
            <img className='blog-image' src={blogImage} alt="" />
            <div className="blog-info-container">
              <div className="main-info-blog">
                <p>Ami Doe</p>
                <span>2022-11-01</span>
              </div>
              <Link to="/cybilTechBlog">
                <h6 className="heading-six-blog">Cybil Tech</h6>
              </Link>
              <p className='blog-simple-para'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
              <div className="blog-btn-section">
                <button className='blog-btn'>Backend</button>
                <button className='blog-btn'>Security</button>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* Form Section -> Customer Software Development */}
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

export default NewBlogs
