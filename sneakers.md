# Nike Sneakers Landing Page — React + Tailwind

## Reference
Dribbble: [Nike Shoes Landing Page](https://dribbble.com/shots/5020527--Nike-Shoes-Landing-page)

---

## Stack
- React 18 + Vite
- Tailwind CSS v3
- Framer Motion (animations)
- Google Fonts: `Barlow Condensed` (display) + `DM Sans` (body)

---

## Color Palette

```css
:root {
  --bg: #0a0a0a;
  --surface: #111111;
  --accent: #e8ff00;       /* electric yellow-green */
  --accent-red: #ff2d20;   /* Nike red */
  --text: #f5f5f5;
  --muted: #888888;
}
```

---

## File Structure

```
src/
├── App.jsx
├── index.css
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── ShoeCard.jsx
│   ├── ColorPicker.jsx
│   ├── FeaturedGrid.jsx
│   └── Footer.jsx
└── assets/
    └── (shoe PNGs with transparent bg)
```

---

## Layout Sections

### 1. Navbar
```jsx
// Full-width, dark bg, logo left, nav links center, cart icon right
// Active link underlined with --accent color
// Sticky, backdrop-blur on scroll

<nav className="fixed w-full z-50 flex items-center justify-between px-12 py-6 bg-black/80 backdrop-blur-md">
  <Logo />
  <NavLinks />   {/* Home | Collection | About | Contact */}
  <CartIcon />
</nav>
```

### 2. Hero Section
```jsx
// Asymmetric split layout: text left (40%), shoe center (60% oversized)
// Shoe image rotated ~-15deg, drop-shadow, floats on entry (framer-motion)
// BIG condensed type, all-caps headline

<section className="min-h-screen bg-[#0a0a0a] flex items-center relative overflow-hidden">
  <div className="w-2/5 z-10">
    <span className="text-[--accent] text-xs tracking-[0.4em] uppercase">New Drop 2024</span>
    <h1 className="text-[120px] font-black leading-none uppercase text-white font-['Barlow_Condensed']">
      AIR<br/>MAX<br/><span className="text-[--accent]">720</span>
    </h1>
    <p className="text-[--muted] mt-4 max-w-xs">Engineered for the street. Built to outlast.</p>
    <div className="flex gap-4 mt-8">
      <button className="bg-[--accent] text-black font-bold px-8 py-4 uppercase tracking-widest hover:scale-105 transition">
        Shop Now
      </button>
      <button className="border border-white/20 text-white px-8 py-4 uppercase tracking-widest hover:border-[--accent] transition">
        Explore
      </button>
    </div>
    <ColorPicker /> {/* below buttons */}
  </div>

  {/* Shoe — center-right, oversized, rotated */}
  <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[65%]">
    <motion.img
      src="/shoe-hero.png"
      className="w-full drop-shadow-[0_60px_80px_rgba(232,255,0,0.25)] rotate-[-15deg]"
      initial={{ opacity: 0, x: 100, rotate: -30 }}
      animate={{ opacity: 1, x: 0, rotate: -15 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    />
  </div>

  {/* Background decoration: large faded Nike swoosh */}
  <div className="absolute inset-0 opacity-5 flex items-center justify-end pr-16 pointer-events-none">
    <NikeSwooshSVG className="w-[600px]" />
  </div>
</section>
```

### 3. Color Picker
```jsx
// Horizontal row of color swatches below CTA buttons
// Click swatch → shoe image src changes + accent glow color changes

const colors = [
  { label: "Volt",  hex: "#e8ff00", shoe: "/shoe-volt.png" },
  { label: "Bred",  hex: "#ff2d20", shoe: "/shoe-red.png"  },
  { label: "Obsidian", hex: "#1a1a2e", shoe: "/shoe-dark.png" },
  { label: "White", hex: "#f5f5f5", shoe: "/shoe-white.png"},
];

// Active swatch: ring + scale-125
<div className="flex gap-3 mt-6">
  {colors.map(c => (
    <button
      key={c.label}
      onClick={() => setActive(c)}
      style={{ background: c.hex }}
      className={`w-6 h-6 rounded-full transition-transform ${active.label === c.label ? 'ring-2 ring-white scale-125' : ''}`}
    />
  ))}
</div>
```

### 4. Stats Bar
```jsx
// Single row: 3 stats separated by vertical dividers
// bg-[#111], full-width, compact

<div className="w-full bg-[#111] border-y border-white/10 py-6 flex divide-x divide-white/10">
  {[
    { val: "360°", label: "Air Cushioning" },
    { val: "42+",  label: "Colorways" },
    { val: "4.9★", label: "Customer Rating" },
  ].map(s => (
    <div key={s.label} className="flex-1 text-center">
      <p className="text-[--accent] text-3xl font-black font-['Barlow_Condensed']">{s.val}</p>
      <p className="text-[--muted] text-xs uppercase tracking-widest mt-1">{s.label}</p>
    </div>
  ))}
</div>
```

### 5. Featured Grid (Collection)
```jsx
// 3-column asymmetric grid: 1 large card left, 2 stacked cards right
// Cards: dark bg, shoe image, name, price, hover → lift + glow

const shoes = [
  { name: "Air Max 720", price: "$180", tag: "Best Seller", img: "/shoe-1.png" },
  { name: "React Infinity", price: "$160", tag: "New",        img: "/shoe-2.png" },
  { name: "Zoom Pegasus", price: "$130", tag: "Sale",        img: "/shoe-3.png" },
];

<section className="px-12 py-24 bg-[#0a0a0a]">
  <h2 className="text-[--muted] text-xs uppercase tracking-[0.4em] mb-2">Collection</h2>
  <h3 className="text-white text-6xl font-black uppercase font-['Barlow_Condensed'] mb-12">
    Top Picks
  </h3>
  <div className="grid grid-cols-3 gap-6 grid-rows-2">
    {/* Large card spans 2 rows */}
    <ShoeCard shoe={shoes[0]} className="row-span-2" large />
    <ShoeCard shoe={shoes[1]} />
    <ShoeCard shoe={shoes[2]} />
  </div>
</section>
```

### 6. ShoeCard Component
```jsx
// bg: #111, rounded-2xl, overflow-hidden
// Shoe image centered, top half; text bottom
// Hover: translateY(-8px), box-shadow yellow glow

function ShoeCard({ shoe, large, className }) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(232,255,0,0.15)" }}
      className={`bg-[#111] rounded-2xl p-6 flex flex-col cursor-pointer ${className}`}
    >
      {shoe.tag && (
        <span className="self-start text-[10px] uppercase tracking-widest bg-[--accent] text-black px-2 py-1 rounded-full font-bold mb-4">
          {shoe.tag}
        </span>
      )}
      <img src={shoe.img} className={`mx-auto ${large ? 'w-72' : 'w-48'} drop-shadow-2xl`} />
      <div className="mt-auto pt-6 flex justify-between items-end">
        <div>
          <p className="text-[--muted] text-xs uppercase tracking-widest">Nike</p>
          <p className="text-white font-bold text-lg">{shoe.name}</p>
        </div>
        <p className="text-[--accent] font-black text-xl font-['Barlow_Condensed']">{shoe.price}</p>
      </div>
    </motion.div>
  );
}
```

### 7. Footer
```jsx
// Minimal: logo left, links center, social icons right
// Border-top white/10, dark bg, small text

