# Portfolio Website

A modern, responsive portfolio website built with React and Tailwind CSS. Features a clean design with dark/light theme support, smooth scrolling navigation, and interactive project showcases.

## 🌟 Features

- **Modern Design**: Clean, professional layout with contemporary UI/UX
- **Theme Toggle**: Seamless dark/light mode switching with system preference detection
- **Smooth Navigation**: Animated smooth scrolling between sections
- **Desktop-Optimized**: Streamlined navigation focused on desktop experience
- **Interactive Projects**: Featured and additional project galleries with hover effects
- **Contact Form**: Built-in contact form modal with validation
- **Performance Optimized**: Fast loading with optimized bundle sizes (52KB JS + 2.8KB CSS)
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Professional Structure**: Modular architecture following React best practices

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📁 Project Structure

```
src/
├── components/             # Reusable UI components
│   ├── sections/          # Page sections (Hero, About, Projects, etc.)
│   │   ├── Hero.jsx       # Hero/intro section
│   │   ├── About.jsx      # About me section
│   │   ├── Experience.jsx # Work experience
│   │   ├── Projects.jsx   # Featured & other projects
│   │   ├── Contact.jsx    # Contact section
│   │   └── index.js       # Section exports
│   ├── icons/             # SVG icon components
│   │   ├── GithubIcon.jsx
│   │   ├── LinkedinIcon.jsx
│   │   ├── ExternalLinkIcon.jsx
│   │   ├── FolderIcon.jsx
│   │   ├── CloseIcon.jsx
│   │   ├── SunIcon.jsx
│   │   ├── MoonIcon.jsx
│   │   └── index.js       # Icon exports
│   ├── Header.jsx         # Navigation header
│   ├── Socials.jsx        # Left sidebar social links
│   ├── Email.jsx          # Right sidebar email
│   ├── ContactForm.jsx    # Contact form modal
│   └── index.js           # Component exports
├── hooks/                 # Custom React hooks
│   ├── useSmoothScroll.js # Smooth scrolling functionality
│   └── useScrollAnimation.js # Scroll-triggered animations
├── data/                  # Configuration and content data
│   └── config.js          # Site content and configuration
├── styles/                # Global styles and CSS
│   └── global.css         # Custom CSS and component styles
└── App.jsx                # Main application component
```

## 🛠️ Built With

- **React 18** - Frontend framework with modern hooks
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **React Scripts** - Build tooling and development server
- **Custom CSS** - Advanced animations, theming, and component styles

## 📝 Customization

### Personal Information

Edit `src/data/config.js` to update:
- Personal information and bio
- Navigation links
- Work experience
- Project details
- Skills and technologies
- Social media links

### Styling

- **Theme Colors**: Modify CSS variables in `src/styles/global.css`
- **Layout**: Adjust Tailwind classes in component files
- **Animations**: Customize animations in global CSS
- **Typography**: Font sizes and families in CSS variables

### Adding Projects

Add new projects to the `projects` array in `src/data/config.js`:

```javascript
{
  title: "Project Name",
  description: "Project description...",
  image: "/path/to/image.jpg",
  technologies: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/username/repo",
  demo: "https://project-demo.com",
  featured: true // Set to true for featured projects
}
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add homepage to package.json: `"homepage": "https://yourusername.github.io/portfolio"`
3. Add deploy scripts to package.json
4. Run: `npm run deploy`

## 🧪 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## 🎨 Design System

### Color Palette

#### Light Theme
- Background: `#FFFFFF`
- Cards: `#F8FAFC` (slate-50)
- Text Primary: `#0F172A` (slate-900)
- Text Secondary: `#475569` (slate-600)
- Accent: `#3B82F6` (blue-500)

#### Dark Theme
- Background: `#0F172A` (slate-900)
- Cards: `#1E293B` (slate-800)
- Text Primary: `#F8FAFC` (slate-50)
- Text Secondary: `#94A3B8` (slate-400)
- Accent: `#38BDF8` (sky-400)

### Typography Scale
- `--fz-xxs`: 11px
- `--fz-xs`: 12px
- `--fz-sm`: 14px
- `--fz-md`: 16px
- `--fz-lg`: 18px
- `--fz-xl`: 20px
- `--fz-xxl`: 22px
- `--fz-heading`: 32px

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## ⚡ Performance

- **Bundle Size**: 52.16 KB JavaScript + 2.81 KB CSS (gzipped)
- **Zero Build Warnings**: Clean, optimized code
- **Smooth Animations**: 60fps animations using CSS transforms
- **Efficient Re-renders**: Optimized React hooks and state management
- **Fast Loading**: Optimized assets and code splitting ready

## 🧩 Architecture Highlights

### Key Improvements from Monolithic Structure

1. **Separation of Concerns**: Data, styles, components, and logic are properly separated
2. **Reusability**: Components can be easily reused and modified
3. **Maintainability**: Clear file structure makes it easy to find and update code
4. **Scalability**: Easy to add new sections or components
5. **Professional Structure**: Follows React best practices and industry standards

### Custom Hooks
- **useSmoothScroll**: Handles smooth scrolling to sections with offset
- **useScrollAnimation**: Intersection Observer API for scroll-triggered animations

### Component Design
- Self-contained components with clear responsibilities
- Consistent prop interfaces
- Accessibility built-in
- Theme-aware styling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow the existing file structure
- Use meaningful component and variable names
- Add comments for complex logic
- Ensure accessibility standards
- Test theme switching functionality
- Verify smooth scrolling works correctly

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from custom SVG implementations
- Animations using CSS transforms and transitions
- Color palette inspired by Tailwind CSS
- Typography scale based on modern design systems

## 📧 Contact

Your Name - [your.email@example.com](mailto:your.email@example.com)

Project Link: [https://github.com/yourusername/portfolio](https://github.com/yourusername/portfolio)

---

**Built with ❤️ using React and modern web technologies**
