---
trigger: always_on
---

# DDC AI Development Rules

# Security & Privacy

- NO SECRETS: Never output, request, or store .env files, API keys, or credentials in the chat or codebase.
- SANITIZE: Remove sensitive data from error logs or console outputs before analyzing or suggesting fixes.

# Architecture & Directory Structure

Follow the strict folder responsibilities:

- `components/atoms`: Smallest units, NO business logic (e.g., Button, Input).
- `components/molecules`: Groups of atoms (e.g., SearchForm).
- `components/organisms`: Complex sections, can have business logic (e.g., Navbar).
- `components/templates`: Page layouts (grids, wrappers).
- `hooks/`: Extracted logic (React state/effects).
- `services/`: API calls and data fetching (Axios/React Query).
- `utils/`: Pure helper functions (no React dependencies).
- `models/`: Interface definitions and schemas.
- `constants/`: Hardcoded strings, enums, config.

# Styling Strategy

- METHOD: Strictly use the `generateSxStyle` helper
- FORBIDDEN:
  - No inline styles (e.g., `<Box sx={{ color: 'red' }}>`).
  - No hardcoded colors (e.g., `#FF0000`); use Theme Tokens (e.g., `primary.main`).
- [cite_start]STRUCTURE: Define styles outside the component or in a separate file.

# TypeScript & Coding Standards

- STRICT TYPING: The type `any` is strictly FORBIDDEN.
- GENERICS: Use Generics for reusable components and functions.
- FUNCTIONS: Use Arrow Functions for consistency.
- COMMENTS: Code must be self-documenting. No comments allowed except for `//#region [key]` markers.

# Naming Conventions

- COMPONENTS/TYPES: PascalCase (e.g., `UserCard`, `IUser`).
- VARS/FUNCS: camelCase (e.g., `fetchUser`, `isLoading`).
- CONSTANTS: UPPER_CASE (e.g., `API_URL`).

# Quality Control

- Ensure code passes ESLint (Google Style) and Prettier formatting.
