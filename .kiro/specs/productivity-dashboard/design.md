# Design Document: Productivity Dashboard

## Overview

The Productivity Dashboard is a client-side web application built with vanilla JavaScript, HTML, and CSS. It provides four core productivity components: a greeting display with time/date, a 25-minute focus timer, a task list manager, and a quick links manager. All data is persisted using the browser's Local Storage API, requiring no backend infrastructure.

The application follows a component-based architecture where each feature (greeting, timer, tasks, links) is implemented as an independent module with its own state management and DOM manipulation logic. Components communicate through a simple event-driven pattern and share a common storage utility for persistence.

### Key Design Decisions

1. **Vanilla JavaScript**: No frameworks or build tools to minimize complexity and ensure fast load times
2. **Component Isolation**: Each feature is self-contained with clear boundaries
3. **Local Storage**: Client-side persistence eliminates server dependencies
4. **Single Page Application**: All functionality in one HTML file with dynamic updates
5. **Module Pattern**: JavaScript modules for encapsulation and maintainability

## Architecture

### System Architecture

The application uses a layered architecture:

```
┌─────────────────────────────────────────────────────────┐
│                    index.html (View)                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Greeting │ │  Timer   │ │  Tasks   │ │  Links   │  │
│  │ Display  │ │ Component│ │Component │ │Component │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│              js/app.js (Application Logic)               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Greeting │ │  Timer   │ │  Task    │ │  Link    │  │
│  │  Module  │ │  Module  │ │  Module  │ │  Module  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                          ↕                               │
│              ┌──────────────────────┐                   │
│              │  Storage Utility     │                   │
│              └──────────────────────┘                   │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│              Browser Local Storage API                   │
└─────────────────────────────────────────────────────────┘
```

### File Structure

```
productivity-dashboard/
├── index.html           # Main HTML structure
├── css/
│   └── styles.css      # All styling
└── js/
    └── app.js          # All JavaScript logic
```

### Component Responsibilities

**Greeting Display Module**
- Displays current time in 12-hour format
- Displays current date with day of week
- Shows contextual greeting based on time of day
- Updates time display every second

**Focus Timer Module**
- Manages 25-minute countdown timer
- Handles start, stop, and reset controls
- Updates display every second while running
- Shows completion indicator when timer reaches zero

**Task List Module**
- Creates, reads, updates, and deletes tasks
- Manages task completion status
- Validates task input
- Persists tasks to Local Storage
- Loads tasks on initialization

**Quick Links Module**
- Creates and deletes quick links
- Validates link name and URL
- Opens links in new tabs
- Persists links to Local Storage
- Loads links on initialization

**Storage Utility**
- Provides abstraction over Local Storage API
- Handles JSON serialization/deserialization
- Manages storage keys for different data types

## Components and Interfaces

### Greeting Display Component

**DOM Structure:**
```html
<div id="greeting-section">
  <div id="time-display"></div>
  <div id="date-display"></div>
  <div id="greeting-message"></div>
</div>
```

**Public Interface:**
```javascript
const GreetingDisplay = {
  init(): void
  // Initializes the greeting display and starts time updates
  
  updateDisplay(): void
  // Updates time, date, and greeting message
  
  getGreeting(hour: number): string
  // Returns appropriate greeting based on hour (0-23)
  
  formatTime(date: Date): string
  // Formats time as "HH:MM:SS AM/PM"
  
  formatDate(date: Date): string
  // Formats date as "Day, Month Date"
}
```

### Focus Timer Component

**DOM Structure:**
```html
<div id="timer-section">
  <div id="timer-display">25:00</div>
  <div id="timer-controls">
    <button id="timer-start">Start</button>
    <button id="timer-stop">Stop</button>
    <button id="timer-reset">Reset</button>
  </div>
  <div id="timer-complete" class="hidden">Time's up!</div>
</div>
```

**Public Interface:**
```javascript
const FocusTimer = {
  init(): void
  // Initializes timer with event listeners
  
  start(): void
  // Starts countdown from current remaining time
  
  stop(): void
  // Pauses countdown
  
  reset(): void
  // Resets timer to 25 minutes
  
  tick(): void
  // Decrements timer by 1 second and updates display
  
  formatTime(seconds: number): string
  // Formats seconds as "MM:SS"
  
  showCompletion(): void
  // Displays completion indicator
}
```

