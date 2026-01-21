# JavaScript Tips & Tricks

Collection of useful JavaScript patterns and techniques I've discovered.

## Array Destructuring with Default Values

```javascript
const [first = 'default', second = 'value'] = someArray || [];
```

This prevents errors when the array is undefined or doesn't have enough elements.

## Object Property Shorthand

Instead of writing:
```javascript
const name = 'John';
const age = 30;
const person = { name: name, age: age };
```

Use the shorthand:
```javascript
const name = 'John';
const age = 30;
const person = { name, age };
```

## Optional Chaining for Safe Property Access

```javascript
const user = {
  profile: {
    social: {
      twitter: '@johndoe'
    }
  }
};

// Safe access without errors
const twitter = user?.profile?.social?.twitter;
```

## Nullish Coalescing Operator

```javascript
const username = user.name ?? 'Anonymous';
// Only uses 'Anonymous' if user.name is null or undefined
// Unlike || operator, it won't trigger for empty strings or 0
```

## Template Literals for Multi-line Strings

```javascript
const html = `
  <div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
  </div>
`;
```

Much cleaner than string concatenation!