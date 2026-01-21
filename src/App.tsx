/**
 * ListView Component - Practice Tasks
 * 
 * Task 1: Create a Simple List Display Component
 * - Display the items array in a list format
 * - Initial data structure:
 *   const items = [
 *     { id: 1, name: 'Apple' },
 *     { id: 2, name: 'Banana' },
 *     { id: 3, name: 'Orange' },
 *     { id: 4, name: 'Mango' },
 *   ];
 * 
 * Task 2: Add Styles to the ListView Component
 * List Style Requirements:
 * 1. Default State:
 *    - Background color: white
 *    - Text color: black
 *    - Padding: 8px
 * 2. Hover State:
 *    - Background color: #f0f0f0
 *    - Cursor: pointer
 * 3. List Appearance:
 *    - Spacing between items: 4px
 *    - Remove default list bullets
 * 
 * Task 3: Add Search/Filter Functionality
 * - Add an input field with placeholder "Search..."
 * - Filter items where name contains the entered text (case-insensitive)
 * 
 * Task 4: Add Sorting Functionality
 * - Allow users to sort items alphabetically (ascending or descending)
 * - Provide a dropdown or buttons to toggle sorting order
 * 
 * Task 5: Implement Debouncing for Search Input
 * - Debounce delay: 300ms
 * - Avoid multiple filtering operations while typing
 * 
 * Task 6: Add Loading State and Asynchronous Data Fetching
 * - Display "Loading..." message while fetching data
 * - Simulate data fetching with setTimeout
 * 
 * Task 7: Add Pagination
 * - Display a limited number of items per page
 * - Add navigation controls for pagination
 * 
 * Task 8: Error Handling and Empty States
 * - Add error handling for simulated error scenarios (e.g., network failure)
 * - Display a message when no results match the search criteria
 */

const items = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Orange' },
  { id: 4, name: 'Mango' },
];

const ListView = () => {
  return (
    <div></div>
  );
};

function App() {
  return (
    <div className="app">
      <h1>ListView Practice</h1>
      <ListView />
    </div>
  )
}

export default App
