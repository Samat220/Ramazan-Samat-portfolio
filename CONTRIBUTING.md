# Contributing to Portfolio Website

Thank you for your interest in contributing to this portfolio project! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

1. **Search existing issues** first to avoid duplicates
2. **Use clear, descriptive titles** for new issues
3. **Provide detailed information** including:
   - Steps to reproduce the issue
   - Expected vs actual behavior
   - Browser and OS information
   - Screenshots if applicable

### Suggesting Enhancements

1. **Check existing feature requests** first
2. **Explain the motivation** behind the enhancement
3. **Describe the expected behavior** in detail
4. **Consider backwards compatibility**

### Pull Requests

1. **Fork the repository** and create a feature branch
2. **Follow the existing code style** and patterns
3. **Write clear, concise commit messages**
4. **Test your changes** thoroughly
5. **Update documentation** if needed

## 🔧 Development Setup

1. **Clone your fork:**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Code Guidelines

### File Organization

- **Components**: Place in appropriate folders (`components/`, `components/sections/`, `components/icons/`)
- **Hooks**: Custom hooks go in `hooks/`
- **Data**: Configuration in `data/config.js`
- **Styles**: Global styles in `styles/global.css`

### Naming Conventions

- **Components**: PascalCase (e.g., `HeaderComponent.jsx`)
- **Files**: PascalCase for components, camelCase for others
- **Variables**: camelCase
- **CSS Classes**: kebab-case for custom classes, follow existing patterns

### Code Style

- **Use functional components** with hooks
- **Prefer const** over let/var
- **Use descriptive variable names**
- **Add comments** for complex logic
- **Follow existing indentation** (2 spaces)

### CSS Guidelines

- **Use CSS variables** for theme-related values
- **Follow the existing color system**
- **Prefer Tailwind classes** for common styles
- **Use global.css** for custom animations and complex styles
- **Maintain responsive design** principles

## 🧪 Testing

- **Test in multiple browsers** (Chrome, Firefox, Safari, Edge)
- **Verify theme switching** works correctly
- **Check responsive behavior** on different screen sizes
- **Test smooth scrolling** functionality
- **Ensure accessibility** standards are met

## 🎨 Design Considerations

### Theme Support
- All new components should support both light and dark themes
- Use CSS variables for colors that change between themes
- Test both themes thoroughly

### Accessibility
- Use semantic HTML elements
- Include proper ARIA labels
- Ensure keyboard navigation works
- Maintain sufficient color contrast

### Performance
- Optimize images and assets
- Avoid unnecessary re-renders
- Use CSS transforms for animations
- Keep bundle size reasonable

## 📦 Commit Guidelines

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples
```
feat(projects): add new project card animation
fix(header): resolve theme toggle bug in Safari
docs(readme): update installation instructions
style(global): improve CSS organization
```

## 🚀 Pull Request Process

1. **Ensure your PR has a clear title and description**
2. **Link to related issues** using keywords (fixes #123)
3. **Include screenshots** for UI changes
4. **Check that all tests pass**
5. **Update documentation** if necessary
6. **Request review** from maintainers

### PR Checklist

- [ ] Code follows the project's style guidelines
- [ ] Self-review of the code completed
- [ ] Changes are tested in multiple browsers
- [ ] Theme switching works correctly
- [ ] Documentation updated (if applicable)
- [ ] No console errors or warnings
- [ ] Performance impact considered

## 📋 Issue Labels

- **bug**: Something isn't working
- **enhancement**: New feature or improvement
- **documentation**: Documentation improvements
- **good first issue**: Good for newcomers
- **help wanted**: Extra attention needed
- **question**: General questions

## ❓ Questions?

If you have questions about contributing, feel free to:
- Open an issue with the "question" label
- Reach out via email (see README for contact info)

## 🙏 Recognition

Contributors will be recognized in the project documentation. Thank you for helping make this project better!

---

**Happy contributing! 🎉**
