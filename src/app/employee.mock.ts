interface Employee {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
  status: string;
}

export const EMPLOYEES: Employee[] = [
  {
    id: 1,
    employeeCode: 'E1',
    firstName: 'Amit',
    lastName: 'Sharma',
    email: 'amit@example.com',
    phone: '9876543210',
    department: 'IT',
    designation: 'Developer',
    salary: 50000,
    joiningDate: '2025-06-10',
    status: 'Active',
  },
  {
    id: 2,
    employeeCode: 'E2',
    firstName: 'Priya',
    lastName: 'Das',
    email: 'priya@example.com',
    phone: '9876543211',
    department: 'HR',
    designation: 'Manager',
    salary: 65000,
    joiningDate: '2024-03-15',
    status: 'Active',
  },
];