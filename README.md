# Kelaniya Care — Employee Management UI

A React + TypeScript web application for browsing, filtering, and managing employee records across hospital departments, styled with Bootstrap 5 and bundled with Vite.

## Features

- **Department Filtering**: Filter the employee directory by department (`All departments`, `Administration`, `Nursing`, `Pharmacy`, `Laboratory`, `IT Services`) using an interactive sidebar list with active-state highlighting.
- **Employee Directory Table**: View employee ID, first name, last name, email, and department in a responsive Bootstrap table with a live employee count badge and row-selection highlighting.
- **Employee Removal & Alerts**: Delete employees from the in-memory list and display a dismissible warning alert confirming the removed employee's name.
- **Empty State Handling**: Displays a contextual message when a selected department has no matching employees.

## Tech Stack

- **Framework**: React 19 (`react`, `react-dom`)
- **Language**: TypeScript
- **Build Tool**: Vite 8 (`@vitejs/plugin-react`)
- **Styling**: Bootstrap 5.3
- **Linting**: Oxlint

## Project Structure

```text
employee-ui/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AlertBox.tsx               # Dismissible Bootstrap alert component
│   │   ├── ListEmployeeComponent.tsx  # Employee table with selection & delete actions
│   │   └── ListGroup.tsx              # Reusable selectable list group for departments
│   ├── data/
│   │   └── employees.ts               # Department list & initial in-memory employee data
│   ├── types/
│   │   └── Employee.ts                # Employee TypeScript interface
│   ├── App.css
│   ├── App.tsx                        # Main application layout and state management
│   ├── index.css
│   └── main.tsx                       # App entry point & Bootstrap CSS/JS imports
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement (HMR). |
| `npm run build` | Runs TypeScript project build (`tsc -b`) and bundles the app for production (`vite build`). |
| `npm run lint` | Runs `oxlint` across the project. |
| `npm run preview` | Previews the production build locally via `vite preview`. |

## Components & Data Model

- **`Employee` (`src/types/Employee.ts`)**: Defines `{ id, firstname, lastname, email, department }`.
- **`ListGroup` (`src/components/ListGroup.tsx`)**: Renders a titled list of items with optional `initialIndex` selection and `onItemClick` callback.
- **`ListEmployeeComponent` (`src/components/ListEmployeeComponent.tsx`)**: Renders the filtered `Employee[]` table, tracks the highlighted row, and delegates deletion via `onDelete(id)`.
- **`AlertBox` (`src/components/AlertBox.tsx`)**: Renders a dismissible Bootstrap alert (`success` | `warning` | `danger` | `info`) with an `onClose` handler.
