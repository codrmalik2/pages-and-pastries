export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '923001234567'
export const MODEL_URL = import.meta.env.VITE_MODEL_URL || ''

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

// Verified Unsplash photo IDs -> responsive, warm-toned food & book photography.
export const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

// Shared imagery used by the hero collage.
export const HERO_IMAGES = {
  cupcake: img('photo-1599785209707-a456fc1337bb', 600),
  books: img('photo-1512820790803-83ca734da794', 600),
  matcha: img('photo-1515823662972-da6a2e4d3002', 600),
}

export const FILTERS = ['All', 'Cakes & Cupcakes', 'Brownies & Cookies', 'Cold Drinks & Matcha']

export const PRODUCTS = [
  { id: 1, name: 'Belgian Fudge Brownies', baker: 'Ayesha’s Home Kitchen', price: 650, category: 'Brownies & Cookies', emoji: '🍫', tint: 'from-amber-100 to-orange-200', blurb: 'Gooey, deep-chocolate squares with flaky sea salt.', img: img('photo-1606313564200-e75d5e30476c') },
  { id: 2, name: 'Strawberry Cloud Cupcakes (Box of 4)', baker: 'Zunaira Bakes', price: 800, category: 'Cakes & Cupcakes', emoji: '🧁', tint: 'from-pink-100 to-pink-300', blurb: 'Fluffy sponge crowned with whipped strawberry buttercream & fresh berries.', img: img('photo-1599785209707-a456fc1337bb') },
  { id: 3, name: 'Lotus Biscoff Mini Cheesecake', baker: 'Mahnoor’s Oven', price: 750, category: 'Cakes & Cupcakes', emoji: '🍰', tint: 'from-orange-100 to-amber-300', blurb: 'Creamy cheesecake topped with glossy Biscoff spread & a Lotus biscuit.', img: img('photo-1565958011703-44f9829ba187') },
  { id: 4, name: 'Cinnamon Cream Rolls', baker: 'Hira’s Pastry Nook', price: 600, category: 'Brownies & Cookies', emoji: '🥐', tint: 'from-yellow-100 to-orange-200', blurb: 'Warm, pillowy rolls with lashings of cream cheese frosting.', img: img('photo-1509365465985-25d11c17e812') },
  { id: 5, name: 'Iced Strawberry Matcha Latte', baker: 'Pages & Pastries Signature', price: 450, category: 'Cold Drinks & Matcha', emoji: '🍵', tint: 'from-emerald-100 to-pink-200', blurb: 'Layered iced ceremonial matcha over strawberry milk in a clear glass.', img: img('photo-1515823662972-da6a2e4d3002') },
]

export const BOXES = [
  {
    id: 'manga', title: 'Manga & Matcha Box', emoji: '📚', tint: 'from-emerald-100 to-emerald-200',
    items: ['Any 1 Manga Volume', 'Iced Matcha', '2 Cookies'],
    options: { label: 'Manga volume', choices: ['Naruto', 'Death Note', 'Spy x Family'] },
    rent: 900, buy: 1800, img: img('photo-1524578271613-d550eacf6090'),
  },
  {
    id: 'novel', title: 'Cozy Novel & Brownie Box', emoji: '💌', tint: 'from-pink-100 to-pink-200',
    items: ['Popular Fiction / Rom-Com Novel', '2 Fudge Brownies', 'Cute Bookmark'],
    options: null,
    rent: 850, buy: 1950, img: img('photo-1512820790803-83ca734da794'),
  },
  {
    id: 'study', title: 'Exam Stress Study Kit', emoji: '✏️', tint: 'from-amber-100 to-yellow-200',
    items: ['Chai Premix', 'Cinnamon Roll', 'Aesthetic Sticky Notes'],
    options: null,
    rent: null, buy: 1100, img: img('photo-1481627834876-b7833e8f5570'),
  },
]

export const AREAS = ['Haripur City', 'Sarai Saleh', 'Khalabat Township', 'Ghazi', 'Hattar', 'Other']
export const SPECIALTIES = ['Cakes', 'Savories', 'Drinks']
export const ZONES = ['Haripur City', 'Khalabat Township', 'Sarai Saleh', 'Mohallah Shaheedan', 'Pandak', 'Dingi']
