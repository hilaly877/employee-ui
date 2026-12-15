/**
 * Represents a single employee record in the application.
 * Used across components and sample data to enforce consistent typing.
 */
export interface Employee {
  /** Unique numeric identifier for the employee */
  id: number;
  /** Employee's given name */
  firstname: string;
  /** Employee's family name */
  lastname: string;
  /** Work email address */
  email: string;
  /** Department the employee belongs to (e.g., "Nursing", "Pharmacy") */
  department: string;
}

