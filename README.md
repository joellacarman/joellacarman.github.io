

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

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready to deploy.


