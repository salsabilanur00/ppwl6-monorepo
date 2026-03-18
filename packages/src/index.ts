export type ApiResponse<T> = {
  data: T
  message: string
}

export type HealthCheck = {
  status: string
}

export interface User {
  id: number
  name: string | null
  email: string 
}