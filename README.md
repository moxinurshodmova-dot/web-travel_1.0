# TravelEase - Travel & Flight Booking Landing Page

A modern, responsive landing page for a travel and flight booking platform built with React and Tailwind CSS.

## 🎨 Design Features

- **Minimalist & Inspiring Design**: Clean, airy layout with high-quality destination imagery
- **Color Palette**: Sky blue and white foundations with coral/sunset orange accent colors
- **Typography**: Montserrat for headings, Open Sans for body text
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Sticky header with navigation
│   │   ├── Hero.jsx            # Hero section with flight search
│   │   ├── WhyChooseUs.jsx     # Benefits section
│   │   ├── PopularDestinations.jsx  # Destination cards grid
│   │   ├── SmartFeatures.jsx   # Price alerts & map
│   │   ├── SocialProof.jsx     # Testimonials & partners
│   │   └── Footer.jsx          # Footer with links
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎯 Key Sections

1. **Sticky Header**: Logo, navigation menu, currency/language selectors, sign-in button
2. **Hero Section**: Full-viewport hero with flight search widget
3. **Why Choose Us**: Three key benefits with icons
4. **Popular Destinations**: Grid of destination cards with pricing
5. **Smart Features**: Price alert subscription and interactive map section
6. **Social Proof**: Customer testimonials and partner airline logos
7. **Footer**: Company links, support, legal, and mobile app downloads

## 🛠️ Tech Stack

- **React 18+**: Component-based UI framework
- **Tailwind CSS 3+**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **React Hook Form**: Form handling
- **React Icons**: Icon library
- **Framer Motion**: (Ready for animations)

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- Sky Blue: `sky-blue`
- Coral: `coral`

### Fonts
Fonts are loaded from Google Fonts in `index.html`. Modify the font families in `tailwind.config.js` if needed.

## 📝 Notes

- The interactive map section is a placeholder. For production, integrate with Mapbox GL or Google Maps API.
- Images are loaded from Unsplash. Replace with your own high-quality destination images.
- Form submissions currently log to console. Connect to your backend API as needed.

## 🔮 Future Enhancements

- Backend API integration
- Real-time flight price data
- Interactive map with Mapbox GL
- User authentication
- Booking flow implementation
- Payment gateway integration

## 📄 License

This project is open source and available for use.
