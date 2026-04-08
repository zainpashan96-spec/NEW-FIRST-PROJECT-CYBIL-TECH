import React from 'react'
import "../../styles/Blog.css"
import { Link } from 'react-router-dom'
import blogImage from "../../assets/images/Services/services-webdev-service-image.webp"
import formImage from "../../assets/images/Contact/cta-image.png"

const Blog = () => {
  return (
    <div className='blog-container'>


      {/* Banner Section -> Blog */}
      <section className="blog-banner-section">
        <div className="blog-banner-info">
          <h1 className="heading-first-blog">Blog</h1>
          <p className='banner-para-blog'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </section>

      {/* Blogs */}
      <section className="blog-section">

        <div className="blogs-container">
          <div className="blog-header-section">
            <h2 className="heading-two-blog">Read Our Latest <span className='highlight-text-blog'>Blogs</span>
            </h2>
            <p className="blog-section-para">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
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
        </div>
      </section>

      {/* Form Section -> Blog */}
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

export default Blog
