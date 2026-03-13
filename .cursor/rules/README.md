# Cursor Rules - seed-nextjs-15 Profile

This directory contains 29 rule files initialized from the DB90 MCP with profile `seed-nextjs-15`.

## Rules Organization

### Global Rules (2)
- `global/clean-code-always.mdc` - Essential clean code principles
- `global/code-quality-enforcement-always.mdc` - Code quality enforcement standards

### Language Rules (1)
- `language/typescript/ts-best-practices-always.mdc` - TypeScript best practices

### Framework Rules (9)
#### React (2)
- `framework/react/react-core-always.mdc` - React best practices
- `framework/react/react-component-export-pattern-always.mdc` - Component export patterns

#### Next.js v15 (7)
- `framework/nextjs/v15/app-router-architecture-always.mdc` - App Router architecture patterns
- `framework/nextjs/v15/nextjs-avoid-pages-always.mdc` - App Router enforcement
- `framework/nextjs/v15/nextjs-async-request-api-always.mdc` - Async request APIs
- `framework/nextjs/v15/nextjs-conventions-always.mdc` - Next.js conventions
- `framework/nextjs/v15/nextjs-handle-locales-always.mdc` - i18n best practices
- `framework/nextjs/v15/nextjs-link-component-i18n-always.mdc` - Custom Link component usage
- `framework/nextjs/v15/nextjs-serveractions-always.mdc` - Server Actions patterns

### Styling Rules (2)
- `styling/tailwind/v4/tailwindcss-4-always.mdc` - Tailwind CSS v4 configuration
- `styling/tailwind/v4/tailwindcss-4-css-first-always.mdc` - CSS-first approach

### Testing Rules (6)
- `testing/react-testing-library/core-testing-standards-always.mdc` - Core testing standards
- `testing/practices/testing-foundation-always.mdc` - Testing foundation patterns
- `testing/practices/advanced-testing-strategies-always.mdc` - Advanced testing strategies
- `testing/coverage/coverage-organization-always.mdc` - Coverage strategy
- `testing/nextjs/nextjs-15-async-testing-always.mdc` - Next.js 15 async testing
- `testing/msw/nextjs-msw-testing-core-agent.mdc` - MSW v2 testing (agent)
- `testing/coverage/coverage-strategy-comprehensive-agent.mdc` - Comprehensive coverage (agent)

### Tooling Rules (3)
- `tooling/storybook/nextjs/storybook-integration-always.mdc` - Storybook integration
- `tooling/storybook/nextjs/storybook-react-hooks-patterns-always.mdc` - React hooks in Storybook
- `tooling/storybook/nextjs/storybook-page-component-patterns-always.mdc` - Page component patterns

### Integration Rules (5)
#### Figma MCP (5)
- `integrations/mcp/figma/figma-dev-panel-extraction-agent.mdc` - Dev panel extraction
- `integrations/mcp/figma/figma-layout-positioning-agent.mdc` - Layout positioning
- `integrations/mcp/figma/figma-spacing-precision-agent.mdc` - Spacing precision
- `integrations/mcp/figma/figma-design-tokens-mapping-agent.mdc` - Design tokens mapping
- `integrations/mcp/figma/figma-pixel-perfect-agent.mdc` - Pixel-perfect implementation

## Rule Types

### Always Apply Rules (24)
Rules with `alwaysApply: true` that are automatically enforced across the codebase.

### Agent Rules (5)
Rules with `alwaysApply: false` that are used by specific agents for specialized tasks:
- Figma integration agents (5)
- MSW testing agent (1)
- Comprehensive coverage agent (1)

## Usage

These rules are automatically loaded by Cursor and will guide AI-assisted development according to the seed-nextjs-15 profile standards.

## Initialization

Rules were initialized using:
```bash
db90 mcp initialize_rules --profile="seed-nextjs-15"
```

Last updated: 2026-02-06
