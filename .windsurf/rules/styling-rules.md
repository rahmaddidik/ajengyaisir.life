---
trigger: always_on
---

STYLING PLACEMENT RULE: The `generateSxStyle` constant must be defined AFTER the component export, not before. This ensures better code organization and readability.

Example structure:

1. Imports
2. Interfaces/Types
3. Component export
4. Styles definition using generateSxStyle

Incorrect:

```tsx
const styles = generateSxStyle({...});
export const Component = () => {...};
```

Correct:

```tsx
export const Component = () => {...};
const styles = generateSxStyle({...});
```
