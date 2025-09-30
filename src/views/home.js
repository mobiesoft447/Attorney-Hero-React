import React from 'react'
import { Link } from 'react-router-dom'

import { Helmet } from 'react-helmet'

import './home.css'

const Home = (props) => {
  return (
    <div className="home-container10">
      <Helmet>
        <title>Attorney Hero</title>
        <meta property="og:title" content="Attorney Hero" />
      </Helmet>
      <header data-thq="thq-navbar" className="home-navbar-interactive">
        <Link to="/" className="home-navlink">
          <img
            alt="logo"
            src="/pastedimage-7io8-200h-1500h.png"
            className="home-image1"
          />
        </Link>
        <div data-thq="thq-navbar-nav" className="home-desktop-menu">
          <nav className="home-links1">
            <span className="home-text10">
              <span>About us</span>
              <br></br>
            </span>
            <span className="home-text13">Our Services</span>
          </nav>
          <div className="home-buttons1">
            <button className="home-login1 button">Login</button>
          </div>
        </div>
        <div data-thq="thq-burger-menu" className="home-burger-menu">
          <svg viewBox="0 0 1024 1024" className="home-icon10">
            <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
          </svg>
        </div>
        <div data-thq="thq-mobile-menu" className="home-mobile-menu">
          <div className="home-nav">
            <div className="home-top">
              <img
                alt="image"
                src="/pastedimage-7io8-200h-1500h.png"
                className="home-logo"
              />
              <div data-thq="thq-close-menu" className="home-close-menu">
                <svg viewBox="0 0 1024 1024" className="home-icon12">
                  <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                </svg>
              </div>
            </div>
            <nav className="home-links2">
              <span className="home-text14">About us</span>
              <span className="home-text15">
                <span className="home-text16">Our Services</span>
                <br></br>
              </span>
            </nav>
            <div className="home-buttons2">
              <button className="home-login2 button">Login</button>
            </div>
          </div>
          <div>
            <svg viewBox="0 0 950.8571428571428 1024" className="home-icon14">
              <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
            </svg>
            <svg viewBox="0 0 877.7142857142857 1024" className="home-icon16">
              <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
            </svg>
            <svg viewBox="0 0 602.2582857142856 1024" className="home-icon18">
              <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
            </svg>
          </div>
        </div>
      </header>
      <div className="home-container11">
        <div className="home-container12">
          <span className="home-text18">Attorney Hero</span>
          <span className="home-text19">Powerful Legal Solutions</span>
          <span className="home-text20">
            Attorney Call The Attorney Hero! Get Award Winning Legal Help.
          </span>
          <div className="home-container13">
            <span className="home-text21">(877) 585-0443</span>
          </div>
        </div>
        <img
          alt="image"
          src="/imgpsh_fullsize_anim%20(2)-1500w.png"
          className="home-image2"
        />
      </div>
      <div className="home-container14">
        <span className="home-text22">Business Formation</span>
        <span className="home-text23">
          At Attorney Hero, we guide entrepreneurs through the complexities of
          business formation with precision and integrity. Our services
          encompass everything necessary to establish your business legally and
          effectively. This includes choosing the right business structure (LLC,
          corporation, or nonprofit), filing all required documents with the
          state, obtaining an Employer Identification Number (EIN), and ensuring
          compliance with all legal obligations. Our aim is to provide a solid
          foundation that supports your business&apos;s growth and legal
          protection.
        </span>
        <button type="button" className="home-button1 button">
          Read More
        </button>
      </div>
      <div className="home-container15">
        <div className="home-container16">
          <span className="home-text24">Demand Letters</span>
          <span className="home-text25">
            Leverage the power of the law with Attorney Hero&apos;s demand
            letter services. Ideal for addressing breaches of contract,
            outstanding debts, or other disputes, our professionally drafted
            demand letters can help you assert your rights and resolve issues
            efficiently. This service aims to provide a strong pre-litigation
            strategy that can save time and legal expenses by potentially
            avoiding court proceedings.
          </span>
        </div>
        <div className="home-container17">
          <img
            alt="image"
            src="/imgpsh_fullsize_anim%20(1)-1500w.png"
            className="home-image3"
          />
        </div>
      </div>
      <div className="home-container18">
        <span className="home-text26">Trusts and Wills</span>
        <span className="home-text27">
          Plan for the future with confidence through our Trusts and Wills
          services. Attorney Hero offers expert guidance in drafting wills and
          setting up trusts that safeguard your assets and ensure they are
          passed on according to your wishes. Whether it&apos;s a simple will or
          a more complex trust arrangement, we handle each case with the utmost
          care, ensuring your legacy is preserved and your loved ones are
          protected.
        </span>
      </div>
      <div className="home-container19">
        <div className="home-container20">
          <span className="home-text28">Contact Us Today</span>
          <span className="home-text29">
            <span>
              If you or a loved one has been involved in a car accident,
              don&apos;t hesitate to contact us today for a free consultation.
              Our car accident lawyer is here to help you navigate the legal
              process and ensure you receive the compensation you deserve.
            </span>
            <br></br>
            <br></br>
            <span>Call us at</span>
            <span className="home-text34"> (877) 585-0443</span>
            <span> or fill out the form below to get started.</span>
          </span>
          <input
            type="text"
            placeholder="Your Name"
            className="home-textinput1 input"
          />
          <input
            type="text"
            placeholder="Email"
            className="home-textinput2 input"
          />
          <textarea
            placeholder="Message"
            className="home-textarea textarea"
          ></textarea>
          <button type="button" className="home-button2 button">
            Send
          </button>
        </div>
        <img
          alt="image"
          src="/imgpsh_fullsize_anim%20(3)-600h.png"
          className="home-image4"
        />
      </div>
      <div className="home-container21">
        <div className="home-container22">
          <a
            href="https://www.tickled.app/publisher/signup/accident-lawyer-hero/"
            target="_blank"
            rel="noreferrer noopener"
            className="home-link"
          >
            Referral program
          </a>
          <span className="home-text36">Follow Us</span>
          <div className="home-container23">
            <svg viewBox="0 0 950.8571428571428 1024" className="home-icon20">
              <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
            </svg>
            <svg viewBox="0 0 877.7142857142857 1024" className="home-icon22">
              <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
            </svg>
            <svg viewBox="0 0 602.2582857142856 1024" className="home-icon24">
              <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
            </svg>
          </div>
        </div>
        <img
          alt="image"
          src="/image281725-rl7m9-400h-400h-200w.png"
          className="home-image5"
        />
        <div className="home-container24"></div>
        <span className="home-text37">
          © 2024 Attorney Hero, All Rights Reserved.
        </span>
      </div>
    </div>
  )
}

export default Home
