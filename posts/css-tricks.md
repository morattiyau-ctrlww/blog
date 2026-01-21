# CSS Tricks & Techniques

Modern CSS techniques that make styling more efficient and maintainable.

## CSS Custom Properties (Variables)

```css
:root {
  --primary-color: #4fc3f7;
  --secondary-color: #81c784;
  --spacing-unit: 1rem;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing-unit);
}
```

## Flexbox Centering

The easiest way to center content:

```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
```

## CSS Grid for Layouts

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

This creates a responsive grid that automatically adjusts column count.

## Smooth Scrolling

```css
html {
  scroll-behavior: smooth;
}
```

Makes anchor links scroll smoothly instead of jumping.

## CSS Clamp for Responsive Typography

```css
h1 {
  font-size: clamp(1.5rem, 4vw, 3rem);
}
```

Font size scales between 1.5rem and 3rem based on viewport width.

## Box Shadow for Depth

```css
.card {
  box-shadow: 
    0 1px 3px rgba(0,0,0,0.12),
    0 1px 2px rgba(0,0,0,0.24);
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 
    0 14px 28px rgba(0,0,0,0.25),
    0 10px 10px rgba(0,0,0,0.22);
}
```

Creates subtle depth with smooth hover transitions.