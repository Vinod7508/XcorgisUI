import http from './http'
import type { CreateDepartmentDto } from '@/interfaces/department'

export const getAllDepartments = () =>
  http.get('/department')

export const getDepartmentById = (id: number) =>
  http.get(`/department/${id}`)

export const getProductsByDepartment = (id: number) =>
  http.get(`/department/${id}/products`)

export const createDepartment = (data: CreateDepartmentDto) =>
  http.post('/department', data)

export const updateDepartment = (id: number, data: CreateDepartmentDto) =>
  http.put(`/department/${id}`, data)

export const deleteDepartment = (id: number) =>
  http.delete(`/department/${id}`)