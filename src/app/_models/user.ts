import { Permission } from "./permission"

export interface User {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  phoneNumber: string
  address: string
  city: string
  postalCode: string
//   adres
  age: number
  position: string
  department: string
  employeeStatus: number
  permissionType: number
  employmentDate: Date
  terminationDate: Date
  createdAt: Date
  permissions: Permission[]
}

