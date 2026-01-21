# ListView Practice Tasks

This project contains a series of tasks to practice building a React ListView component with various features.

## Tasks Overview

### Task 1: Create a Simple List Display Component
Create a React component named `ListView` to display a set of data items.

Initial data structure:
```jsx
const items = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Orange' },
  { id: 4, name: 'Mango' },
];
```

### Task 2: Add Styles to the ListView Component

**List Style Requirements:**

1. **Default State:**
   - Background color: white
   - Text color: black
   - Padding: 8px for list items

2. **Hover State:**
   - Background color: light gray (#f0f0f0)
   - Cursor: pointer

3. **List Appearance:**
   - Spacing between items: 4px
   - Remove default list bullets

### Task 3: Add Search/Filter Functionality
Users can input text to filter and display list items. The filtering condition is that the item's name contains the entered text (case-insensitive).

Add an input field:
```jsx
<input type="text" placeholder="Search..." />
```

### Task 4: Add Sorting Functionality
- Add sorting functionality to allow users to sort list items alphabetically (ascending or descending)
- Provide a dropdown or buttons to toggle the sorting order

### Task 5: Implement Debouncing for Search Input
- Implement debouncing for the search input to avoid multiple filtering operations
- Debounce delay: 300ms

### Task 6: Add Loading State and Asynchronous Data Fetching
- Add a loading state to display a "Loading..." message while fetching data
- Simulate data fetching with `setTimeout` to introduce a delay

### Task 7: Add Pagination
- Implement pagination to display a large number of items
- Only a certain number of items should be displayed at once
- Add navigation controls

### Task 8: Error Handling and Empty States
- Add error handling to simulate an error scenario (e.g., network failure)
- Display a message when no results match the search criteria

## Setup

1. Install dependencies (you'll need to add React and related packages)
2. Run the development server: `npm run dev`
3. Start implementing the tasks in `src/ListView.tsx`

## Notes

- Start with Task 1 and work your way through each task sequentially
- Each task builds upon the previous ones
- Refer to the task descriptions in `src/ListView.tsx` for detailed requirements
