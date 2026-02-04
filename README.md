# Getting Started

---

# Cursor Rules Configuration

This project uses a strategic `.gitignore` approach for Cursor IDE configuration to balance team collaboration with security:

## By default, we exclude:

- **Company specific rules, agents, templates**: The entire `/.cursor/` directory is excluded to keep Dualboot Partners preferences and conventions private, workspace state, and company-proprietary rules private
- **Company rules protection**: Proprietary coding rules and configurations remain secure and don't leak into client codebases

## How to extend rules and agents

- **with "project-specific" rules**: The `/.cursor/rules/project-specific/` directory is intentionally tracked and shared with the team and codebase

## Adding Project-Specific Rules

Developers can add **project-specific** Cursor rules that benefit the entire team and project:

1. Create the directory: `mkdir -p .cursor/rules/project-specific/`
2. Add your project-specific rules files (e.g., `form-validation-via-yup.mdc`, `specific-library-only-used-in-this-project.mdc`)
3. Commit and share with the team via Git

This approach ensures:

- ✅ **Security**: Company configurations stay private
- ✅ **Collaboration**: Project-specific rules are shared across the team
- ✅ **Flexibility**: Each project can have its own tailored development guidelines once the project matures

---

# About Cursor Rules, MCP Servers and Custom Agents

