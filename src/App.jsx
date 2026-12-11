import { useEffect, useState } from 'react'
import {
  FiArrowRight, FiAward, FiCheck, FiInstagram, FiMenu, FiPhone,
  FiShoppingBag, FiStar, FiTruck, FiX, FiMapPin, FiClock, FiMail,
  FiFacebook, FiHeart, FiLayers, FiUsers,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { images } from './config/images'
import './App.css'

const PHONE = '+918697483773'
const WHATSAPP = '918697483773'
const EMAIL = 'ClothingReckkles@gmail.com'
const INSTAGRAM_URL = 'https://www.instagram.com/reckklessclothing/'
const STORE_URL = 'https://share.google/k5d6C86trKYbiju99'
const WHATSAPP_SHARE_URL = `https://web.whatsapp.com/send/?text=${encodeURIComponent(STORE_URL)}`
const SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || ''

const whatsappUrl = (message = 'Hello Reckkless Clothing, I would like to know more.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

const collections = [
  ['Oversized T-Shirts', 'Relaxed silhouettes designed for everyday confidence.', '01'],
  ['Premium T-Shirts', 'Refined essentials with elevated fits and finishes.', '02'],
  ['Streetwear Collection', 'Bold drops inspired by the energy of the streets.', '03'],
  ['Casual Collection', 'Effortless wardrobe staples for every plan.', '04'],
  ['Seasonal Collection', 'Fresh colors and limited styles for the season.', '05'],
  ['New Arrivals', 'The newest Reckkless pieces, ready to wear.', '06'],
]

const productNames = [
  'Midnight Oversized Tee', 'Sandstone Box Tee', 'Core Black Oversized', 'Urban Graphic Tee',
  'Forest Premium Tee', 'Ivory Heavyweight Tee', 'Monochrome Street Tee', 'Clay Washed Tee',
  'Noir Essential Tee', 'Weekend Graphic Tee', 'Studio White Tee', 'Reckless Heritage Tee',
]

const testimonials = [
  ['Arjun Das', 'Serampore', 'The fit is genuinely premium and delivery was quick. My new favorite store.'],
  ['Sohini Roy', 'Konnagar', 'Loved the oversized tee collection. The fabric feels much better than expected.'],
  ['Rohan Sen', 'Hooghly', 'Clean designs, great quality and very responsive on WhatsApp.'],
  ['Mishal Ahmed', 'Chinsurah', 'Ordered a few tees for a group and they looked excellent.'],
  ['Tanushree Ghosh', 'Rishra', 'Modern streetwear that is still comfortable for daily wear.'],
  ['Ishan Mukherjee', 'Serampore', 'Premium look at a fair price. Reckkless has become my go-to brand.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [inquiryStatus, setInquiryStatus] = useState({ type: '', message: '' })
  const [callbackStatus, setCallbackStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [callbackSubmitting, setCallbackSubmitting] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const submitInquiry = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (form.website?.value) return

    const lastSubmission = Number(localStorage.getItem('reckkless_last_submission') || 0)
    if (Date.now() - lastSubmission < 30000) {
      setInquiryStatus({ type: 'error', message: 'Please wait a moment before submitting another inquiry.' })
      return
    }

    const data = Object.fromEntries(new FormData(form).entries())
    if (!/^[6-9]\d{9}$/.test(data.mobile.replace(/\D/g, '').slice(-10))) {
      setInquiryStatus({ type: 'error', message: 'Please enter a valid 10-digit Indian mobile number.' })
      return
    }

    setSubmitting(true)
    setInquiryStatus({ type: '', message: '' })
    try {
      if (SCRIPT_URL) {
        await fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'inquiry', ...data }),
        })
      }
      localStorage.setItem('reckkless_last_submission', String(Date.now()))
      form.reset()
      setInquiryStatus({
        type: 'success',
        message: 'Thank you for contacting Reckkless Clothing. We have received your inquiry and will get back to you shortly.',
      })
    } catch {
      setInquiryStatus({ type: 'error', message: 'Something went wrong. Please try again or contact us on WhatsApp.' })
    } finally {
      setSubmitting(false)
    }
  }

  const submitCallback = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (form.website?.value) return
    const data = Object.fromEntries(new FormData(form).entries())
    if (!/^[6-9]\d{9}$/.test(data.mobile.replace(/\D/g, '').slice(-10))) {
      setCallbackStatus({ type: 'error', message: 'Please enter a valid 10-digit mobile number.' })
      return
    }

    setCallbackSubmitting(true)
    try {
      if (SCRIPT_URL) {
        await fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'callback', ...data }),
        })
      }
      form.reset()
      setCallbackStatus({ type: 'success', message: 'Our team will contact you shortly.' })
    } catch {
      setCallbackStatus({ type: 'error', message: 'Unable to request a callback. Please try WhatsApp.' })
    } finally {
      setCallbackSubmitting(false)
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Reckkless Clothing home">
          <span className="brand-mark">R</span>
          <span>RECKKLESS<small>CLOTHING</small></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#collections" onClick={closeMenu}>Collections</a>
          <a href="#products" onClick={closeMenu}>Shop</a>
          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-social" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
            <FiInstagram />
          </a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <img className="hero-image" src={images.hero} alt="Premium streetwear fashion by Reckkless Clothing" fetchPriority="high" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">SERAMPORE · WEST BENGAL</p>
            <h1>Wear Your<br /><em>Reckless</em> Side.</h1>
            <p className="hero-copy">Premium streetwear made for those who refuse to blend in.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#collections">Explore Collection <FiArrowRight /></a>
              <a className="button button-ghost" href="#contact">Contact Us</a>
              <a className="whatsapp-inline" href={whatsappUrl()} target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp Us</a>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>Discover</span><i /></a>
        </section>

        <section className="marquee" aria-label="Brand qualities">
          <div><span>PREMIUM QUALITY</span><b>✦</b><span>LIMITED DROPS</span><b>✦</b><span>UNIQUE DESIGN</span><b>✦</b><span>MADE WITH ATTITUDE</span><b>✦</b></div>
        </section>

        <section className="about section light" id="about">
          <div className="section-label">01 — Our Story</div>
          <div className="about-grid">
            <div className="about-image-wrap">
              <img src={images.about} alt="Reckkless Clothing lifestyle" loading="lazy" />
              <div className="image-badge"><strong>R</strong><span>EST. SERAMPORE</span></div>
            </div>
            <div className="about-copy">
              <p className="eyebrow dark">ROOTED IN SERAMPORE</p>
              <h2>Made for the bold.<br />Built for <em>everyday.</em></h2>
              <p>Reckkless Clothing was born with a simple belief: great style should be expressive, comfortable and accessible. From our roots in Serampore, we create fashion that carries the energy of West Bengal into a confident new era.</p>
              <p>Every drop blends modern silhouettes, considered details and quality fabrics—because standing out should feel natural.</p>
              <a className="text-link" href="#contact">Discover our philosophy <FiArrowRight /></a>
            </div>
          </div>
          <div className="stats">
            <div><strong>1K+</strong><span>Happy Customers</span></div>
            <div><strong>06+</strong><span>Product Categories</span></div>
            <div><strong>12+</strong><span>Fashion Collections</span></div>
            <div><strong>NEW</strong><span>Every Season</span></div>
          </div>
        </section>

        <section className="collections section" id="collections">
          <div className="section-heading">
            <div><p className="eyebrow">CURATED FOR YOU</p><h2>Featured <em>Collections</em></h2></div>
            <a className="text-link" href="#products">View all products <FiArrowRight /></a>
          </div>
          <div className="collection-grid">
            {collections.map(([name, description, number], index) => (
              <article className="collection-card" key={name}>
                <img src={images.collections[index]} alt={name} loading="lazy" />
                <div className="collection-shade" />
                <div className="collection-number">{number}</div>
                <div className="collection-info">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a href="#products" aria-label={`Explore ${name}`}>Explore <FiArrowRight /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="products section light" id="products">
          <div className="section-heading dark-heading">
            <div><p className="eyebrow dark">TRENDING NOW</p><h2>Most <em>Wanted</em></h2></div>
          </div>
          <div className="product-grid">
            {productNames.map((name, index) => (
              <article className="product-card" key={name}>
                <div className="product-image">
                  <img src={images.products[index]} alt={name} loading="lazy" />
                  {index < 3 && <span className="product-tag">NEW</span>}
                  <a className="product-heart" href={whatsappUrl(`Hello, I am interested in ${name} from Reckkless Clothing.`)} target="_blank" rel="noreferrer" aria-label={`Inquire about ${name}`}><FiHeart /></a>
                </div>
                <div className="product-meta">
                  <p>{index % 3 === 0 ? 'Streetwear' : index % 3 === 1 ? 'Premium Cotton' : 'Oversized Fit'}</p>
                  <h3>{name}</h3>
                  <a href={whatsappUrl(`Hello, I am interested in ${name} from Reckkless Clothing.`)} target="_blank" rel="noreferrer">
                    Inquire Now <FiArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="why section">
          <div className="section-heading">
            <div><p className="eyebrow">THE RECKKLESS DIFFERENCE</p><h2>Why choose <em>us</em></h2></div>
          </div>
          <div className="benefit-grid">
            {[
              [FiAward, 'Premium Quality', 'Carefully selected fabrics and finishes.'],
              [FiLayers, 'Comfortable Fit', 'Built to move with your every day.'],
              [FiStar, 'Modern Designs', 'Fresh, distinctive styles with purpose.'],
              [FiShoppingBag, 'Affordable Luxury', 'Premium presence without the premium price.'],
              [FiTruck, 'Trending Styles', 'Always in step with what is next.'],
              [FiUsers, 'Trusted Local Brand', 'Local roots with a quality-first mindset.'],
            ].map(([Icon, title, copy]) => (
              <article className="benefit" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery section light">
          <div className="section-heading dark-heading">
            <div><p className="eyebrow dark">FROM THE LOOKBOOK</p><h2>Seen on <em>the streets</em></h2></div>
          </div>
          <div className="gallery-grid">
            {images.gallery.map((src, index) => (
              <img key={src} src={src} alt={`Reckkless fashion look ${index + 1}`} loading="lazy" />
            ))}
          </div>
        </section>

        <section className="testimonials section">
          <div className="section-heading">
            <div><p className="eyebrow">CUSTOMER VOICES</p><h2>Loved <em>locally</em></h2></div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map(([name, location, review]) => (
              <article className="testimonial" key={name}>
                <div className="stars">{[1,2,3,4,5].map((star) => <FiStar key={star} />)}</div>
                <p>“{review}”</p>
                <div><strong>{name}</strong><span>{location}, West Bengal</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="instagram section light">
          <div className="instagram-heading">
            <div><p className="eyebrow dark">FOLLOW THE JOURNEY</p><h2>@reckklessclothing</h2></div>
            <a className="button button-black" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><FiInstagram /> Follow on Instagram</a>
          </div>
          <div className="instagram-grid">
            {images.gallery.concat(images.gallery.slice(0, 2)).map((src, index) => (
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" key={`${src}-${index}`}>
                <img src={src} alt={`Instagram post ${index + 1}`} loading="lazy" />
                <span><FiInstagram /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="inquiry section" id="contact">
          <div className="inquiry-intro">
            <p className="eyebrow">CUSTOMER INQUIRY CENTER</p>
            <h2>Let’s talk <em>style.</em></h2>
            <p>Product availability, bulk orders or collaborations—tell us what you need.</p>
            <div className="contact-lines">
              <a href={`tel:${PHONE}`}><FiPhone /> <span>{PHONE}</span></a>
              <a href={`mailto:${EMAIL}`}><FiMail /> <span>{EMAIL}</span></a>
              <a href={STORE_URL} target="_blank" rel="noreferrer"><FiMapPin /> <span>Serampore, Hooghly, West Bengal</span></a>
            </div>
          </div>
          <form className="inquiry-form" onSubmit={submitInquiry}>
            <div className="form-row">
              <label>Full Name<input name="name" required placeholder="Your name" /></label>
              <label>Mobile Number<input name="mobile" required inputMode="numeric" placeholder="+91 98765 43210" /></label>
            </div>
            <div className="form-row">
              <label>Email Address<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label>Subject<input name="subject" required placeholder="How can we help?" /></label>
            </div>
            <label>Reason For Inquiry
              <select name="inquiryType" required defaultValue="">
                <option value="" disabled>Select a reason</option>
                <option>Product Inquiry</option>
                <option>Bulk Order</option>
                <option>New Collection Inquiry</option>
                <option>Collaboration</option>
                <option>General Question</option>
              </select>
            </label>
            <label>Customer Query<textarea name="message" required rows="4" placeholder="Tell us more about your requirement" /></label>
            <input className="honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            {inquiryStatus.message && <div className={`form-status ${inquiryStatus.type}`}>{inquiryStatus.type === 'success' && <FiCheck />} {inquiryStatus.message}</div>}
            <button className="button button-gold form-button" type="submit" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send Inquiry'} <FiArrowRight />
            </button>
          </form>
        </section>

        <section className="callback">
          <div><p className="eyebrow">QUICK CALLBACK</p><h2>Prefer us to call you?</h2></div>
          <form onSubmit={submitCallback}>
            <input name="name" required aria-label="Full name" placeholder="Full Name" />
            <input name="mobile" required inputMode="numeric" aria-label="Mobile number" placeholder="Mobile Number" />
            <input className="honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <button type="submit" disabled={callbackSubmitting}>{callbackSubmitting ? 'Requesting...' : 'Request Callback'} <FiArrowRight /></button>
          </form>
          {callbackStatus.message && <p className={`callback-status ${callbackStatus.type}`}>{callbackStatus.message}</p>}
        </section>

        <section className="store section light">
          <div className="store-copy">
            <p className="eyebrow dark">VISIT OR CONNECT</p>
            <h2>Find us in <em>Serampore</em></h2>
            <div className="store-details">
              <div><FiMapPin /><p><strong>Address</strong><span>Serampore, Hooghly, West Bengal, India</span><a href={STORE_URL} target="_blank" rel="noreferrer">Open store location <FiArrowRight /></a><a href={WHATSAPP_SHARE_URL} target="_blank" rel="noreferrer">Share location on WhatsApp <FaWhatsapp /></a></p></div>
              <div><FiClock /><p><strong>Business Hours</strong><span>Mon–Sat: 10:00 AM–8:00 PM</span></p></div>
              <div><FiPhone /><p><strong>Phone</strong><span>{PHONE}</span></p></div>
            </div>
          </div>
          <iframe title="Reckkless Clothing location map" loading="lazy" src="https://www.google.com/maps?q=Reckkless%20Clothing%2C%20Serampore%2C%20Hooghly%2C%20West%20Bengal&output=embed" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div>
            <a className="brand" href="#top"><span className="brand-mark">R</span><span>RECKKLESS<small>CLOTHING</small></span></a>
            <p>Premium streetwear made with attitude, rooted in Serampore.</p>
          </div>
          <div><h3>Explore</h3><a href="#collections">Collections</a><a href="#products">New Arrivals</a><a href="#about">Our Story</a></div>
          <div><h3>Contact</h3><a href={`tel:${PHONE}`}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a></div>
          <div><h3>Follow</h3><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><FiInstagram /> Instagram</a><a href="https://facebook.com" target="_blank" rel="noreferrer"><FiFacebook /> Facebook</a><a href={whatsappUrl()} target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a></div>
        </div>
        <div className="footer-bottom"><span>© Reckkless Clothing. All Rights Reserved.</span><span>Serampore · West Bengal</span></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl('Hello Reckkless Clothing, I would like to place an inquiry.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp /></a>
    </>
  )
}

export default App
