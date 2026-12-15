import type { Employee } from '../types/Employee';

/** Special filter label used to show employees from every department */
export const ALL_DEPARTMENTS = 'All departments';

/** List of available hospital departments for the sidebar filter */
export const departments: string[] = [
    'Administration',
    'Nursing',
    'Pharmacy',
    'Laboratory',
    'IT Services'
];

/** Initial in-memory list of employees loaded when the app starts */
export const initialEmployees: Employee[] = [
  {
    id: 1,
    firstname: 'Sandip',
    lastname: 'Perera',
    email: 'sandip@kelaniyacare.lk',
    department: 'Administration'
  },
  {
    id: 2,
    firstname: 'Navod',
    lastname: 'Gunasinghe',
    email: 'navod@kelaniyacare.lk',
    department: 'IT Services'
  },
  {
    id: 3,
    firstname: 'Amara',
    lastname: 'Senarath',
    email: 'amara@kelaniyacare.lk',
    department: 'Nursing'
  },
  {
    id: 4,
    firstname: 'Dilini',
    lastname: 'Fernando',
    email: 'dilini@kelaniyacare.lk',
    department: 'Nursing'
  },
  {
    id: 5,
    firstname: 'Ruwan',
    lastname: 'Jayasuriya',
    email: 'ruwan@kelaniyacare.lk',
    department: 'Pharmacy'
  },
  {
    id: 6,
    firstname: 'Tharushi',
    lastname: 'Wickramasinghe',
    email: 'tharushi@kelaniyacare.lk',
    department: 'Laboratory'
  },
  {
    id: 7,
    firstname: 'Kasun',
    lastname: 'Silva',
    email: 'kasun@kelaniyacare.lk',
    department: 'Laboratory'
  },
  {
    id: 8,
    firstname: 'Ishara',
    lastname: 'Rajapaksha',
    email: 'ishara@kelaniyacare.lk',
    department: 'Administration'
  }
];