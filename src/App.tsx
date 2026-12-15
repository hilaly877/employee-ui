import React, { useState } from "react";

import AlertBox from "./components/AlertBox";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import ListGroup from "./components/ListGroup";

import {
  ALL_DEPARTMENTS,
  departments,
  initialEmployees,
} from "./data/employees";

import type { Employee } from "./types/Employee";

/**
 * Root application component.
 * Manages the employee list, active department filter, and deletion alert banner.
 */
const App: React.FC = () => {
  // 1. Store the list of employees in state so deleting a row updates the UI
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  // 2. Track which department is currently selected in the sidebar
  const [department, setDepartment] = useState<string>(ALL_DEPARTMENTS);

  // 3. Store the name of the most recently removed employee to show in an alert (null = hidden)
  const [message, setMessage] = useState<string | null>(null);

  // 4. Filter employees based on the selected department (computed on each render)
  const visibleEmployees =
    department === ALL_DEPARTMENTS
      ? employees
      : employees.filter((e) => e.department === department);

  // 5. Remove an employee by ID and display a confirmation alert with their name
  const handleDelete = (id: number) => {
    const removed = employees.find((e) => e.id === id);

    // Use the functional state update (prev => ...) to safely filter out the deleted employee
    setEmployees((prev) => prev.filter((e) => e.id !== id));

    if (removed) {
      setMessage(`${removed.firstname} ${removed.lastname}`);
    }
  };

  // 6. Render the navigation bar, optional alert, department sidebar, and employee table
  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            Kelaniya Care | Employee Management
          </span>
        </div>
      </nav>

      <div className="container mt-4">
        {/* Only render AlertBox when message is not null */}
        {message && (
          <AlertBox type="warning" onClose={() => setMessage(null)}>
            <strong>Employee removed:</strong> {message}
          </AlertBox>
        )}

        <div className="row">
          {/* Left column: clickable department filter list */}
          <div className="col-md-3 mb-3">
            <ListGroup
              heading="Departments"
              items={[ALL_DEPARTMENTS, ...departments]}
              initialIndex={0}
              onItemClick={setDepartment}
            />
          </div>

          {/* Right column: filtered employee table */}
          <div className="col-md-9">
            <ListEmployeeComponent
              employees={visibleEmployees}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
