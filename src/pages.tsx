import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'
import { FAQ, formatPrice, Icon, ProductArt, ProductGallery } from './components'
import { content, faqs, images, product } from './data'

export function HomePage({ onAdd }: { onAdd: () => void }) {
  const { hero, herbs, benefits } = content
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> {hero.eyebrow}</span>
          <h1>{hero.titleLine1}<br /><em>{hero.titleLine2}</em></h1>
          <p>{hero.text}</p>
          <div className="hero-actions">
            <a className="button button-cream" href="#the-product">{hero.cta} <Icon name="arrow" /></a>
            <span>{hero.ctaNote}</span>
          </div>
          <div className="hero-footnote"><span>01</span> {hero.footnote}</div>
        </div>
        <div className="hero-visual">
          <img className="hero-product" src={images.hero.src} alt={images.hero.alt} width={1404} height={964} fetchPriority="high" decoding="async" />
          <span className="hero-side-caption">{hero.sideCaption}</span>
          <span className="hero-stamp"><Icon name="leaf" /> <span>{hero.stamp[0]}<br />{hero.stamp[1]}</span></span>
        </div>
        <a className="scroll-cue" href="#herbs"><span /> SCROLL TO DISCOVER</a>
      </section>

      <section className="herbs-section section-pad" id="herbs">
        <div className="herbs-copy">
          <h2>{herbs.title}</h2>
          <ul className="line-icon-list herbs-list">
            {herbs.items.map((item) => (
              <li key={item.label}><span className="line-icon"><Icon name={item.icon} /></span><span>{item.label}</span></li>
            ))}
          </ul>
        </div>
        <div className="herbs-image">
          <img src={images.herbs.src} alt={images.herbs.alt} width={560} height={788} loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="joint-benefits section-pad" id="benefits">
        <div className="joint-benefits-copy">
          <h2>{benefits.title}</h2>
          <ul className="line-icon-list joint-benefit-list">
            {benefits.items.map((item) => (
              <li key={item.label}><span className="line-icon"><Icon name={item.icon} /></span><span>{item.label}</span></li>
            ))}
          </ul>
        </div>
        <div className="joint-benefits-image">
          <img src={images.knee.src} alt={images.knee.alt} width={654} height={788} loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="product-feature section-pad" id="the-product">
        <div className="product-feature-image">
          <img src={images.flatlay.src} alt={images.flatlay.alt} width={1320} height={964} loading="lazy" decoding="async" />
        </div>
        <div className="product-feature-info">
          <span className="eyebrow">{product.label}</span>
          <h2>{product.name}</h2>
          <span className="product-badge">{product.badge}</span>
          <p className="product-feature-line">{product.description}</p>
          {/* TODO: client se price confirm karna hai */}
          <div className="detail-price"><strong>{formatPrice(product.price)}</strong><span>Price to be confirmed</span></div>
          <div className="product-feature-specs">
            <p>{product.size}</p>
            <p>{product.usageNote}</p>
          </div>
          <button className="button button-dark" type="button" onClick={onAdd}>{content.productSection.addToBag} <Icon name="bag" /></button>
          <p className="product-feature-caution">{product.caution}</p>
          <Link className="text-link" to="/product">View product details <Icon name="arrow" /></Link>
        </div>
      </section>

      <section className="home-faq section-pad">
        <div className="faq-intro"><span className="eyebrow">A few things to know</span><h2>Good questions<br /><em>belong here.</em></h2><Link className="text-link" to="/contact">Still curious? Talk to us <Icon name="arrow" /></Link></div>
        <FAQ items={faqs.slice(0, 3)} />
      </section>

      <section className="closing-balance">
        <div className="closing-balance-image">
          <img src={images.closing.src} alt={images.closing.alt} width={830} height={788} loading="lazy" decoding="async" />
        </div>
        <div className="closing-balance-copy">
          <h2>{content.closing}</h2>
          <span className="ornament-divider" aria-hidden="true"><span /></span>
        </div>
      </section>
    </main>
  )
}

