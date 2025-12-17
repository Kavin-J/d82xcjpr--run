export type Role = 'STAFF' | 'MANAGER' | 'ADMIN';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    avatar?: string;
    token?: string;
}