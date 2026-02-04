# i18n Configuration Guide

This project supports flexible internationalization with three different modes to handle locale routing.

## Configuration Options

Configure your i18n settings directly in `i18nConfig.mjs`:

```javascript
const i18nConfig = {
  locales: ["en", "es"],
  defaultLocale: "en",
  prefixDefault: false, // Set to true for /en/about, false for /about
  singleLocale: false // Set to true for single locale mode
};
```

**Change these values directly in the config file - no environment variables needed!**

## Three Routing Modes

### 1. Multi-Locale with Default Prefix (prefixDefault: true)

```javascript
// i18nConfig.mjs
prefixDefault: true,
singleLocale: false
```

**URLs:**

- `/en/` (home)
- `/en/about`
- `/es/about`

**Behavior:**

- All locales have URL prefixes
- LanguageChanger switches: `/en/about` ↔ `/es/about`
- Clear, explicit locale indication

### 2. Multi-Locale without Default Prefix (prefixDefault: false) - **DEFAULT**

```javascript
// i18nConfig.mjs
prefixDefault: false,
singleLocale: false
```

**URLs:**

- `/` (home in English)
- `/about` (English)
- `/es/about` (Spanish)

**Behavior:**

- Default locale (English) has no prefix
- Non-default locales have prefixes
- LanguageChanger switches: `/about` ↔ `/es/about`
- Clean URLs for primary language

### 3. Single Locale Mode (singleLocale: true)

```javascript
// i18nConfig.mjs
prefixDefault: false, // ignored in single locale mode
singleLocale: true
```

**URLs:**

- `/` (home)
- `/about`
- `/files`

**Behavior:**

- No locale prefixes in URLs
- LanguageChanger is hidden
- Uses default locale internally
- Perfect for English-only apps

## Implementation Details

### App Structure

```
app/
├── layout.tsx          # Root layout (always used)
├── page.tsx           # Root page (single locale mode only)
├── not-found.tsx      # 404 page
└── [locale]/          # Multi-locale pages
    ├── layout.tsx     # Locale-specific layout
    ├── page.tsx       # Locale home page
    └── about/
        └── page.tsx   # Locale-specific pages
```

### Middleware Logic

The middleware (`middleware.mjs`) handles:

1. **Single Locale Mode**: Passes all requests through without modification
2. **Multi-Locale Mode**:
   - Adds locale prefixes when needed
   - Redirects root `/` based on `prefixDefault` setting
   - Handles locale detection and routing

### LanguageChanger Component

Automatically adapts to configuration:

- **Single Locale**: Component doesn't render
- **Multi-Locale**: Shows language selector with proper URL switching logic
- **Cookie Management**: Persists user's language preference

## Usage Examples

### Switching to Single Locale Mode

```javascript
// i18nConfig.mjs
const i18nConfig = {
  locales: ["en", "es"],
  defaultLocale: "en",
  prefixDefault: false,
  singleLocale: true // 👈 Change this
};
```

Your app will serve all content at clean URLs without locale prefixes.

### Forcing Default Locale Prefix

```javascript
// i18nConfig.mjs
const i18nConfig = {
  locales: ["en", "es"],
  defaultLocale: "en",
  prefixDefault: true, // 👈 Change this
  singleLocale: false
};
```

English pages will be served at `/en/about` instead of `/about`.

### Adding New Locales

1. Add to `locales` array in `i18nConfig.mjs`:

```javascript
locales: ["en", "es", "fr"],
```

2. Create translation files:

```
locales/
├── en/common.json
├── es/common.json
└── fr/common.json
```

3. Update LanguageChanger options:

```jsx
<option value="en">English</option>
<option value="es">Spanish</option>
<option value="fr">French</option>
```

## Quick Configuration Examples

### English + Spanish with clean English URLs (default)

```javascript
const i18nConfig = {
  locales: ["en", "es"],
  defaultLocale: "en",
  prefixDefault: false,
  singleLocale: false
};
// URLs: /, /about, /es/, /es/about
```

### English + Spanish with explicit prefixes

```javascript
const i18nConfig = {
  locales: ["en", "es"],
  defaultLocale: "en",
  prefixDefault: true,
  singleLocale: false
};
// URLs: /en/, /en/about, /es/, /es/about
```

### English only

```javascript
const i18nConfig = {
  locales: ["en"],
  defaultLocale: "en",
  prefixDefault: false,
  singleLocale: true
};
// URLs: /, /about (no language switcher)
```

## Troubleshooting

### URLs not working properly

- Check `prefixDefault` setting in `i18nConfig.mjs`
- Verify middleware is running (check matcher pattern)
- Ensure locale pages exist in `app/[locale]/`

### LanguageChanger not switching correctly

- Verify `prefixDefault` matches your URL structure
- Check cookie setting and retrieval
- Test with different pathname patterns

### Single locale mode showing 404s

- Ensure `app/page.tsx` exists for root pages
- Check that `singleLocale: true` is set
- Verify middleware is bypassing locale logic

## Migration Guide

### From Always-Prefixed to Flexible

1. Set `prefixDefault: false` in `i18nConfig.mjs`
2. Test URL switching with LanguageChanger
3. Update any hardcoded internal links

### To Single Locale

1. Set `singleLocale: true` in `i18nConfig.mjs`
2. Create root pages in `app/` directory
3. LanguageChanger will automatically hide

This flexible system allows you to easily switch between routing strategies with simple config changes! 🌍
