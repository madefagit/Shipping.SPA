export interface Permission {
    id: number
    employeeId: number
    isGranted: boolean
    grantedDate: string
    expiryDate: Date
    description: string
}