<footer className="border-t border-white/10 px-12 py-8 bg-[#0a0a0a] flex items-center justify-between">
  <Logo />
  <p className="text-[--muted] text-xs">© 2024 Nike, Inc.</p>
  <div className="flex gap-4">{/* IG, TW, FB icons */}</div>
</footer>
```

---

## Tailwind Config Additions (`tailwind.config.js`)

```js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Barlow Condensed'", "sans-serif"],
        body:    ["'DM Sans'", "sans-serif"],
      },
      colors: {
        accent: "#e8ff00",
        surface: "#111111",
      },
    },
  },
};
```

---

## index.css

```css
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=DM+Sans:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

* { box-sizing: border-box; }
body {
  background: #0a0a0a;
  font-family: 'DM Sans', sans-serif;
  color: #f5f5f5;
  overflow-x: hidden;
}
```

---

## Key Animations (Framer Motion)

```jsx
// Page load: stagger children in Hero
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

// Shoe float loop
<motion.img
  animate={{ y: [0, -18, 0] }}
  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
/>

// Card grid: fade-in on scroll (use whileInView)
<motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} />
```

---

## Quick Start

```bash
npm create vite@latest sneakers-landing -- --template react
cd sneakers-landing
npm install tailwindcss postcss autoprefixer framer-motion
npx tailwindcss init -p
# Copy config above → tailwind.config.js
# Copy CSS above → src/index.css
npm run dev
```

---

## Assets Needed
- Shoe PNGs with **transparent background** (4 colorways minimum)
- Nike Swoosh SVG (for background watermark)
- Use [Nike official press images](https://news.nike.com) or Unsplash/Pngtree

---

## Notes
- All text **all-caps** for headlines via `uppercase` utility
- No white backgrounds anywhere — pure dark theme
- Accent yellow `#e8ff00` used sparingly: prices, tags, active states only
- Mobile: stack hero vertically, shoe above text, reduce font sizes with `text-[60px] md:text-[120px]`