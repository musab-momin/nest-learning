import type { User } from "../users/users-types.js";

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
  }
}


export interface RefreshToken {
    id: string,
    family_id: string,
    user_id: string,
    created_at: Date,
    expires_at: Date,
    used_at: Date,
    family_expires_at: Date,
    revoked: Boolean,
    claims: unknown | null
}