# Employee Management Dashboard

A client-side employee management web application built with HTML, CSS, JavaScript, and jQuery.

## Screenshot
<img width="1362" height="674" alt="image" src="https://github.com/user-attachments/assets/7658fe42-30f2-49c0-9722-610acbc0a6fe" />


## Features

- **Add Employees** — Fill in the form with name, email, department, salary, and joining date
- **View Employees** — All employees displayed in a paginated, sortable DataTable
- **Delete Employees** — Click Delete on any row; a confirmation popup appears before removing
- **Dashboard Stats** — Live counts for total employees, total salary, average salary, and active departments
- **Recent Activities** — Tracks the last 5 add/delete actions with timestamps
- **Persistent Storage** — All data is saved to `localStorage` and survives page refreshes

## Technologies Used

| Technology | Usage |
|---|---|
| HTML5 | Page structure and layout |
| CSS3 + Bootstrap 5 | Responsive design and styling |
| JavaScript (ES6+) | Application logic |
| jQuery 3.7 | DOM manipulation, event handling |
| jQuery UI | Date picker for the joining date field |
| DataTables 2.x | Paginated and sortable employee table |

## Project Structure
├── index.html # Main page — dashboard, form, table, popups
├── style.css # Custom styles (card icons, popup overlay, etc.)
└── app.js # All application logic


## How It Works

1. On page load, employees and activities are read from `localStorage` and rendered into the DataTable
2. Submitting the **Add New Employee** form pushes the new record into the array, saves it, and re-renders the table and stats
3. Clicking **Delete** on a row sets the target employee ID and shows the confirmation popup
4. Confirming the deletion removes the employee from the array, updates `localStorage`, and refreshes all views
5. The **Recent Activities** list shows the last 5 add/delete events with name, department, and timestamp
6. Dashboard stat cards (Total Employees, Total Salary, Average Salary, Departments) update automatically after every change

## Running the App

Open `index.html` in any modern browser. No server, build step, or dependencies to install — all libraries are loaded from CDN.
