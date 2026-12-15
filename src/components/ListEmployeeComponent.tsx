
import React, { useState } from 'react';
import type { Employee } from '../types/Employee';

// Props accepted by the ListEmployeeComponent
interface ListEmployeeProps {
  /** Array of employees to display in the table */
  employees: Employee[];
  /** Callback invoked with an employee's ID when the Delete button is clicked */
  onDelete: (id: number) => void;
}

/**
 * Displays a Bootstrap table of employees with row selection and delete actions.
 */
const ListEmployeeComponent: React.FC<ListEmployeeProps> = ({
  employees,
  onDelete
}) => {
  // Track which row is currently selected so we can highlight it
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Highlight the clicked table row
  const handleRowClick = (
    event: React.MouseEvent<HTMLTableRowElement>,
    id: number
  ) => {
    console.log(`Employee id: ${id}`, event);
    setSelectedId(id);
  };

  // Handle clicking the Delete button inside a row
  const handleDeleteClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    // Stop the click from bubbling up to the <tr> row's onClick handler
    event.stopPropagation();
    onDelete(id);
  };

  return (
    <div>
      <h3 className="text-primary">
        Employee List{' '}
        {/* Badge showing the number of currently visible employees */}
        <span className="badge bg-secondary">
          {employees.length}
        </span>
      </h3>

      {/* Show a friendly empty-state message when no employees match the filter */}
      {employees.length === 0 ? (
        <p className="text-muted">
          No employees found in this department.
        </p>
      ) : (
        <table className="table table-bordered table-striped table-hover">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                // Apply Bootstrap's "table-primary" highlight to the selected row
                className={
                  selectedId === employee.id ? 'table-primary' : ''
                }
                onClick={(e) => handleRowClick(e, employee.id)}
              >
                <td>{employee.id}</td>
                <td>{employee.firstname}</td>
                <td>{employee.lastname}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>

                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) =>
                      handleDeleteClick(e, employee.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
};

export default ListEmployeeComponent;
