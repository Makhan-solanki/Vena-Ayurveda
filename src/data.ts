export const product = {
  name: 'Rasnadi Modak Leha',
  label: 'Ayurvedic Medicine',
  badge: 'Special New Pack',
  // TODO: client se price confirm karna hai
  price: null as number | null,
  description: 'A traditional Ayurvedic leha for joint pain and back pain.',
  format: 'Leha (herbal paste)',
  // TODO: client se pack size confirm karna hai
  packSize: 'To be confirmed',
  size: 'Pack size: to be confirmed',
  usageNote: 'Ingredients and dosage as printed on the pack.',
  caution: 'Use as directed by an Ayurvedic physician. Read the label before use.',
  image: '/vana/product-flatlay.jpg',
  imageAlt: 'Rasnadi Modak Leha pack by Vana, seen from above on a jute mat with bowls of herbs and purple flowers',
  botanicalImage: '/vana/herbs.jpg',
  botanicalImageAlt: 'Herbal powder in a wooden bowl with dried roots, purple flowers and a brass mortar and pestle',
}

export const images = {
  hero: { src: '/vana/product-hero.jpg', alt: 'Rasnadi Modak Leha pack by Vana on a stone, with herbs, dried roots, flowers and green leaves' },
  flatlay: { src: product.image, alt: product.imageAlt },
  herbs: { src: product.botanicalImage, alt: product.botanicalImageAlt },
  knee: { src: '/vana/knee.jpg', alt: 'A person in beige clothes seated and holding their knee in soft light' },
  closing: { src: '/vana/product-closing.jpg', alt: 'Rasnadi Modak Leha pack by Vana resting on a stone beside fresh flowers' },
}

export const content = {
  announcement: 'Ancient wisdom. Modern wellness.',
  announcementSide: 'Delivery details coming soon',
  headerNote: 'Rooted in Ayurveda, made for you',
  nav: { home: 'Home', product: 'The product', story: 'Our story', contact: 'Contact' },
  hero: {
    eyebrow: 'ANCIENT WISDOM. MODERN WELLNESS.',
    titleLine1: 'Rooted in Ayurveda.',
    titleLine2: 'Made for you.',
    text: 'Traditional Ayurvedic formulation for joint pain and better mobility.',
    cta: 'Explore Now',
    ctaNote: 'One formulation. Made with care.',
    sideCaption: 'RASNADI MODAK LEHA · 01/01',
    footnote: 'TRADITIONAL AYURVEDIC CARE',
    stamp: ['ROOTED IN', 'AYURVEDA'],
  },
  herbs: {
    title: 'The goodness of trusted Ayurvedic herbs',
    items: [
      { icon: 'leaf', label: 'Natural Ingredients' },
      { icon: 'flower', label: 'Traditional Formulation' },
      { icon: 'sprout', label: 'Backed by Ayurveda' },
    ] as const,
  },
  benefits: {
    title: 'For better joint comfort and mobility.',
    items: [
      { icon: 'ease', label: 'Helps reduce joint pain' },
      { icon: 'flex', label: 'Supports flexibility' },
      { icon: 'walk', label: 'Improves daily movement' },
    ] as const,
  },
  productSection: {
    addToBag: 'Add to bag',
  },
  closing: 'Back to balance. Naturally.',
  story: {
    eyebrow: 'Our story',
    title: 'Rooted in Ayurveda.',
    titleEm: 'Made for you.',
    lines:
      'Vana is inspired by the time-honoured wisdom of Ayurveda. We bring traditional formulations to everyday life with care and respect for the knowledge behind them. Our aim is simple: thoughtful Ayurvedic care, presented clearly.',
  },
  footerTagline: 'Ancient wisdom. Modern wellness.',
  footerDisclaimer:
    'This is an Ayurvedic proprietary medicine. Results may vary from person to person. Consult a qualified practitioner before use.',
}

export const faqs = [
  {
    question: 'What is Rasnadi Modak Leha?',
    answer:
      'A traditional Ayurvedic leha (herbal paste) for joint pain and back pain. Ingredients and dosage are as printed on the pack.',
  },
  {
    question: 'How should I use the product?',
    answer:
      'Use as directed by an Ayurvedic physician and read the label before use.',
  },
  {
    question: 'When will my order arrive?',
    answer:
      'Delivery regions, dispatch times and shipping fees depend on the final fulfilment policy. Those details will be confirmed before launch.',
  },
  {
    question: 'Can I return an order?',
    answer:
      'The final returns and refund policy will be published here once confirmed by the brand.',
  },
]

export const demoNote =
  'Demo preview: price, pack size and policy details are placeholders pending client approval.'
