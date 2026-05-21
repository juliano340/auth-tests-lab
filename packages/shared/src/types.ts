export interface UserDTO {
  id: number
  name: string
  email: string
  createdAt: string
}

export interface RegisterInput {
  name: string
  email: string
  password: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: UserDTO
}

export interface ApiError {
  message: string
}
