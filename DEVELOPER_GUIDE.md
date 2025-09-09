# Developer Guide

This guide provides detailed information for developers working on the portfolio project.

## 🏗️ Project Architecture

### Component Hierarchy

```
App
├── Header (Navigation + Theme Toggle)
├── Socials (Left Sidebar)
├── Email (Right Sidebar)
├── Main Content
│   ├── Hero
│   ├── About
│   ├── Experience
│   ├── Projects
│   └── Contact
└── ContactForm (Modal)
```

### Data Flow

1. **Theme State**: Managed in `App.jsx`, passed to all components
2. **Contact Form**: Modal state managed in `App.jsx`
3. **Smooth Scrolling**: Custom hook `useSmoothScroll` used in Header
4. **Scroll Animations**: Custom hook `useScrollAnimation` used in sections

## 🎨 Styling System

### CSS Variables

Located in `src/styles/global.css`:

```css
/* Light Theme */
--background: #FFFFFF
--card-bg: #F8FAFC
--text-primary: #0F172A
--text-secondary: #475569
--accent: #3B82F6

/* Dark Theme */
--background: #0F172A
--card-bg: #1E293B
--text-primary: #F8FAFC
--text-secondary: #94A3B8
--accent: #38BDF8
```

### Typography Scale

```css
--fz-xxs: 11px
--fz-xs: 12px
--fz-sm: 14px
--fz-md: 16px
--fz-lg: 18px
--fz-xl: 20px
--fz-xxl: 22px
--fz-heading: 32px
```

### Responsive Breakpoints

Following Tailwind CSS conventions:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🔧 Custom Hooks

### useSmoothScroll

```javascript
const { scrollToElement, scrollToTop } = useSmoothScroll();

// Usage
scrollToElement('about', 80); // scroll to #about with 80px offset
scrollToTop(); // scroll to top
```

### useScrollAnimation

```javascript
const { ref, isVisible } = useScrollAnimation();

// Usage in component
<div ref={ref} className={isVisible ? 'animate-fade-in' : 'opacity-0'}>
  Content
</div>
```

## 📝 Content Management

### Adding New Sections

1. Create component in `src/components/sections/`
2. Add to `src/components/sections/index.js`
3. Import and use in `App.jsx`
4. Add navigation link to `src/data/config.js`

### Adding New Projects

Edit `src/data/config.js`:

```javascript
export const projects = [
  {
    title: "Project Name",
    description: "Project description...",
    image: "/images/project.jpg",
    technologies: ["React", "Node.js"],
    github: "https://github.com/user/repo",
    demo: "https://demo.com",
    featured: true // Shows in featured section
  }
];
```

### Updating Personal Information

All personal data is centralized in `src/data/config.js`:

```javascript
export const personalInfo = {
  name: "Your Name",
  email: "your@email.com",
  // ... other fields
};
```

## 🎭 Animation System

### CSS Animations

Defined in `global.css`:
- `.blob-animation`: Floating background animation
- `.skill-tree`: Interactive skill visualization
- `.project-item`: Hover effects for projects

### Scroll Animations

Using Intersection Observer API:
- Fade in animations
- Slide up animations
- Stagger effects for lists

## 🧪 Testing Strategy

### Component Testing

```javascript
// Example test structure
import { render, screen } from '@testing-library/react';
import Header from '../Header';

test('renders navigation links', () => {
  render(<Header theme="dark" setTheme={jest.fn()} />);
  expect(screen.getByText('About')).toBeInTheDocument();
});
```

### Integration Testing

- Theme switching functionality
- Form submission handling
- Smooth scrolling behavior
- Responsive design breakpoints

## 🚀 Performance Optimization

### Bundle Analysis

```bash
npm run build
npx bundle-analyzer build/static/js/*.js
```

### Code Splitting

Ready for implementation:
- Route-based splitting
- Component lazy loading
- Dynamic imports

### Image Optimization

- Use WebP format where possible
- Implement lazy loading for images
- Optimize image sizes for different devices

## 🔍 Debugging

### Common Issues

1. **Theme not switching**: Check CSS variable inheritance
2. **Smooth scroll not working**: Verify target element IDs
3. **Animations not triggering**: Check Intersection Observer setup

### Debug Tools

```javascript
// Add to component for debugging
console.log('Component rendered:', { props, state });

// Scroll position debugging
window.addEventListener('scroll', () => {
  console.log('Scroll position:', window.scrollY);
});
```

## 📦 Build Process

### Development Build

```bash
npm start
# Starts development server with hot reloading
```

### Production Build

```bash
npm run build
# Creates optimized production build
```

### Bundle Analysis

Current bundle sizes (gzipped):
- JavaScript: ~52KB
- CSS: ~2.8KB
- Total: ~55KB

## 🔒 Security Considerations

### Form Handling

- Client-side validation implemented
- Server-side validation recommended for production
- CSRF protection needed for backend integration

### Dependencies

- Regular security audits with `npm audit`
- Keep dependencies updated
- Remove unused dependencies

## 📱 Browser Compatibility

### Supported Browsers

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Polyfills Needed

- Intersection Observer (for older browsers)
- CSS Custom Properties (IE11 if needed)

## 🚀 Deployment Options

### GitHub Pages

```bash
npm run deploy
```

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build`

### Vercel

```bash
vercel --prod
```

## 🔄 Maintenance

### Regular Tasks

- [ ] Update dependencies monthly
- [ ] Run security audits
- [ ] Check browser compatibility
- [ ] Update content and projects
- [ ] Monitor performance metrics

### Code Quality

```bash
# Linting
npx eslint src

# Formatting
npx prettier --write src

# Type checking (if TypeScript added)
npx tsc --noEmit
```

## 📚 Learning Resources

- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

---

**Happy coding! 🎉**