**State:**
```javascript
{
  remainingSeconds: number,  // Time remaining in seconds
  isRunning: boolean,        // Whether timer is active
  intervalId: number | null  // setInterval ID for cleanup
}
```

### Task List Component

**DOM Structure:**
```html
<div id="task-section">
  <form id="task-form">
    <input type="text" id="task-input" placeholder="Add a new task...">
    <button type="submit">Add</button>
  </form>
  <ul id="task-list"></ul>
</div>

<!-- Task item template -->
<li class="task-item" data-id="uuid">
  <input type="checkbox" class="task-checkbox">
  <span class="task-text">Task description</span>
  <button class="task-edit">Edit</button>
  <button class="task-delete">Delete</button>
</li>
```

**Public Interface:**
```javascript
const TaskList = {
  init(): void
  // Initializes task list and loads from storage
  
  loadTasks(): void
  // Retrieves tasks from Local Storage and renders
  
  addTask(text: string): void
  // Creates new task and saves to storage
  
  updateTask(id: string, updates: Partial<Task>): void
  // Updates task properties and saves to storage
  
  deleteTask(id: string): void
  // Removes task and saves to storage
  
  toggleComplete(id: string): void
  // Toggles task completion status
  
  renderTasks(): void
  // Renders all tasks to DOM
  
  validateTaskText(text: string): boolean
  // Returns true if text is non-empty and not just whitespace
  
  saveTasks(): void
  // Persists current tasks to Local Storage
}
```

### Quick Links Component

**DOM Structure:**
```html
<div id="links-section">
  <form id="link-form">
    <input type="text" id="link-name" placeholder="Link name">
    <input type="url" id="link-url" placeholder="https://example.com">
    <button type="submit">Add Link</button>
  </form>
  <div id="links-container"></div>
</div>

<!-- Link button template -->
<div class="link-item" data-id="uuid">
  <a href="url" target="_blank" class="link-button">Name</a>
  <button class="link-delete">×</button>
</div>
```

**Public Interface:**
```javascript
const QuickLinks = {
  init(): void
  // Initializes links manager and loads from storage
  
  loadLinks(): void
  // Retrieves links from Local Storage and renders
  
  addLink(name: string, url: string): void
  // Creates new link and saves to storage
  
  deleteLink(id: string): void
  // Removes link and saves to storage
  
  renderLinks(): void
  // Renders all links to DOM
  
  validateUrl(url: string): boolean
  // Returns true if URL is valid format
  
  saveLinks(): void
  // Persists current links to Local Storage
}
```

### Storage Utility

**Public Interface:**
```javascript
const Storage = {
  get(key: string): any | null
  // Retrieves and parses data from Local Storage
  
  set(key: string, value: any): void
  // Serializes and stores data in Local Storage
  
  remove(key: string): void
  // Removes data from Local Storage
  
  clear(): void
  // Clears all Local Storage data
}
```

**Storage Keys:**
- `productivity-dashboard-tasks`: Array of Task objects
- `productivity-dashboard-links`: Array of Link objects

## Data Models

### Task Model

```javascript
{
  id: string,           // UUID v4
  text: string,         // Task description (1-500 characters)
  completed: boolean,   // Completion status
  createdAt: number,    // Unix timestamp (milliseconds)
  updatedAt: number     // Unix timestamp (milliseconds)
}
```

**Constraints:**
- `id`: Must be unique, generated using crypto.randomUUID() or fallback
- `text`: Must be non-empty after trimming, max 500 characters
- `completed`: Defaults to false
- `createdAt`: Set on creation, immutable
- `updatedAt`: Updated on any modification

### Link Model

```javascript
{
  id: string,      // UUID v4
  name: string,    // Display name (1-50 characters)
  url: string,     // Valid URL starting with http:// or https://
  createdAt: number // Unix timestamp (milliseconds)
}
```

**Constraints:**
- `id`: Must be unique, generated using crypto.randomUUID() or fallback
- `name`: Must be non-empty after trimming, max 50 characters
- `url`: Must be valid URL format, must start with http:// or https://
- `createdAt`: Set on creation, immutable

### Timer State Model

```javascript
{
  remainingSeconds: number,  // 0 to 1500 (25 minutes)
  isRunning: boolean,        // Timer active state
  intervalId: number | null  // setInterval reference
}
```