export function ProductPage({ onAdd, onBuyNow }: { onAdd: (quantity?: number) => void; onBuyNow: (quantity?: number) => void }) {
  const [quantity, setQuantity] = useState(1)
  return (
    <main className="inner-page">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{product.name}</span></div>
      <section className="product-detail">
        <ProductGallery />
        <div className="product-detail-copy">
          <span className="eyebrow">{product.label}</span>
          <h1>{product.name}</h1>
          <span className="product-badge">{product.badge}</span>
          <p className="product-subtitle">{product.description}</p>
          {/* TODO: client se price confirm karna hai */}
          <div className="detail-price"><strong>{formatPrice(product.price)}</strong><span>Price to be confirmed</span></div>
          <p className="product-description">{product.usageNote}</p>
          <div className="detail-spec"><span>Format</span><strong>{product.format}</strong></div>
          <div className="detail-spec detail-spec-next"><span>Pack size</span><strong>{product.packSize}</strong></div>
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
          <p className="product-feature-caution">{product.caution}</p>
          <div className="product-highlights">
            <div><Icon name="check" /><span>Traditional Ayurvedic formulation</span></div>
            <div><Icon name="check" /><span>{product.usageNote}</span></div>
            <div><Icon name="check" /><span>Demo checkout · no payment taken</span></div>
          </div>
        </div>
      </section>

      <section className="product-story" id="ingredients">
        <div className="product-story-copy">
          <span className="eyebrow">The details matter</span>
          <h2>Made clear.<br /><em>Never assumed.</em></h2>
          <p>{product.usageNote} {product.caution}</p>
        </div>
        <div className="product-facts">
          <div><span>Ingredients & composition</span><strong>As printed on the pack</strong></div>
          <div><span>Directions for use</span><strong>As directed by an Ayurvedic physician</strong></div>
          <div><span>Format</span><strong>{product.format}</strong></div>
          <div><span>Pack size</span><strong>{product.packSize}</strong></div>
          <div><span>Storage & shelf life</span><strong>Refer to the pack</strong></div>
        </div>
      </section>

      <section className="product-note">
        <ProductArt />
        <div><span className="eyebrow">A note before you begin</span><p>{content.footerDisclaimer}</p></div>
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
          <span className="eyebrow">{content.story.eyebrow}</span>
          <h1>{content.story.title}<br /><em>{content.story.titleEm}</em></h1>
          <p>{content.story.lines}</p>
          <span className="about-hero-caption">BRAND STORY · CLIENT DETAILS TO COME</span>
        </div>
        <div className="about-hero-image">
          <img src={images.herbs.src} alt={images.herbs.alt} />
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
          <img src={images.flatlay.src} alt={images.flatlay.alt} loading="lazy" />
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
        <div className="sourcing-image"><img src={images.hero.src} alt={images.hero.alt} loading="lazy" /></div>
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

      <section className="closing-cta"><span className="eyebrow eyebrow-light">One small beginning</span><h2>Meet the formulation<br /><em>we’re starting with.</em></h2><Link className="button button-cream" to="/product">Discover {product.name} <Icon name="arrow" /></Link><span className="closing-flower" aria-hidden="true">✳</span></section>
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
          <div className="contact-detail"><span className="eyebrow">Find us elsewhere</span><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer">Pinterest ↗</a></div><p>Brand social handles to be confirmed.</p></div>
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
          <h1>Thank you for<br /><em>trying the demo.</em></h1>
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
          <p>Choose {product.name} to preview the demo checkout.</p>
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
          <div className="checkout-heading"><span className="eyebrow">Delivery information</span><h1>Where should we<br /><em>send your order?</em></h1></div>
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
            <strong>{formatPrice(product.price === null ? null : product.price * quantity)}</strong>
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
