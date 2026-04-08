import React from 'react'
import '../../styles/Home.css'
import salyImage from "../../assets/images/Home/home-saly-image.png"
import sliderIconFirst from "../../assets/icons/home-slider-icon-first.svg"
import sliderIconSecond from "../../assets/icons/home-slider-icon-second.svg"
import sliderIconThird from "../../assets/icons/home-slider-icon-third.svg"
import sliderIconFour from "../../assets/icons/home-slider-icon-four.svg"
import sliderIconFive from "../../assets/icons/home-slider-icon-five.svg"
import sliderIconSix from "../../assets/icons/home-slider-icon-six.svg"
import storyIconFirst from "../../assets/icons/home-our-story-icon-first.svg"
import storyIconSecond from "../../assets/icons/home-our-story-icon-second.svg"
import storyIconThird from "../../assets/icons/home-our-story-icon-third.svg"
import offerIconFirst from "../../assets/icons/home-what-we-offer-icon-first.svg"
import offerIconSecond from "../../assets/icons/home-what-we-offer-icon-second.svg"
import offerIconThird from "../../assets/icons/home-what-we-offer-icon-third.svg"
import offerIconFour from "../../assets/icons/home-what-we-offer-icon-four.svg"
import offerIconFive from "../../assets/icons/home-what-we-offer-icon-five.svg"
import arrowIcon from "../../assets/icons/arrow-icon.svg"
import ourStroyImages from "../../assets/images/Home/home-our-story-images.png"
import workImage from "../../assets/images/Home/home-our-work-image.jpg"
import whyUsImage from "../../assets/images/Home/home-why-us-group-image.png"
import whyUsGirlImage from "../../assets/images/Home/home-girl-image.png"
import formImage from "../../assets/images/Contact/cta-image.png"

import { Link } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll'

