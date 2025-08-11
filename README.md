# NeuroZone - Mental Wellness Landing Page

A modern, enterprise-level landing page for NeuroZone, a mental wellness and mental illness detection platform. Built with React, Tailwind CSS, and modern web technologies.

## 🚀 Features

- **Enterprise-Level UI/UX**: Professional design with compassionate mental health focus
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Dark Theme**: Beautiful dark theme optimized for mental wellness applications
- **Component-Based Architecture**: Modular, reusable components for maintainability
- **Configurable Design System**: Consistent theming with CSS variables and Tailwind utilities
- **Accessibility**: WCAG compliant with proper semantic HTML and ARIA labels
- **Performance Optimized**: Fast loading with optimized assets and lazy loading

## 🎨 Design Features

- **Compassionate Color Palette**: Carefully chosen colors that promote calm and trust
- **Mental Health Focused**: UI elements designed specifically for mental wellness applications
- **Professional Branding**: Clean, trustworthy design that builds confidence
- **Interactive Elements**: Engaging animations and micro-interactions
- **Typography**: Inter font family for excellent readability

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Package Manager**: npm
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── ThemeToggle.jsx
│   ├── layout/       # Layout components
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── sections/     # Page sections
│       ├── Hero.jsx
│       ├── Features.jsx
│       ├── About.jsx
│       ├── Services.jsx
│       └── Contact.jsx
├── config/           # Configuration files
│   └── theme.js     # Theme configuration
├── App.jsx          # Main application component
├── main.jsx         # Application entry point
└── index.css        # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd landing_page
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Component Usage

### Button Component

```jsx
import Button from './components/ui/Button';

// Primary button
<Button variant="primary" size="lg">
  Get Started
</Button>

// Secondary button
<Button variant="secondary" size="md">
  Learn More
</Button>

// Ghost button
<Button variant="ghost" size="sm">
  Cancel
</Button>
```

### Card Component

```jsx
import Card from './components/ui/Card';

// Default card
<Card>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>

// Interactive card
<Card variant="interactive" onClick={handleClick}>
  Clickable card content
</Card>
```

## 🎨 Theme Configuration

The project uses a comprehensive theme system defined in `src/config/theme.js`:

- **Color Palette**: Primary, secondary, and semantic colors
- **Typography**: Font families, sizes, and weights
- **Spacing**: Consistent spacing scale
- **Shadows**: Elevation and depth
- **Breakpoints**: Responsive design breakpoints

## 🌙 Dark/Light Theme

The application supports both dark and light themes:

- **Dark Theme**: Default theme optimized for mental wellness
- **Light Theme**: Alternative theme for accessibility
- **Theme Toggle**: User-controlled theme switching
- **Persistent**: Theme preference saved in localStorage

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Flexible Layouts**: Grid and flexbox for responsive layouts
- **Touch Friendly**: Optimized for touch interactions

## ♿ Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color ratios
- **Focus Management**: Clear focus indicators

## 🔧 Customization

### Adding New Components

1. Create component in appropriate directory
2. Follow naming conventions
3. Use theme configuration for styling
4. Add to component exports

### Modifying Theme

1. Edit `src/config/theme.js`
2. Update CSS variables in `src/index.css`
3. Test across different components

### Adding New Sections

1. Create section component in `src/components/sections/`
2. Import and add to `App.jsx`
3. Update navigation if needed

## 📊 Performance

- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: WebP format with fallbacks
- **Minified CSS**: Production builds optimized
- **Tree Shaking**: Unused code eliminated

## 🧪 Testing

```bash
# Run linting
npm run lint

# Run tests (when implemented)
npm test
```

## 📦 Deployment

### Vercel

1. Connect GitHub repository
2. Configure build settings
3. Deploy automatically on push

### Netlify

1. Connect repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Traditional Hosting

1. Run `npm run build`
2. Upload `dist` folder contents
3. Configure server for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes following coding standards
4. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: hello@neurozone.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

## 🙏 Acknowledgments

- Mental health professionals for guidance
- Design community for inspiration
- Open source contributors
- Mental health advocates

---

**Built with ❤️ for mental wellness**
