# 🛍️ E-Commerce Shopify Admin Dashboard

A modern, professional Shopify admin dashboard built with Remix, React, and Shopify Polaris. Features a comprehensive product management system with an advanced out-of-stock notification flow including OTP verification.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![React](https://img.shields.io/badge/react-19.2.3-blue.svg)
![Remix](https://img.shields.io/badge/remix-2.17.4-blue.svg)

---

## ✨ Features

### 📊 Admin Dashboard
- **Analytics Overview** - Real-time metrics with interactive charts
- **Product Management** - Full CRUD operations with drag-and-drop image management
- **Order Tracking** - Latest orders with search, filter, and pagination
- **Top Products** - Visual sales performance indicators

### 🛒 Storefront Preview
- **Product Catalog** - Responsive grid with premium card design
- **Advanced Filtering** - Search, sort by price/name, filter by availability
- **Pagination** - 6 products per page with smooth navigation
- **Offer Badges** - Eye-catching discount indicators with gradient styling

### 🔔 Out-of-Stock Notification System
- **Multi-Step Modal** - Professional email + OTP verification flow
- **Email Verification** - Secure 6-digit OTP with 30-second resend timer
- **Success Confirmation** - Beautiful success state with auto-close
- **Waitlist Integration** - Seamless subscription experience

---

## 🚀 Quick Setup (5 Minutes)

### Prerequisites

Ensure you have installed:
- **Node.js** v18 or higher → [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** → [Download](https://git-scm.com/)

Check your versions:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 8.0.0 or higher
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd ecom-shopify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will take 2-3 minutes to install all packages.

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to **http://localhost:5173**

   The app will automatically reload when you make changes.

---

## 📁 Project Structure

```
ecom-shopify/
├── app/
│   ├── components/
│   │   ├── dashboard/          # Analytics, metrics, orders
│   │   ├── layout/             # App frame, navigation
│   │   ├── products/           # Product cards, image editor
│   │   ├── storefront/         # Customer-facing components
│   │   └── ui/                 # Reusable Polaris wrappers
│   ├── data/
│   │   └── products.mock.js    # Mock product data
│   ├── routes/
│   │   ├── _app.dashboard.jsx  # Admin dashboard
│   │   ├── _app.products.jsx   # Product management
│   │   └── storefront-preview.jsx  # Customer storefront
│   └── root.jsx
├── public/                     # Static assets
├── .gitignore
├── package.json
└── README.md
```

---

## 🎯 Available Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with app overview |
| `/dashboard` | Admin dashboard with analytics and metrics |
| `/products` | Product management with image editor |
| `/storefront-preview` | Customer-facing product catalog |

---

## 🧪 Testing Features

### Test Out-of-Stock Notification Flow
1. Go to `/storefront-preview`
2. Find "Premium Yoga Mat" (marked as Sold Out)
3. Click **"Notify me"** button
4. Enter email: `test@example.com`
5. Click **"Get verification code"**
6. Enter any 6-digit OTP: `123456`
7. Click **"Verify & Subscribe"**
8. See success message and auto-close

### Test Product Filtering
1. On storefront preview page
2. **Search**: Type "watch" or "speaker"
3. **Filter**: Select "Out of Stock" from availability dropdown
4. **Sort**: Choose "Price: Low to High"
5. **Paginate**: Use Previous/Next buttons

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production bundle |
| `npm start` | Start production server |

---

## 🎨 Customization

### Adding New Products

Edit `app/data/products.mock.js`:

```javascript
{
  id: '9',
  title: 'Your Product Name',
  status: 'ACTIVE',           // or 'OUT_OF_STOCK', 'DRAFT'
  inventory: 50,
  image: 'https://your-image-url.com/image.jpg',
  tags: ['New', 'Featured'],
  vendor: 'Your Brand',
  price: '$99.00',
  numericPrice: 99,
  discount: '10% OFF'         // Optional
}
```

### Modifying OTP Settings

Edit `app/components/storefront/CustomOutOfStock.jsx`:
- **Timer duration** (line 39): `setTimer(30)` - Change to desired seconds
- **OTP length** (line 157): `slice(0, 6)` - Change to desired length
- **Success message** (line 183): Customize the confirmation text

---

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Remix and deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `build/` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Dependencies Installation Failed
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Module Not Found Errors
```bash
# Reinstall all dependencies
npm install
```

### Build Errors
```bash
# Clean build cache
rm -rf build .cache
npm run build
```

---

## 🎨 Tech Stack

- **[Remix](https://remix.run/)** - Full-stack web framework
- **[React 19](https://react.dev/)** - UI library
- **[Shopify Polaris](https://polaris.shopify.com/)** - Design system
- **[Recharts](https://recharts.org/)** - Chart library
- **[Vite](https://vitejs.dev/)** - Build tool

---

## � Mock Data

The app uses mock data for demonstration:
- **8 Products** (7 active, 1 out of stock)
- **Sample Orders** with various statuses
- **Analytics Data** for charts

All mock data can be modified in `app/data/products.mock.js` and component files.

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style
- Use functional components with hooks
- Follow Shopify Polaris design patterns
- Keep components small and focused
- Add comments for complex logic

---

## 📄 License

This project is licensed under the ISC License.

---

## 🙏 Acknowledgments

- **Shopify Polaris** for the design system
- **Remix** for the framework
- **Unsplash** for product images

---

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check existing documentation
- Review closed issues for solutions

---

**Built with ❤️ using Remix and Shopify Polaris**

*Ready to run on any device with Node.js installed!*
