# Task 3 - Interactive UI with JavaScript (DOM Manipulation)

This project fulfills the EduTech internship Task 3 requirements:
- JavaScript ES6+ based DOM manipulation
- Interactive click events
- Dynamic UI updates using a mock user dataset
- Functional and responsive frontend

## Project Files
- `index.html` - UI structure
- `styles.css` - modern responsive styling
- `script.js` - JavaScript logic (events + DOM updates)
- `users.json` - mock user dataset
- Screenshot images (`.png`) - UI proof for submission

## Features Implemented
1. User list rendering from `users.json`
2. Search users by name, role, or city
3. Filter users by status (All/Active/Inactive/Pending)
4. Sort users by name (A-Z / Z-A)
5. Toggle between card and list view
6. Select user to display full details panel
7. Remove user from list
8. Add random user dynamically
9. Live summary metrics:
   - Total users
   - Active users
   - Visible users after filters
10. Empty state message when no result matches

## How to Run
Because `script.js` fetches `users.json`, run this via a local server:

### Option 1: VS Code Live Server
1. Install Live Server extension
2. Right click `index.html`
3. Click **Open with Live Server**

### Option 2: Python HTTP Server
```bash
cd "c:\Users\santh\Desktop\Edu Tech\Task 3"
python -m http.server 5500
```
Open:
- http://localhost:5500

## Interview Answers (Task Context)
### 1) What is the DOM?
DOM (Document Object Model) is a tree-like programming interface for HTML documents. JavaScript uses it to read, modify, create, and delete elements dynamically.

### 2) `let` vs `const`?
- `let` allows reassignment of a variable.
- `const` does not allow reassignment after initialization.
- Both are block-scoped.

## Submission Checklist
- [x] JavaScript script completed
- [x] Functional interactive UI completed
- [x] Mock dataset included
- [x] Screenshots added
- [ ] Push to new GitHub repository
- [ ] Submit repo link in form: https://forms.gle/pZfwGEFHSGRbmPmq8

## Screenshots Included
- `image.png`
- `image copy.png`
- `image copy 2.png`
- `image copy 3.png`
- `image copy 4.png`
- `image copy 5.png`
