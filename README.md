# Task 3: Interactive UI with JavaScript (DOM Manipulation)

This repository contains the solution for EduTech Full Stack Development Internship - Task 3.

## Objective
Build an interactive frontend using JavaScript ES6+ with DOM manipulation, click handling, and dynamic UI updates based on a mock user list.

## Tech Stack
- HTML5
- CSS3
- JavaScript (ES6+)

## Project Structure
- `index.html`: Application layout and semantic structure
- `styles.css`: Responsive styling and visual design
- `script.js`: DOM logic, event handling, filtering, sorting, and rendering
- `users.json`: Mock user dataset
- `screenshots/`: Output screenshots for submission proof

## Implemented Functionality
1. Render user records dynamically from `users.json`
2. Search by name, role, and city
3. Filter by status: Active, Inactive, Pending, or All
4. Sort users by name in ascending/descending order
5. Toggle list/card view
6. Show full user details on selection
7. Remove users from the list with immediate UI update
8. Add random users dynamically
9. Display live dashboard metrics (total, active, visible)
10. Show empty-state feedback when no result matches

## Run Locally
Because `script.js` loads `users.json`, run the project through a local server.

### Option 1: VS Code Live Server
1. Install the Live Server extension.
2. Open `index.html`.
3. Start Live Server.

### Option 2: Python HTTP Server
```bash
cd "c:\Users\santh\Desktop\Edu Tech\Task 3"
python -m http.server 5500
```

Then open: `http://localhost:5500`

## Interview Notes
### What is the DOM?
The DOM (Document Object Model) is a tree representation of an HTML document that JavaScript can read and modify at runtime.

### Difference between `let` and `const`
- `let`: block-scoped variable that can be reassigned
- `const`: block-scoped variable that cannot be reassigned after initialization

## Submission Evidence
Included screenshots:
- `screenshots/image.png`
- `screenshots/image copy.png`
- `screenshots/image copy 2.png`
- `screenshots/image copy 3.png`
- `screenshots/image copy 4.png`
- `screenshots/image copy 5.png`
