import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'
import { FAQ, formatPrice, Icon, ProductArt, ProductCard, ProductGallery, Testimonials } from './components'
import { faqs, product } from './data'

export function HomePage({ onAdd }: { onAdd: () => void }) {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A MORE MINDFUL EVERYDAY</span>
          <h1>Rooted in wisdom.<br /><em>Made for now.</em></h1>
          <p>Small, thoughtful rituals. A little more room to feel like yourself.</p>
          <div className="hero-actions">
            <Link className="button button-cream" to="/product">Meet your ritual <Icon name="arrow" /></Link>
            <span>One product. Made with intention.</span>
          </div>
          <div className="hero-footnote"><span>01</span> AN EVERYDAY MOMENT, REIMAGINED</div>
        </div>
        <div className="hero-visual">
          <ProductArt />
          <span className="hero-side-caption">A RITUAL TO CALL YOUR OWN · 01/01</span>
          <span className="hero-stamp"><Icon name="leaf" /> <span>ROOTED IN<br />NATURE</span></span>
        </div>
        <a className="scroll-cue" href="#the-ritual"><span /> SCROLL TO DISCOVER</a>
      </section>

      <section className="introduction section-pad">
        <span className="eyebrow">A gentler kind of everyday</span>
        <p>Not another thing to do.<br /><em>A moment to come back to.</em></p>
        <span className="intro-mark" aria-hidden="true">✳</span>
      </section>

      <section className="featured section-pad" id="the-ritual">
        <div className="section-heading">
          <div><span className="eyebrow">The one to begin with</span><h2>One ritual.<br /><em>Room to make it yours.</em></h2></div>
          <Link className="text-link" to="/product">Discover the details <Icon name="arrow" /></Link>
        </div>
        <div className="featured-grid">
          <div className="featured-note">
            <span className="feature-number">01 / 01</span>
            <p>A considered little addition to the rhythm you already have.</p>
            <div className="feature-rule" />
            <span className="feature-note-small">The details, ingredients and directions shown here are awaiting brand confirmation.</span>
            <Link className="text-link" to="/about">Get to know Vana <Icon name="arrow" /></Link>
          </div>
          <ProductCard onAdd={onAdd} />
        </div>
      </section>

      <section className="benefits section-pad">
        <div className="benefits-intro">
          <span className="eyebrow">A ritual, not a rush</span>
          <h2>Wellbeing can<br />start with <em>a pause.</em></h2>
          <p>We believe the everyday deserves care. Vana is a place for thoughtful routines, transparent details and a little more intention.</p>
        </div>
        <div className="benefit-list">
          <article className="benefit-item"><span className="benefit-icon"><Icon name="leaf" /></span><div><span className="eyebrow">01 · Rooted</span><h3>Inspired by a living tradition</h3><p>Our point of view begins with respect for Ayurveda and the knowledge carried through generations.</p></div></article>
          <article className="benefit-item"><span className="benefit-icon">✳</span><div><span className="eyebrow">02 · Considered</span><h3>Clarity before claims</h3><p>Ingredient and product information should be easy to understand—and always confirmed, never assumed.</p></div></article>
          <article className="benefit-item"><span className="benefit-icon">↗</span><div><span className="eyebrow">03 · Everyday</span><h3>Space for your own rhythm</h3><p>A simple invitation to make a moment your own, without asking your routine to be perfect.</p></div></article>
        </div>
      </section>

      <section className="ingredient-feature section-pad">
        <div className="ingredient-image">
          <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1100&q=85" alt="Close-up of a leaf in soft natural light" loading="lazy" />
          <span className="image-index">A NOTE ON INGREDIENTS · 01</span>
        </div>
        <div className="ingredient-copy">
          <span className="eyebrow">Honest by nature</span>
          <h2>Every ingredient<br />has <em>a story.</em></h2>
          <p>That story deserves to be told with care. The verified ingredient list and sourcing details will be shared here once confirmed by the brand.</p>
          <div className="pending-detail"><Icon name="leaf" /><span>Ingredient & sourcing information<br /><strong>Awaiting client confirmation</strong></span></div>
          <Link className="text-link" to="/product#ingredients">View product details <Icon name="arrow" /></Link>
        </div>
      </section>

      <section className="brand-values section-pad">
        <div className="values-heading">
          <span className="eyebrow">The Vana point of view</span>
          <h2>Care is in<br /><em>the details.</em></h2>
          <p>We want to earn trust with the things that matter: openness, thoughtfulness and the care behind every choice.</p>
          <Link className="button button-outline" to="/about">A little about us <Icon name="arrow" /></Link>
        </div>
        <div className="values-grid">
          <article><span>01</span><h3>Thoughtful sourcing</h3><p>Partner and origin details will be shared once verified by the brand.</p><span className="value-divider" /></article>
          <article><span>02</span><h3>Quality with care</h3><p>Manufacturing and quality standards are placeholders pending approved details.</p><span className="value-divider" /></article>
          <article><span>03</span><h3>Nothing to hide</h3><p>Clear product facts, transparent policies and no unverified promises.</p><span className="value-divider" /></article>
        </div>
      </section>

      <Testimonials />

      <section className="quality-strip">
        <div className="quality-mark">✳</div>
        <div><span className="eyebrow">Trust is a practice</span><p>We’ll share the details that matter—once they’re verified.</p></div>
        <span className="quality-placeholder">CERTIFICATIONS & QUALITY DETAILS PENDING</span>
      </section>

      <section className="home-faq section-pad">
        <div className="faq-intro"><span className="eyebrow">A few things to know</span><h2>Good questions<br /><em>belong here.</em></h2><Link className="text-link" to="/contact">Still curious? Talk to us <Icon name="arrow" /></Link></div>
        <FAQ items={faqs.slice(0, 3)} />
      </section>

      <section className="closing-cta">
        <span className="eyebrow eyebrow-light">One small beginning</span>
        <h2>Make room for<br /><em>your own ritual.</em></h2>
        <Link className="button button-cream" to="/product">Explore The Daily Ritual <Icon name="arrow" /></Link>
        <span className="closing-flower" aria-hidden="true">✳</span>
      </section>
    </main>
  )
}

