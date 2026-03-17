 export interface Department {
  id: number
  departmentName: string
  additionalInformation: string
  isActive: boolean
}

export interface CreateDepartmentDto {
  departmentName: string
  additionalInformation: string
  isActive: boolean
}