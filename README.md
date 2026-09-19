# Portfolio Setup Instructions

## Project Structure

After downloading these files, organize them like this:

```
my-app/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.scss
│   ├── index.scss
│   ├── _variables.scss
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── ArticleView.jsx
│   │   ├── TextGridLayout.jsx
│   │   ├── ImageGridLayout.jsx
│   │   ├── Header.jsx
│   │   ├── SubHeader.jsx
│   │   ├── ScrollableContent.jsx
│   │   ├── Lightbox.jsx
│   │   ├── Lightbox.scss
│   │   ├── Modal.jsx
│   │   └── Modal.scss
│   └── data/
│       └── publications.js
└── node_modules/ (created after npm install)
```

## Setup Steps

1. **Create a new folder for your project:**
   ```bash
   mkdir my-app
   cd my-app
   ```

2. **Copy all the files** you downloaded into the appropriate folders above

3. **Install dependencies (including Sass):**
   ```bash
   npm install
   npm install -D sass
   ```

4. **Start the dev server:**
   ```bash
   npm run dev
   ```

5. **Open your browser** to `http://localhost:5173`

## About the SCSS Setup

This project uses SCSS (Sass) for styling. The structure includes:

- **`_variables.scss`** - Central variables file with:
  - Color variables (header, nav, content backgrounds)
  - Typography scales (font sizes, weights, line heights)
  - Spacing scale (consistent padding/margins)
  - Helpful mixins for flexbox, transitions, and responsive design

- **`App.scss`** - Main layout and component styles
- **`Lightbox.scss`** - Modal/lightbox styling
- **`Modal.scss`** - About/Resume overlay styling
- **`index.scss`** - Global styles

### Customizing Colors

All colors are defined in `_variables.scss`. To change the color scheme, edit:

```scss
$color-header-bg: #EFEEE8;      // Header background
$color-nav-bg: #EFEEE8;         // Nav sidebar background
$color-content-bg: rgba(...);   // Main content area background
$color-text-primary: #333;      // Primary text color
// ... and more
```

### Using Variables in SCSS

Example of using variables in components:

```scss
.my-element {
  color: $color-text-primary;
  padding: $spacing-lg;
  border-radius: $radius-md;
  @include transition(all);
}
```

### Available Mixins

- `@include flex-center` - Center flex container
- `@include flex-between` - Flex with space-between
- `@include flex-column` - Flex column
- `@include transition($property)` - Smooth transition
- `@include respond-to('md')` - Responsive breakpoint

## Customizing Your Portfolio

### Update Publications Data

Edit `src/data/publications.js` to add your own articles and publications:

```javascript
{
  id: 'your-pub-id',
  name: 'Your Publication Name',
  layout: 'text-grid', // or 'image-grid'
  articles: [
    {
      id: 'article1',
      title: 'Your Article Title',
      publicationId: 'your-pub-id',
      content: 'Your article text here...',
      image: 'url-to-your-image.jpg',
      date: '2024-02-06'
    }
  ]
}
```

### Layout Options

- **`text-grid`**: Shows a large image (2 columns) on the left with a text description (1 column) on the right
- **`image-grid`**: Shows 3 columns of thumbnail images that expand into a lightbox when clicked

### Add Typography.com Fonts

In `index.html`, uncomment and update the Typography.com link:

```html
<link rel="stylesheet" type="text/css" href="https://cloud.typography.com/YOUR_PROJECT_ID/YOUR_FONT_ID/css/fonts.css" />
```

Then use the font families in your SCSS or components.

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready to deploy.

## Troubleshooting

If you see any module errors:
1. Make sure all files are in the correct folders
2. Check that component imports use `.jsx` extensions: `import { Nav } from './components/Nav.jsx'`
3. Ensure SCSS is installed: `npm install -D sass`
4. Run `npm install` again and restart the dev server

If SCSS variables aren't loading:
1. Make sure all SCSS files import `_variables.scss` at the top: `@import './_variables.scss';`
2. Restart the dev server