export function ProductPage({ onAdd, onBuyNow }: { onAdd: (quantity?: number) => void; onBuyNow: (quantity?: number) => void }) {
  const [quantity, setQuantity] = useState(1)
  return (
    <main className="inner-page">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>The Daily Ritual</span></div>
      <section className="product-detail">
        <ProductGallery />
        <div className="product-detail-copy">
          <span className="eyebrow">A Vana everyday ritual</span>
          <h1>{product.name}</h1>
          <p className="product-subtitle">A considered addition to your everyday routine.</p>
          <div className="review-summary"><span className="review-stars" aria-label="Reviews coming soon">✳ ✳ ✳ ✳ ✳</span><span>Customer stories coming soon</span></div>
          <div className="detail-price"><strong>{formatPrice(product.price)}</strong><s>{formatPrice(product.compareAtPrice)}</s><span>Demo price</span></div>
          <p className="product-description">{product.description}</p>
          <div className="detail-spec"><span>Format & size</span><strong>{product.size}</strong></div>
          <div className="buy-row">
            <div className="quantity-control" aria-label="Choose quantity">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Icon name="minus" /></button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Icon name="plus" /></button>
            </div>
            <button className="button button-dark" type="button" onClick={() => onAdd(quantity)}>Add to bag <Icon name="bag" /></button>
          </div>
          <button className="button button-outline full-button buy-now" type="button" onClick={() => onBuyNow(quantity)}>Buy now <Icon name="arrow" /></button>
          <p className="demo-checkout-inline">Demo only · No payment taken</p>
          <div className="product-highlights">
            <div><Icon name="check" /><span>Product facts pending approval</span></div>
            <div><Icon name="check" /><span>Clear ingredients, once confirmed</span></div>
            <div><Icon name="check" /><span>Secure checkout integration not enabled</span></div>
          </div>
        </div>
      </section>

      <section className="product-story" id="ingredients">
        <div className="product-story-copy">
          <span className="eyebrow">The details matter</span>
          <h2>Made clear.<br /><em>Never assumed.</em></h2>
          <p>Product composition, ingredient properties and sourcing information will be added from client-approved materials. We won’t fill in the blanks with guesses.</p>
        </div>
        <div className="product-facts">
          <div><span>Ingredients & composition</span><strong>Details awaiting confirmation</strong></div>
          <div><span>Directions for use</span><strong>Please refer to approved pack directions</strong></div>
          <div><span>Net quantity / format</span><strong>Client details pending</strong></div>
          <div><span>Manufacturing & quality</span><strong>Verified details to be added</strong></div>
          <div><span>Storage & shelf life</span><strong>Refer to final product packaging</strong></div>
        </div>
      </section>

      <section className="product-note">
        <ProductArt />
        <div><span className="eyebrow">A note before you begin</span><p>This product page is a design preview. Please wait for client-approved product information before relying on any details.</p></div>
      </section>

      <section className="product-reviews section-pad">
        <div><span className="eyebrow">Customer reviews</span><h2>Real voices,<br /><em>when they’re ready.</em></h2></div>
        <div className="reviews-empty"><span className="review-stars" aria-label="Reviews coming soon">✳ ✳ ✳ ✳ ✳</span><p>Verified customer feedback will appear here once it’s available and approved for sharing.</p><span>NO REVIEWS PUBLISHED YET</span></div>
      </section>

      <section className="product-faq section-pad">
        <div><span className="eyebrow">Need a little more?</span><h2>Questions, <em>answered.</em></h2></div>
        <FAQ />
      </section>
    </main>
  )
}

