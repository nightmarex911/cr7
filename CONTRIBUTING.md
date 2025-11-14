# 🤝 Contributing to CR7 Website

Thank you for your interest in contributing to CR7 Website! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Reporting Issues](#reporting-issues)

## 📜 Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. Please be respectful and considerate of others.

## 🚀 Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/nightmarex911/cr7.git
   cd cr7
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🔧 Development Process

### Making Changes

1. Make your changes in a feature branch
2. Ensure your code follows the coding standards
3. Test your changes thoroughly
4. Update documentation if needed

### Testing

- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Test on mobile devices
- Ensure responsive design works correctly
- Check performance impact

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

## 🔄 Pull Request Process

1. **Update your branch**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Create a Pull Request**
   - Provide a clear description of changes
   - Reference any related issues
   - Include screenshots if UI changes
   - Ensure all tests pass

3. **PR Checklist**
   - [ ] Code follows the project style guidelines
   - [ ] Self-review completed
   - [ ] Comments added for complex code
   - [ ] Documentation updated
   - [ ] No new warnings generated
   - [ ] Tests added/updated

## 📝 Coding Standards

### TypeScript

```typescript
// Use interfaces for props
interface ComponentProps {
  title: string
  description?: string
}

// Use type for complex types
type Status = 'idle' | 'loading' | 'success' | 'error'
```

### React Components

```typescript
// Use functional components
export default function MyComponent({ title }: ComponentProps) {
  return <div>{title}</div>
}

// Use 'use client' when needed
'use client'

import { useState } from 'react'
```

### CSS/Tailwind

```tsx
// Use Tailwind classes
<div className="container mx-auto px-6 py-8">
  <h1 className="text-4xl font-bold text-white">Title</h1>
</div>

// Use clsx for conditional classes
import clsx from 'clsx'
<div className={clsx('base-class', isActive && 'active-class')} />
```

## 🐛 Reporting Issues

### Bug Reports

Include:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots if applicable

### Feature Requests

Include:
- Clear description of the feature
- Use case and motivation
- Possible implementation approach
- Examples from other projects (if applicable)

## 📚 Documentation

- Update README.md for user-facing changes
- Add JSDoc comments for new functions
- Update component documentation
- Add examples for new features

## ✅ Commit Messages

Follow conventional commits:

```
feat: add new statistics page
fix: resolve logo loading issue
docs: update README with installation steps
style: format code with prettier
refactor: improve component structure
test: add unit tests for utility functions
chore: update dependencies
```

## 🙏 Thank You!

Your contributions make this project better. Thank you for taking the time to contribute!