const Home = () => {
  return (
    <div className='home-container'>

      {/* First Section -> Banner */}
      <section className="banner-section">

        <div className="banner-info">
          <p className='highlight-para'>Automate & Hire</p>
          <h1 className='heading-first'>We’re <span className='highlight-text-first'>Cybil</span> Best Digital Partner</h1>
          <p className='banner-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          <ScrollLink to="form-section-unique">
            <button className='banner-btn'>
              LET'S GET STARTED
              <img className='arrow-icon-large' src={arrowIcon} alt="" />
            </button>
          </ScrollLink>
        </div>

        {/* <div className='banner-card'>
            <p className='banner-card-highlight'>500+</p>
            <p className='banner-card-para'>Companies</p>
          </div> */}

        <div className="banner-home-image-container">
          <img className='banner-image' src={salyImage} alt="Home Banner Saly" />
        </div>

      </section>

      {/* Second Section -> Slider */}
      <section className="slisection">
        <div className="sli-container">
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconFirst} alt="" />
            </div>
          </a>
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconSecond} alt="" />
            </div>
          </a>
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconThird} alt="" />
            </div>
          </a>
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconFour} alt="" />
            </div>
          </a>
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconFive} alt="" />
            </div>
          </a>
          <a href="#" target='_blank'>
            <div className="sli-image-container">
              <img src={sliderIconSix} alt="" />
            </div>
          </a>
        </div>
      </section>


      {/* Third Section -> Our Story */}
      <section className='story-section'>
        <div className="section-header">
          <h2 className='heading-two'>A part from <span className='highlight-text-second'>Our Story</span></h2>
          <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="story-sub-section">
          <img className='our-story-image' src={ourStroyImages} alt="" />

          <div className="story-content">
            <div className="story-content-header">
              <h3 className='heading-three'>All the info you need - in one place</h3>
              <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
            </div>
            <div className="actuall-content-container">
              <div className="actuall-content-item">
                <div className="actuall-content-icon content-icon-first">
                  <img src={storyIconFirst} alt="" />
                </div>
                <div>
                  <h5 className='heading-five'>A part from our story</h5>
                  <p className='content-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>
              <div className="actuall-content-item">
                <div className="actuall-content-icon content-icon-second">
                  <img src={storyIconSecond} alt="" />
                </div>
                <div>
                  <h5 className='heading-five'>Some words about our team</h5>
                  <p className='content-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>
              <div className="actuall-content-item">
                <div className="actuall-content-icon content-icon-third">
                  <img src={storyIconThird} alt="" />
                </div>
                <div>
                  <h5 className='heading-five'>No need to define our values</h5>
                  <p className='content-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>
              <Link to="/about">
                <button className="search-btn">
                  READ MORE
                  <img className='arrow-icon-small' src={arrowIcon} alt="" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Section Four -> Our Work */}
      <section className="work-section">
        <div className="section-header">
          <h2 className='heading-two'>Screens from <span className='highlight-text-second'>Our work</span></h2>
          <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>
        <div className="work-content">
          <div className="work-info">
            <p className='highlight-para'>Our Showcase</p>
            <h3 className='heading-three'>Experience a better website design</h3>
            <p className='simple-para work-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
            <Link to="/portfolio">
              <button className='search-btn'>
                EXPLORE MORE
                <img className='arrow-icon-small' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>
          <img className='work-image' src={workImage} alt="" />
        </div>
      </section>


      {/* Section Five -> What We Offer */}
      <section className="offer-section">
        <div className="section-header">
          <h2 className='heading-two'>What we <span className='highlight-text-second'>Offer</span></h2>
          <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="offer-cards-container">

          <div className="offer-card">
            <div className="offer-card-icon card-icon-first">
              <img src={offerIconFirst} alt="" />
            </div>
            <h5 className="card-heading-five">Customer Software Development</h5>
            <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy...</p>
            <Link to="/customerSoftwareDevelop">
              <button className='search-btn card-search-btn'>
                FIND OUT MORE
                <img className='arrow-icon' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>

          <div className="offer-card">
            <div className="offer-card-icon card-icon-second">
              <img src={offerIconSecond} alt="" />
            </div>
            <h5 className="card-heading-five">Website Design and Development</h5>
            <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy...</p>
            <Link to="/websiteDesighDevelop">
              <button className='search-btn card-search-btn'>
                FIND OUT MORE
                <img className='arrow-icon' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>

          <div className="offer-card">
            <div className="offer-card-icon card-icon-third">
              <img src={offerIconThird} alt="" />
            </div>
            <h5 className="card-heading-five">Shopify Store Development</h5>
            <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy...</p>
            <Link to="/shopifyStoreDevelop">
              <button className='search-btn card-search-btn'>
                FIND OUT MORE
                <img className='arrow-icon' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>

          <div className="offer-card">
            <div className="offer-card-icon card-icon-four">
              <img src={offerIconFour} alt="" />
            </div>
            <h5 className="card-heading-five">Wordpress Web Development</h5>
            <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy...</p>
            <Link to="/wordPressDevelop">
              <button className='search-btn card-search-btn'>
                FIND OUT MORE
                <img className='arrow-icon' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>

          <div className="offer-card">
            <div className="offer-card-icon card-icon-five">
              <img src={offerIconFive} alt="" />
            </div>
            <h5 className="card-heading-five">e-Commerce Website with React Js</h5>
            <p className='simple-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy...</p>
            <Link to="/eCommerceWebsiteDevelop">
              <button className='search-btn card-search-btn'>
                FIND OUT MORE
                <img className='arrow-icon' src={arrowIcon} alt="" />
              </button>
            </Link>
          </div>

        </div>
      </section>

      {/* Section Six -> Why Us */}
      <section className="why-us-section">
        <div className="section-header">
          <h2 className="heading-two">Why <span className='highlight-text-second'>Us</span></h2>
          <p className="simple-para">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>
        <div className="why-content">
          <img className='why-us-image' src={whyUsImage} alt="" />
          <ol className='why-content-list'>
            <li>
              <div className="circle highlight-circle">
                <div className="inner-circle"></div>
              </div>
              <div className="list-item-content">
                <h5 className='list-heading-five'>A part from our story</h5>
                <p className='list-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              </div>
            </li>
            <li>
              <div className="circle">
                <div className="inner-circle"></div>
              </div>
              <div className="list-item-content">
                <h5 className='list-heading-five'>A part from our story</h5>
                <p className='list-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              </div>
            </li>
            <li>
              <div className="circle">
                <div className="inner-circle"></div>
              </div>
              <div className="list-item-content">
                <h5 className='list-heading-five'>A part from our story</h5>
                <p className='list-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              </div>
            </li>
          </ol>
          <img className='girl-image' src={whyUsGirlImage} alt="" />
        </div>
      </section>

      {/* Section Seven -> Form */}
      <section className="second-contact-form-section" id='form-section-unique'>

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

export default Home