export function AboutPage() {
  return (
    <main className="inner-page about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="eyebrow">A story still taking shape</span>
          <h1>Old wisdom.<br /><em>A new way to live it.</em></h1>
          <p>Vana is a concept built around a simple thought: a little more intention can make an everyday moment feel like your own.</p>
          <span className="about-hero-caption">BRAND STORY · CLIENT DETAILS TO COME</span>
        </div>
        <div className="about-hero-image">
          <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=88" alt="A botanical leaf illuminated by gentle daylight" />
          <span className="image-stamp">V<br /><small>01</small></span>
        </div>
      </section>

      <section className="about-manifesto section-pad">
        <span className="eyebrow">Our starting point</span>
        <p>Ayurveda asks us to pay attention—to nature, to balance, to the patterns of everyday life. We approach that tradition with <em>curiosity, respect and care.</em></p>
        <span className="manifesto-footnote">A philosophy statement for the demo. Final brand language to be approved.</span>
      </section>

      <section className="about-editorial">
        <div className="editorial-image">
          <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1100&q=85" alt="Green leaves growing in warm natural light" loading="lazy" />
          <span className="image-index">A PRACTICE OF PAYING ATTENTION · 01</span>
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">The Vana philosophy</span>
          <h2>Begin with<br /><em>what’s real.</em></h2>
          <p>We want every product detail to have a source, every ingredient story to be clear and every promise to be grounded in evidence the brand can stand behind.</p>
          <p className="editorial-small">The story, principles and founder perspective will be expanded with approved client materials.</p>
        </div>
      </section>

      <section className="about-principles section-pad">
        <div className="section-heading"><div><span className="eyebrow">What we stand for</span><h2>Care, in practice.</h2></div><span className="principle-caption">OUR VALUES · 01—03</span></div>
        <div className="principle-grid">
          <article><span>01 / HONESTY</span><Icon name="leaf" /><h3>Details before decoration</h3><p>We’ll make the facts easy to find and say when an answer is still being confirmed.</p></article>
          <article><span>02 / RESPECT</span><span className="principle-star">✳</span><h3>Tradition, treated thoughtfully</h3><p>Ayurveda is a living body of knowledge. We’ll approach its context with care.</p></article>
          <article><span>03 / INTENTION</span><span className="principle-star">↗</span><h3>Small moments, made meaningful</h3><p>Our aim is to make room for a considered routine—without promising a perfect life.</p></article>
        </div>
      </section>

      <section className="about-sourcing">
        <div className="sourcing-image"><img src="https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=1100&q=85" alt="Sunlit greenery" loading="lazy" /></div>
        <div className="sourcing-copy">
          <span className="eyebrow">A promise of transparency</span>
          <h2>Know where it<br /><em>comes from.</em></h2>
          <p>Ingredient origins, sourcing partners, manufacturing practices and quality standards are important details. They’ll be shared here when the brand has confirmed them.</p>
          <div className="sourcing-status"><span className="status-dot" /> SOURCING & QUALITY DETAILS PENDING</div>
        </div>
      </section>

      <section className="mission-vision section-pad">
        <article><span className="eyebrow">Our mission</span><p>To make space for a more thoughtful relationship with everyday wellness—grounded in clarity, respect and client-approved product information.</p><span className="mission-placeholder">DEMO COPY · FINAL MISSION TO BE APPROVED</span></article>
        <article><span className="eyebrow">Our vision</span><p>A world where ancient knowledge is approached with care, and every person can make informed choices for their own routine.</p><span className="mission-placeholder">DEMO COPY · FINAL VISION TO BE APPROVED</span></article>
      </section>

      <section className="closing-cta"><span className="eyebrow eyebrow-light">One small beginning</span><h2>Meet the ritual<br /><em>we’re starting with.</em></h2><Link className="button button-cream" to="/product">Discover The Daily Ritual <Icon name="arrow" /></Link><span className="closing-flower" aria-hidden="true">✳</span></section>
    </main>
  )
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setSubmitted(true)
    form.reset()
  }

  return (
    <main className="inner-page contact-page">
      <section className="contact-intro">
        <span className="eyebrow">We’re here to listen</span>
        <h1>A good conversation<br /><em>starts simply.</em></h1>
        <p>Questions about the product, your order, or anything else? Send us a note. This demo form validates locally and does not transmit data.</p>
      </section>
      <section className="contact-content">
        <div className="contact-form-wrap">
          <div className="form-heading"><span className="eyebrow">Write to us</span><h2>What’s on your mind?</h2></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" autoComplete="name" placeholder="How should we address you?" required minLength={2} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>What can we help with?
              <select name="topic" defaultValue="" required>
                <option value="" disabled>Choose a topic</option>
                <option>Product question</option>
                <option>Order or delivery</option>
                <option>Returns and refunds</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Your message<textarea name="message" rows={5} placeholder="Tell us a little more..." required minLength={10} /></label>
            <button className="button button-dark" type="submit">Send your note <Icon name="arrow" /></button>
            <p className="form-disclaimer">Demo only. Your message stays in this browser and is not sent to a support team.</p>
            <p className="form-success" role="status" aria-live="polite">{submitted ? 'Thank you. Your message passed local validation; no data was sent.' : ''}</p>
          </form>
        </div>
        <aside className="contact-aside">
          <div className="contact-detail"><span className="eyebrow">Customer care</span><a href="mailto:hello@example.com">hello@example.com <span>↗</span></a><p>Demo placeholder email · replace before launch</p></div>
          <div className="contact-detail"><span className="eyebrow">Hours</span><p>Support hours to be confirmed by the brand.</p></div>
          <div className="contact-detail" id="shipping"><span className="eyebrow">Shipping & returns</span><p>Delivery, returns and refund terms are pending client confirmation. Final policies will be linked here before launch.</p><Link className="text-link" to="/product">Browse the product <Icon name="arrow" /></Link></div>
          <div className="contact-detail"><span className="eyebrow">Find us elsewhere</span><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest ↗</a></div><p>Brand social handles to be confirmed.</p></div>
        </aside>
      </section>
      <section className="contact-faq section-pad"><div className="faq-intro"><span className="eyebrow">Before you write</span><h2>A few helpful<br /><em>answers.</em></h2></div><FAQ /></section>
    </main>
  )
}

