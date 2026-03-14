# Project Structure

## File Organization

```
productivity-dashboard/
├── index.html           # Main HTML file (single page application)
├── css/
│   └── styles.css      # All styling in one file
├── js/
│   └── app.js          # All JavaScript logic in one file
└── tests/              # Test files (if configured)
    ├── greeting.test.js
    ├── timer.test.js
    ├── tasks.test.js
    ├── links.test.js
    ├── storage.test.js
    └── properties/     # Property-based tests
        ├── greeting.properties.test.js
        ├── timer.properties.test.js
        ├── tasks.properties.test.js
        └── links.properties.test.js
```

## Architecture Pattern

**Component-based with module pattern:**

Each feature is implemented as an independent module in `app.js`:
- `GreetingDisplay`: Time, date, and greeting
- `FocusTimer`: 25-minute countdown timer
- `TaskList`: Task management with CRUD operations
- `QuickLinks`: Link management with CRUD operations
- `Storage`: Utility for Local Storage abstraction

## Component Responsibilities

**Greeting Display Module**
- Updates every second
- Formats time (12-hour with AM/PM)
- Formats date (day of week, month, day)
- Shows contextual greeting (morning/afternoon/evening/night)

**Focus Timer Module**
- 25-minute countdown
- Start, stop, reset controls
- MM:SS display format
- Completion indicator

**Task List Module**
- Create, read, update, delete tasks
- Toggle completion status
- Input validation (non-empty, non-whitespace)
- Persist to Local Storage

**Quick Links Module**
- Create and delete links
- URL validation (must start with http:// or https://)
- Open links in new tabs
- Persist to Local Storage

**Storage Utility**
- Abstracts Local Storage API
- Handles JSON serialization/deserialization
- Error handling for storage failures
- Storage keys: `productivity-dashboard-tasks`, `productivity-dashboard-links`

## Data Models

**Task:**
```javascript
{
  id: string,           // UUID
  text: string,         // 1-500 characters
  completed: boolean,
  createdAt: number,    // Unix timestamp
  updatedAt: number     // Unix timestamp
}
```

**Link:**
```javascript
{
  id: string,      // UUID
  name: string,    // 1-50 characters
  url: string,     // Valid URL with protocol
  createdAt: number
}
```

## Coding Conventions

- Use module pattern for encapsulation
- Each component exposes a public interface with `init()` method
- Validate all user inputs before processing
- Handle storage errors gracefully (fallback to in-memory)
- Use semantic HTML and accessible markup
- Keep functions focused and single-purpose
- Use descriptive variable and function names
