import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from './CartContext'
import { demoNote, faqs, product } from './data'

export function BrandMark() {
  return (
    <Link className="brand-mark" to="/" aria-label="Vana home">
      <span className="brand-symbol" aria-hidden="true">v</span>
      <span className="brand-word">VANA</span>
    </Link>
  )
}

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { quantity } = useCart()

  return (
    <>
      <div className="announcement">
        <span>A slower, more intentional ritual starts here</span>
        <span className="announcement-side">Delivery details coming soon <span aria-hidden="true">↗</span></span>
      </div>
      <header className="site-header">
        <button
          className="icon-button mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <BrandMark />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/product" onClick={() => setMenuOpen(false)}>The ritual</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>Our story</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="header-actions">
          <span className="header-note">Rooted in nature, made for now</span>
          <button className="cart-button" type="button" onClick={onOpenCart} aria-label={`Open bag, ${quantity} items`}>
            <Icon name="bag" />
            <span>Bag</span>
            <span className="cart-count" aria-live="polite">{quantity}</span>
          </button>
        </div>
      </header>
    </>
  )
}

export function Icon({ name }: { name: 'bag' | 'menu' | 'close' | 'arrow' | 'leaf' | 'plus' | 'minus' | 'check' }) {
  const paths: Record<typeof name, ReactNode> = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <BrandMark />
          <p>Ancient wisdom, thoughtfully<br />reimagined for everyday living.</p>
          <span className="footer-note">An original demo brand identity. Final brand details to be confirmed.</span>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/product">The Daily Ritual</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div className="footer-column">
          <h3>Need a hand?</h3>
          <Link to="/contact">Customer care</Link>
          <Link to="/contact#shipping">Shipping & returns</Link>
          <a href="mailto:hello@example.com">hello@example.com</a>
        </div>
        <div className="footer-column">
          <h3>Stay in the know</h3>
          <p>Notes on rituals, ingredients and living well.</p>
          <a className="footer-social" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
          <a className="footer-social" href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest <span>↗</span></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Vana. A client-demo concept.</span>
        <span>Privacy · Terms <span className="footer-placeholder">(policies pending)</span></span>
        <span>Made with intention <span aria-hidden="true">✳</span></span>
      </div>
    </footer>
  )
}

export function ProductArt({ variant = 'large' }: { variant?: 'large' | 'small' }) {
  return (
    <div className={`product-art product-art-${variant}`} role="img" aria-label="Unbranded amber bottle shown as placeholder product photography">
      <img className="product-photo" src={product.image} alt="" />
      <span className="art-caption">UNBRANDED STOCK IMAGE · DEMO</span>
    </div>
  )
}

export function ProductCard({ onAdd }: { onAdd: () => void }) {
  return (
    <article className="product-card">
      <Link to="/product" className="product-card-image" aria-label={`View ${product.name}`}>
        <ProductArt />
        <span className="product-tag">ONE DAILY RITUAL</span>
      </Link>
      <div className="product-card-info">
        <div>
          <span className="eyebrow">{product.label}</span>
          <h3><Link to="/product">{product.name}</Link></h3>
          <p className="product-card-copy">A placeholder product concept, ready for your story.</p>
        </div>
        <div className="product-card-bottom">
          <span className="price">{formatPrice(product.price)} <s>{formatPrice(product.compareAtPrice)}</s></span>
          <button className="round-add" type="button" onClick={onAdd} aria-label="Add The Daily Ritual to bag"><Icon name="plus" /></button>
        </div>
      </div>
    </article>
  )
}

export function ProductGallery() {
  const [active, setActive] = useState(0)
  const views = [
    { label: 'Product image', kind: 'art' },
    { label: 'Product detail', kind: 'detail' },
    { label: 'Botanical detail', kind: 'botanical' },
  ]
  return (
    <div className="gallery">
      <div className={`gallery-main gallery-${views[active].kind}`}>
        {views[active].kind === 'art'
          ? <ProductArt />
          : <img src={views[active].kind === 'detail' ? product.image : product.botanicalImage} alt={views[active].label} />}
        <span className="gallery-index">0{active + 1} / 03</span>
      </div>
      <div className="gallery-thumbs" aria-label="Product gallery">
        {views.map((view, index) => (
          <button key={view.kind} className={`gallery-thumb${active === index ? ' active' : ''}`} type="button" aria-label={`Show ${view.label}`} aria-pressed={active === index} onClick={() => setActive(index)}>
            {index === 0 ? <ProductArt variant="small" /> : <img src={index === 1 ? product.image : product.botanicalImage} alt="" />}
          </button>
        ))}
        <span className="gallery-note">Imagery shown for design preview</span>
      </div>
    </div>
  )
}

export function FAQ({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary><span>{item.question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="testimonials section-pad">
      <div className="testimonial-heading">
        <span className="eyebrow">A note for what’s next</span>
        <h2>Every good ritual<br />has a story.</h2>
      </div>
      <div className="testimonial-card">
        <span className="quote-mark" aria-hidden="true">“</span>
        <p>Customer stories will live here—shared in their own words, once approved by the brand.</p>
        <span className="testimonial-credit">A space for verified voices</span>
        <span className="testimonial-stars" aria-label="Reviews coming soon">✳ &nbsp; STORIES COMING SOON</span>
      </div>
    </section>
  )
}

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { quantity, setQuantity, remove, subtotal } = useCart()

  useEffect(() => {
    if (!open) return
    const drawer = document.querySelector<HTMLElement>('.cart-drawer')
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    drawer?.querySelector<HTMLElement>('.drawer-header button')?.focus()

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !drawer) return

      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.getClientRects().length > 0)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    window.addEventListener('keydown', handleKeydown)
    document.body.classList.add('drawer-open')
    return () => {
      window.removeEventListener('keydown', handleKeydown)
      document.body.classList.remove('drawer-open')
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div><span className="eyebrow">Your selection</span><h2 id="cart-title">Your bag <span>({quantity})</span></h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close bag"><Icon name="close" /></button>
        </div>
        {quantity === 0 ? (
          <div className="cart-empty">
            <span className="empty-flower" aria-hidden="true">✳</span>
            <h3>Your bag is taking a breath.</h3>
            <p>Your daily ritual is just around the corner.</p>
            <Link className="button button-dark" to="/product" onClick={onClose}>Discover the ritual <Icon name="arrow" /></Link>
          </div>
        ) : (
          <>
            <div className="cart-item">
              <div className="cart-item-art"><ProductArt variant="small" /></div>
              <div className="cart-item-details">
                <span className="eyebrow">{product.label}</span>
                <h3>{product.name}</h3>
                <span className="price">{formatPrice(product.price)}</span>
                <div className="quantity-control" aria-label="Quantity">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(quantity - 1)}><Icon name="minus" /></button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Icon name="plus" /></button>
                </div>
                <button className="text-button remove-button" type="button" onClick={remove}>Remove</button>
              </div>
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <p>Shipping and any applicable taxes are calculated as per the final policy.</p>
              <Link className="button button-dark full-button" to="/checkout" onClick={onClose}>Continue to checkout <Icon name="arrow" /></Link>
              <span className="demo-checkout">DEMO CHECKOUT · NO PAYMENT TAKEN</span>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
}

export function DemoNote() {
  return <p className="demo-note"><span aria-hidden="true">✳</span> {demoNote}</p>
}