export function CheckoutPage() {
  const { quantity, subtotal, remove } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  function placeDemoOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    remove()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <section className="checkout-confirmation">
          <span className="confirmation-mark" aria-hidden="true">✓</span>
          <span className="eyebrow">Demo order complete</span>
          <h1>Thank you for<br /><em>trying the ritual.</em></h1>
          <p>Your demo checkout is complete. No order was submitted and no payment or personal information was sent.</p>
          <span className="demo-order-reference">DEMO REFERENCE · VANA-DEMO</span>
          <Link className="button button-dark" to="/">Return to the homepage <Icon name="arrow" /></Link>
        </section>
      </main>
    )
  }

  if (quantity === 0) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <span className="eyebrow">Your bag is empty</span>
          <h1>Nothing to check<br /><em>out just yet.</em></h1>
          <p>Choose The Daily Ritual to preview the demo checkout.</p>
          <Link className="button button-dark" to="/product">Explore the product <Icon name="arrow" /></Link>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      <div className="checkout-top">
        <Link className="checkout-brand" to="/" aria-label="Vana home">VANA</Link>
        <span className="eyebrow">A secure-looking demo · no payment collected</span>
      </div>
      <div className="checkout-progress" aria-label="Checkout progress">
        <span className="active"><b>01</b> Delivery</span><i /><span><b>02</b> Review</span><i /><span><b>03</b> Complete</span>
      </div>
      <div className="checkout-layout">
        <section className="checkout-form-column">
          <Link className="checkout-back" to="/product">← Continue shopping</Link>
          <div className="checkout-heading"><span className="eyebrow">Delivery information</span><h1>Where should we<br /><em>send your ritual?</em></h1></div>
          <form className="checkout-form" onSubmit={placeDemoOrder}>
            <div className="checkout-form-section">
              <h2>Contact</h2>
              <div className="form-row">
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" minLength={8} required /></label>
              </div>
            </div>
            <div className="checkout-form-section">
              <h2>Delivery address</h2>
              <label>Full name<input name="name" autoComplete="name" placeholder="Name on the delivery" required minLength={2} /></label>
              <label>Address<input name="address" autoComplete="street-address" placeholder="House number and street" required /></label>
              <div className="form-row">
                <label>City<input name="city" autoComplete="address-level2" placeholder="City" required /></label>
                <label>State<input name="state" autoComplete="address-level1" placeholder="State" required /></label>
              </div>
              <div className="form-row">
                <label>PIN code<input name="postalCode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" placeholder="6-digit PIN code" title="Enter a 6-digit PIN code" required /></label>
                <label>Country<select name="country" autoComplete="country-name" defaultValue="India"><option>India</option></select></label>
              </div>
            </div>
            <div className="checkout-payment">
              <div><span className="eyebrow">Payment</span><h2>Demo checkout only</h2></div>
              <p>No card details or payment information are requested. This page only previews the checkout experience.</p>
              <label><input type="radio" name="payment" checked readOnly /> No payment · demo mode</label>
            </div>
            <button className="button button-dark place-order-button" type="submit">Place demo order <Icon name="arrow" /></button>
            <p className="checkout-privacy">Your details stay in this browser and are discarded when you leave this demo.</p>
          </form>
        </section>
        <aside className="checkout-summary">
          <div className="checkout-summary-title"><span className="eyebrow">Your selection</span><span>{quantity} item{quantity === 1 ? '' : 's'}</span></div>
          <div className="checkout-product">
            <div className="checkout-product-image"><ProductArt variant="small" /><span>{quantity}</span></div>
            <div><h2>{product.name}</h2><span className="eyebrow">{product.label}</span></div>
            <strong>{formatPrice(product.price * quantity)}</strong>
          </div>
          <div className="checkout-totals">
            <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div><span>Delivery</span><strong>Demo estimate · ₹0</strong></div>
            <div className="checkout-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
          </div>
          <p className="checkout-demo-note">Demo prices, delivery estimates and product details are placeholders. No purchase will be made.</p>
          <div className="checkout-support"><Icon name="leaf" /><span>Questions? <Link to="/contact">Talk to our team</Link></span></div>
        </aside>
      </div>
    </main>
  )
}