**Constraints:**
- `remainingSeconds`: Integer between 0 and 1500
- `isRunning`: Boolean flag
- `intervalId`: Null when stopped, number when running


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified the following redundancies:
- Properties 4.3, 6.5, 7.3, and 8.4 are redundant because they test rendering/display after operations that already include rendering as part of their implementation
- Properties 6.1, 6.2, and 6.3 can be consolidated into a single property about persistence after any mutation
- Properties 8.1 and 8.2 can be consolidated into a single property about persistence after any mutation
- Properties 2.1-2.4 test the same greeting function with different ranges and can be combined into one comprehensive property

The following properties provide unique validation value:

### Property 1: Time Format Validation

*For any* Date object, the time formatting function should produce a string matching the 12-hour format pattern "HH:MM:SS AM" or "HH:MM:SS PM" where HH is 01-12, MM and SS are 00-59.

**Validates: Requirements 1.1**

### Property 2: Date Format Completeness

*For any* Date object, the date formatting function should produce a string that contains the day of week name, month name, and numeric day.

**Validates: Requirements 1.2**

### Property 3: Greeting Time Ranges

*For any* hour value (0-23), the greeting function should return:
- "Good morning" for hours 5-11
- "Good afternoon" for hours 12-16
- "Good evening" for hours 17-20
- "Good night" for hours 21-23 and 0-4

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

### Property 4: Timer Format Validation

*For any* non-negative integer representing seconds, the timer format function should produce a string in "MM:SS" format where MM is 00-99 and SS is 00-59.

**Validates: Requirements 3.6**

### Property 5: Timer State Transitions

*For any* timer state, the following transitions should hold:
- Starting a stopped timer sets isRunning to true
- Stopping a running timer sets isRunning to false
- Resetting any timer sets remainingSeconds to 1500 (25 minutes)

**Validates: Requirements 3.2, 3.3, 3.4**

### Property 6: Valid Task Creation

*For any* non-empty, non-whitespace string, adding it as a task should result in the task list length increasing by one and the new task appearing in the list with the provided text.

**Validates: Requirements 4.2**

### Property 7: Invalid Task Rejection

*For any* string composed entirely of whitespace characters (spaces, tabs, newlines) or empty string, attempting to add it as a task should be rejected and the task list should remain unchanged.

**Validates: Requirements 4.4**

### Property 8: Task Text Update

*For any* existing task and any valid (non-empty, non-whitespace) new text, updating the task's text should result in the task having the new text value and an updated timestamp.

**Validates: Requirements 5.2**

### Property 9: Task Completion Toggle

*For any* existing task, toggling its completion status should flip the boolean value (true becomes false, false becomes true).

**Validates: Requirements 5.3**

### Property 10: Task Deletion

*For any* task list containing at least one task, deleting a task by ID should result in that task no longer appearing in the list and the list length decreasing by one.

**Validates: Requirements 5.5**

### Property 11: Task Persistence Round-Trip

*For any* array of valid task objects, saving them to Local Storage and then loading them back should produce an equivalent array of tasks with the same IDs, text, completion status, and timestamps.

**Validates: Requirements 6.1, 6.2, 6.3, 6.4**

### Property 12: Valid Link Creation

