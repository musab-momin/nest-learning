export interface User {
    id: string,
    name: string,
    email: string,
    created_at: Date
}

export interface CreateUser {
    name: string,
    email: string,
    passwordHash: string,
}