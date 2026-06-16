# Claude Instructions

These instructions are mandatory and apply to all code generation, code review, refactoring, bug fixing, and architectural decisions within this repository.

---

# Code Quality Rules

## Comments

- All code comments must be written in English.
- Comments should explain the reason behind the implementation, not simply describe what the code does.
- Avoid redundant or obvious comments.

### Good Example

```ts
// Prevent duplicate requests when users click multiple times
```

### Bad Example

```ts
// Set loading to true
setLoading(true);
```

---

## Formatting

- Do not leave more than 2 consecutive empty lines anywhere in a file.
- Maintain consistent formatting and indentation.
- Remove unused imports, variables, functions, and dead code.
- Keep files clean and easy to scan.

---

## Spelling & Naming

- No spelling mistakes are allowed in:
  - Code
  - Comments
  - Variables
  - Functions
  - Components
  - Types
  - Documentation

- Use meaningful and self-explanatory names.
- Follow existing project naming conventions.

### Good Example

```ts
const isUserAuthenticated = true;
```

### Bad Example

```ts
const isUserAutheticated = true;
```

---

# Architecture Rules

## File Size Limit

- A single source file must not exceed 1200 lines.
- If a file reaches or approaches this limit, refactor it immediately.

Possible extraction targets:

- Components
- Custom hooks
- Utility functions
- Services
- Constants
- Types
- Feature modules

---

## Component Design

- Follow the Single Responsibility Principle (SRP).
- Each component should have one clear responsibility.
- Avoid large monolithic components.
- Prefer composition over deeply nested logic.
- Move reusable logic into custom hooks.
- Move business logic out of UI components whenever possible.

---

## Maintainability

- Write code for long-term maintainability.
- Prefer readability over clever implementations.
- Avoid unnecessary complexity.
- Keep components small and focused.
- Reuse existing utilities before creating new ones.

---

# Pull Request Checklist

Before submitting any code, verify the following:

- [ ] All comments are written in English.
- [ ] No spelling mistakes exist.
- [ ] No file exceeds 1200 lines.
- [ ] Large files have been split into smaller modules when necessary.
- [ ] No more than 2 consecutive empty lines exist.
- [ ] Components follow the Single Responsibility Principle.
- [ ] Unused code has been removed.
- [ ] Naming is clear and consistent.
- [ ] Code remains easy to read and maintain.

---

# Priority

When multiple solutions are possible, prioritize:

1. Readability
2. Maintainability
3. Scalability
4. Performance
5. Cleverness

Always choose the solution that is easiest for the team to understand and maintain.