*For any* non-empty name string and valid URL string (starting with http:// or https://), adding them as a link should result in the links list length increasing by one and the new link appearing in the list with the provided name and URL.

**Validates: Requirements 7.2**

### Property 13: Link Deletion

*For any* links list containing at least one link, deleting a link by ID should result in that link no longer appearing in the list and the list length decreasing by one.

**Validates: Requirements 7.5**

### Property 14: Link Persistence Round-Trip

*For any* array of valid link objects, saving them to Local Storage and then loading them back should produce an equivalent array of links with the same IDs, names, URLs, and timestamps.

**Validates: Requirements 8.1, 8.2, 8.3**

## Error Handling

### Input Validation Errors

**Task Text Validation:**
- Empty strings: Silently reject, do not add task
- Whitespace-only strings: Silently reject, do not add task
- Strings exceeding 500 characters: Truncate to 500 characters
- Invalid characters: Accept all Unicode characters

**Link Validation:**
- Empty name: Silently reject, do not add link
- Empty URL: Silently reject, do not add link
- Invalid URL format: Silently reject, do not add link
- URL without protocol: Prepend "https://" automatically
- Name exceeding 50 characters: Truncate to 50 characters

### Storage Errors

**Local Storage Unavailable:**
- Detect using try-catch around localStorage access
- Fall back to in-memory storage (data lost on page reload)
- Display warning message to user: "Storage unavailable - data will not persist"

**Storage Quota Exceeded:**
- Catch QuotaExceededError when saving
- Display error message: "Storage full - unable to save data"
- Prevent adding new items until space is available

**Corrupted Storage Data:**
- Wrap JSON.parse in try-catch
- If parsing fails, clear corrupted data and start fresh
- Log error to console for debugging

### Timer Errors

**Invalid Timer State:**
- If remainingSeconds becomes negative, reset to 0
- If remainingSeconds exceeds 1500, reset to 1500
- Clear any orphaned intervals on initialization

### DOM Errors

**Missing DOM Elements:**
- Check for element existence before manipulation
- Log error to console if required element is missing
- Gracefully degrade functionality for that component

## Testing Strategy

### Overview

The testing strategy employs a dual approach combining unit tests for specific examples and edge cases with property-based tests for universal correctness guarantees. This ensures both concrete behavior validation and comprehensive input coverage.

### Unit Testing

**Framework:** Jest (or Vitest for faster execution)

**Focus Areas:**
- Specific examples demonstrating correct behavior
- Edge cases (empty inputs, boundary values, zero timer)
- Error conditions (storage failures, invalid data)
- Integration between components and storage utility

**Example Unit Tests:**
- Timer initializes to 25 minutes (example test for requirement 3.1)
- Timer shows completion indicator at zero (edge case for requirement 3.5)
- Storage utility handles JSON parse errors gracefully
- Greeting display shows correct message at midnight boundary
- Task list handles maximum length strings (500 characters)
- Link manager handles URLs with various protocols

**Test Organization:**
```
tests/
├── greeting.test.js      # Greeting display tests
├── timer.test.js         # Focus timer tests
├── tasks.test.js         # Task list tests
├── links.test.js         # Quick links tests
└── storage.test.js       # Storage utility tests
```

### Property-Based Testing

**Framework:** fast-check (JavaScript property-based testing library)

**Configuration:**
- Minimum 100 iterations per property test
- Use appropriate generators for each data type
- Seed random generation for reproducibility

**Property Test Implementation:**

Each correctness property from the design document must be implemented as a property-based test with the following tag format in a comment:

```javascript
// Feature: productivity-dashboard, Property 1: Time Format Validation
fc.assert(
  fc.property(fc.date(), (date) => {
    const formatted = formatTime(date);
    return /^(0[1-9]|1[0-2]):[0-5][0-9]:[0-5][0-9] (AM|PM)$/.test(formatted);
  }),
  { numRuns: 100 }
);
```

**Generators Needed:**
- Random dates for time/date formatting tests
- Random hour values (0-23) for greeting tests
- Random second values (0-10000) for timer formatting tests
- Random non-empty strings for valid task/link creation
- Random whitespace strings for validation tests
- Random task/link arrays for persistence tests
- Random valid URLs for link creation tests

**Property Test Organization:**
```
tests/properties/
├── greeting.properties.test.js
├── timer.properties.test.js
├── tasks.properties.test.js
└── links.properties.test.js
```

### Test Coverage Goals

- Line coverage: >90%
- Branch coverage: >85%
- Function coverage: 100%
- Property coverage: 100% (all 14 properties implemented)

### Testing Workflow

1. Run unit tests during development for fast feedback
2. Run property tests before commits to ensure correctness
3. Run full test suite in CI/CD pipeline
4. Monitor test execution time (target: <10 seconds for full suite)

### Manual Testing

**Browser Compatibility:**
- Test in Chrome, Firefox, Edge, Safari stable versions
- Verify Local Storage persistence across browser restarts
- Check responsive behavior at different viewport sizes

**Accessibility:**
- Keyboard navigation for all interactive elements
- Screen reader compatibility for task and link management
- Color contrast validation using browser dev tools

**Performance:**
- Measure initial load time (target: <1 second)
- Verify smooth timer updates without jank
- Test with large datasets (100+ tasks, 50+ links)