This project may include (upon Client's formal confirmation) a comprehensive set of **Cursor Rules** via our MCP Server and specialized Agents designed to maintain code quality, enforce best practices, and achieve systematic test coverage. Our rule system provides intelligent guidance for Next.js 15, React 19, TypeScript, and modern testing patterns.

The rules are organized into domain-specific categories that work together to ensure consistent, high-quality code across the entire application.

## About Internationalization (i18n)

This project includes a **flexible internationalization system** that supports three different routing modes to handle locale management. Whether you need a single language application or full multi-language support, the system adapts to your requirements with simple configuration changes.

**Key Features:**

- **Single Locale Mode**: Clean URLs without language prefixes (`/about`, `/files`) - perfect for English-only apps
- **Multi-Locale with Clean Default**: Default language has clean URLs (`/about`) while others have prefixes (`/es/about`)
- **Multi-Locale with Explicit Prefixes**: All languages have clear prefixes (`/en/about`, `/es/about`)
- **Smart Language Switcher**: Automatically adapts based on your configuration and hides in single-locale mode
- **Cookie-based Persistence**: Remembers user's language preference across sessions

The system requires no environment variables - just change two boolean values in `i18nConfig.mjs` to switch between routing strategies.

🌍 **[Read the complete i18n Configuration Guide →](docs/i18n-configuration.md)**

## General Information

To help simplify the initial setup process of a project with all the tools and best practices that have been defined as company policy, we have created a seed project that contains the foundation of everything needed to start a project. Below is the list of tools that are already included by default in the project. Feel free to propose improvements to the seed project.

- [Prettier](https://prettier.io/): A code formatting tool that supports multiple languages and integrates with most editors.
- [ESLint](https://eslint.org/): A linting tool for JavaScript and JSX, which helps to find and fix problems in the code.
- [SonarLint](https://marketplace.visualstudio.com/items?itemName=SonarSource.sonarlint-vscode): Linter to detect & fix coding issues locally in JS/TS, Python, PHP, Java, C, C++, C#, Go, IaC. Use with SonarQube & SonarCloud for optimal team performance.
- [CommitLint](https://commitlint.js.org/): A tool to ensure commit messages follow a standard format.
- [Commitizen](https://commitizen-tools.github.io/commitizen/): Facilitates the creation of standardized commit messages, useful for collaborative projects.
- [Conventional Commits](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/git-workflow/conventional-commits): A specification for adding human and machine readable meaning to commit messages
- [Jest](https://jestjs.io/): A testing framework for JavaScript, focused on simplicity and support for large web applications.
- [Testing Library](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/frontend-testing): The Testing Library family of libraries is a very light-weight solution for testing without all the implementation details.
- [Husky](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/tools/git-hooks): Allows creating custom Git hooks to improve the quality of commits.
- [Storybook](https://storybook.js.org/): A tool for building UI components and pages in isolation, useful for component development and documentation.
- [DevContainers](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/tools/dev-containers): Part of Visual Studio Code, it allows creating consistent development environments using containers.

### Downloading latest release (fallback method)

This is the fallback option. Just go to [releases page](https://github.com/dualboot-partners/dbp-seed-nextjs/releases) and download the latest.

Extra steps with this approach:

#### 1. Run `pnpm install` to install all needed packages

#### 2. Get a clean git history

```bash
rm -rf .git
git init
git add .
git commit -am 'initial commit'
```

---

## Running the app

### Running dev server

```bash
# Standard development server
pnpm dev

# Development server with Turbopack (faster)
pnpm dev --turbopack
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for production

```bash
# Standard build
pnpm build

# Build with Turbopack (faster)
pnpm build --turbopack
```

### Component Development

```bash
# Run Storybook for component development
pnpm storybook

# Build Storybook for deployment
pnpm build-storybook
```

# Documentation

## Tech Stack

- React 19 over [Next.js 15.5.9](https://nextjs.org/) with Turbopack support
- State Management: React built-in state (useState, useReducer, Context API)
- Styles: [Tailwind CSS 4](https://tailwindcss.com/)
- Internationalization: [react-i18next](https://react.i18next.com/) with Next.js routing
- Unit testing: [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), [Jest](https://jestjs.io/)
- Code Quality: [Prettier](https://prettier.io/), [husky](https://www.npmjs.com/package/husky), [lint-staged](https://github.com/okonet/lint-staged), [ESLint 9](https://eslint.org/)
- Component Development: [Storybook 10](https://storybook.js.org/)
- Other:
  - [pnpm](https://pnpm.io/)
  - TypeScript 5.7

### Modern Features & Performance

- **Turbopack**: Fast development and production builds with `--turbopack` flag
- **React 19**: Latest React features including improved concurrent rendering
- **Next.js 15.5.9**: Latest stable version with enhanced performance and developer experience
- **Storybook 10**: Component development and documentation with improved Next.js integration
- **ESLint 9**: Modern linting with flat config support
- **TailwindCSS 4**: Latest version with improved performance and new features

---

## Code quality tools

- prettier
- eslint
- git hooks

#### Git pre-commit hook

Before every commit we run prettier to ensure correct code style and eslint to check for syntax errors or improvements. If there's an error the commit will not go through. If for any reason you need to cheat and force the commit without doing this checks, you can always pass the flag "--no-verify" to the git commit command. (This will void your warranty!)

#### Git pre-push hook

Before every commit we run the build to ensure nothing would break. This way we avoid loosing time on CI pipelines when we know the build is going to fail.

## Next.js Documentation

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

## Git workflow

### Branches

[In details](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/git-workflow)

- `develop` branch contains the latest stable version. Consider it as the next release branch.
- `main` branch latest release version. It's the version deployed on [production](https://app.example.com/) at the moment.
- `qa` branch contains all code for testing. It's the version deployed on [qa](https://qa.example.com/) at the moment.

### Working on feature

1.  Checkout to `develop` branch:

        git checkout develop

2.  Pull the most recent changes:

        git pull --rebase

3.  Start a new feature branch. Use issue id in the branch name.

        git checkout -b feature/1_example_feature

4.  Make changes you need for the feature.

5.  Commit and push:

        git add .
        git commit -m 'feat: my example changes #1'
        git push origin HEAD

    > Do not forget task id in the commit description

6.  Create new PR to `develop`.

7.  Merge your feature to `qa` branch and move the issue to QA column on board.

        git checkout qa
        git pull --rebase
        git merge --no-ff feature/example_feature_30
        git push origin HEAD

8.  Once the feature is ready let the team know in the Slack channel.

---

## Changelog

### [Version 15.4.0] - 2025-12-18

**By:** santiago.camelo@dualbootpartners.com

#### 🔒 Security

- **Fixed**: Upgraded `react` and `react-dom` from `19.0.0` to `19.0.3` to patch critical vulnerabilities:
  - CVE-2025-55182 (Critical): Remote Code Execution in React Server Components
  - CVE-2025-55184 (High): Denial of Service vulnerability
  - CVE-2025-67779 (High): Denial of Service vulnerability
  - CVE-2025-55183 (Medium): Source Code Exposure vulnerability
- **Fixed**: Upgraded `next` from `15.5.4` to `15.5.9` to patch CVE-2025-66478 and related vulnerabilities
- **Updated**: Aligned `@next/eslint-plugin-next` and `eslint-config-next` to `15.5.9` for compatibility

#### 🧪 Testing

- **Improved**: Updated Jest coverage thresholds to `80%` across all metrics (`branches`, `functions`, `lines`, `statements`)

### [Version 15.3.0] - 2025-09-25

**By:** santiago.camelo@dualbootpartners.com

#### 🚀 Features

- **Added**: Turbopack support for production builds (`pnpm build --turbopack`)
- **Updated**: Upgraded Next.js to `15.5.4` with enhanced performance and developer experience

#### 🛠️ Improvements

- **Updated**: Storybook packages to latest `next` channel for improved Next.js 15 compatibility
- **Updated**: `@chromatic-com/storybook` to `^5.0.0-next.1`
- **Updated**: `i18next` to `^25.4.1`
