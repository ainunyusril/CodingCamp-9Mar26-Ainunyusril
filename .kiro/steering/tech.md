# Technology Stack

## Core Technologies

- **HTML5**: Semantic markup for structure
- **CSS3**: Styling with modern layout techniques
- **Vanilla JavaScript**: No frameworks or build tools
- **Local Storage API**: Client-side data persistence

## Browser Support

Target modern browsers (current stable versions):
- Chrome
- Firefox
- Edge
- Safari

## Development Approach

- **No build process**: Files can be opened directly in browser
- **Module pattern**: JavaScript organized into logical modules
- **Component-based**: Each feature is self-contained
- **Event-driven**: Components communicate through DOM events

## Testing

- **Unit Testing**: Jest or Vitest for specific examples and edge cases
- **Property-Based Testing**: fast-check library for universal correctness
- **Coverage Goals**: >90% line coverage, >85% branch coverage, 100% property coverage

## Common Commands

Since this is a vanilla JavaScript project with no build tools:

- **Development**: Open `index.html` directly in browser or use a simple HTTP server
- **Testing**: `npm test` (if test framework is configured)
- **Property Tests**: `npm run test:properties` (if configured separately)

## Performance Targets

- Initial load: <1 second
- User interactions: <100ms response time
- Timer updates: Every 1 second without jank
