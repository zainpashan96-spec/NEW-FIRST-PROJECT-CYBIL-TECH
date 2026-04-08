import "../../styles/About.css"
import aboutBannerImage from "../../assets/images/About/about-city-image.png"
import teamMemberFirst from "../../assets/images/About/about-leejons-image.png"
import teamMemberSecond from "../../assets/images/About/about-johnjons-image.png"
import teamMemberThird from "../../assets/images/About/about-jackjons-image.png"
import teamMemberFour from "../../assets/images/About/about-anijons-image.png"
import ourValueImage from "../../assets/images/About/about-our-value-image.png"
import leftToRightArrow from "../../assets/icons/arrow-icon.svg"
import rightToleftArrow from "../../assets/icons/right-to-left-arrow.svg"
import aboutValueIcon from "../../assets/icons/home-our-story-icon-first.svg"
import formImage from "../../assets/images/Contact/cta-image.png"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const About = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1
  };

  let sliderData = [
    {
      url: teamMemberFirst,
      name: "Lee Jons",
      post: "CEO",
    },
    {
      url: teamMemberSecond,
      name: "John Jons",
      post: "Developer",
    },
    {
      url: teamMemberThird,
      name: "Jack Jons",
      post: "Manager",
    },
    {
      url: teamMemberFour,
      name: "Ani Jons",
      post: "Designer",
    },
    // {
    //   url: teamMemberThird,
    //   name: "Ben Johnson",
    //   post: "QA Enginneer",
    // },
    // {
    //   url: teamMemberFirst,
    //   name: "Ozil Khan",
    //   post: "Co-Director",
    // },
    // {
    //   url: teamMemberSecond,
    //   name: "Sara Jons",
    //   post: "BOD",
    // },
    // {
    //   url: teamMemberThird,
    //   name: "Can Yaman",
    //   post: "Project Manager",
    // },
  ]

  return (
    <div className='about-main-container'>

      {/* Banner Section -> About */}
      <section className="about-banner-section">
        <div className="about-banner-info">
          <div className="about-banner-content">
            <h1 className='heading-first-about'>Our Story</h1>
            <p className="about-info-para">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
        </div>
        <div className="about-banner-image-container">
          <img className='about-banner-image' src={aboutBannerImage} alt="" />
        </div>
      </section>






      <section className="our-team-section">

        <div className="section-header-about">
          <h2 className="heading-two-about">Our Team</h2>
          <p className='simple-para-about about-small-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="slider-parent-container">
          <div className="slider-child-container">

            <div className="slider-arrow-container">
              <img className='slider-arrow-icon' src={rightToleftArrow} alt='' />
              <img className='slider-arrow-icon' src={leftToRightArrow} alt='' />
            </div>

            <div className="slider-main-container">
              <div className="our-team-info">



                {/* <Slider {...settings}> */}
                {sliderData.map((data, index) => (
                  <div key={index}>
                    <div>
                      <img className="team-member-image" src={data.url} />
                    </div>
                    <div className="team-member-info">
                      <h6 className="member-name">{data.name}</h6>
                      <p className="simple-para-about">{data.post}</p>
                      <p className="simple-para-about about-member">Lorem inpum is simply dummy text of the and typesetting industry printing an industry.</p>
                    </div>
                  </div>
                ))}
                {/* </Slider> */}



                {/* <div className="team-item">
                  <img className='team-member-image' src={teamMemberFirst} alt="" />
                  <div className="team-member-info">
                    <h6 className='member-name'>Lee Jons</h6>
                    <p className='simple-para-about'>CEO</p>
                    <p className='simple-para-about about-member'>Lorem inpum is simply dummy text of the and typesetting industry printing an industry.</p>
                  </div>
                </div> */}

                {/* <div className="team-item">
                  <img className='team-member-image' src={teamMemberSecond} alt="" />
                  <div className="team-member-info">
                    <h6 className='member-name'>John Jons</h6>
                    <p className='simple-para-about'>Developer</p>
                    <p className='simple-para-about about-member'>Lorem inpum is simply dummy text of the and typesetting industry printing an industry.</p>
                  </div>
                </div> */}

                {/* <div className="team-item">
                  <img className='team-member-image' src={teamMemberThird} alt="" />
                  <div className="team-member-info">
                    <h6 className='member-name'>Jack Jons</h6>
                    <p className='simple-para-about'>Manager</p>
                    <p className='simple-para-about about-member'>Lorem inpum is simply dummy text of the and typesetting industry printing an industry.</p>
                  </div>
                </div> */}

                {/* <div className="team-item">
                  <img className='team-member-image' src={teamMemberFour} alt="" />
                  <div className="team-member-info">
                    <h6 className='member-name'>Ani Jons</h6>
                    <p className='simple-para-about'>Designer</p>
                    <p className='simple-para-about about-member'>Lorem inpum is simply dummy text of the and typesetting industry printing an industry.</p>
                  </div>
                </div> */}

              </div>
            </div>


          </div>
        </div>

        <div className="team-section-para">
          <p className='about-info-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </section>
























      {/* Our Values Section -> About */}
      <section className="our-values-section">

        <div className="section-header-about">
          <h2 className="heading-two-about">Our Values</h2>
          <p className="simple-para-about about-small-para">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>


        {/* Content */}
        <div className="value-content">

          <div className="value-content-image">
            <img className='our-value-image' src={ourValueImage} alt="" />
          </div>



          {/* Value Items */}
          <div className="value-sub-section">


            <div className="value-item">
              <div className="value-icon-container value-icon-first">
                <img className='value-icon' src={aboutValueIcon} alt="" />
              </div>
              <div className="value-item-info">
                <h5 className='heading-five-value'>SELFLESS</h5>
                <p className='simple-para-about about-value-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>

            <div className="value-item value-item-second">
              <div className="value-icon-container value-icon-second">
                <img className='value-icon' src={aboutValueIcon} alt="" />
              </div>
              <div className="value-item-info">
                <h5 className='heading-five-value'>SELFLESS</h5>
                <p className='simple-para-about about-value-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>


            <div className="value-item value-item-third">
              <div className="value-icon-container value-icon-third">
                <img className='value-icon' src={aboutValueIcon} alt="" />
              </div>
              <div className="value-item-info">
                <h5 className='heading-five-value'>SELFLESS</h5>
                <p className='simple-para-about about-value-para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>


          </div>
        </div>

        <div className="team-section-para">
          <p className='about-info-para'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
      </section>

      {/* Form Section -> About */}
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

export default About
