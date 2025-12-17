import { Equipment, Requisition, User, Role } from '../types';
import { MOCK_EQUIPMENT, MOCK_REQUISITIONS, MOCK_USERS } from './mockData';

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class MockApiService {
    private users: User[] = [...MOCK_USERS];
    private equipment: Equipment[] = [...MOCK_EQUIPMENT];
    private requisitions: Requisition[] = [...MOCK_REQUISITIONS];

    // Auth
    async login(email: string): Promise<User | null> {
        await delay(500);
        const user = this.users.find((u) => u.email === email);
        return user || null;
    }

    // Equipment
    async getEquipment(): Promise<Equipment[]> {
        await delay(500);
        return [...this.equipment];
    }

    async getEquipmentById(id: string): Promise<Equipment | undefined> {
        await delay(300);
        return this.equipment.find((e) => e.id === id);
    }

    async createEquipment(data: Omit<Equipment, 'id'>): Promise<Equipment> {
        await delay(500);
        const newEquipment: Equipment = { ...data, id: `e${Date.now()}` };
        this.equipment.push(newEquipment);
        return newEquipment;
    }

    async updateEquipment(id: string, data: Partial<Equipment>): Promise<Equipment> {
        await delay(500);
        const index = this.equipment.findIndex((e) => e.id === id);
        if (index === -1) throw new Error('Equipment not found');
        this.equipment[index] = { ...this.equipment[index], ...data };
        return this.equipment[index];
    }

    async deleteEquipment(id: string): Promise<void> {
        await delay(500);
        this.equipment = this.equipment.filter((e) => e.id !== id);
    }

    // Requisitions
    async getRequisitions(role: Role, userId: string): Promise<Requisition[]> {
        await delay(500);
        if (role === 'ADMIN' || role === 'MANAGER') {
            return [...this.requisitions];
        }
        return this.requisitions.filter((r) => r.requesterId === userId);
    }

    async createRequisition(data: Omit<Requisition, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Requisition> {
        await delay(500);
        const newRequisition: Requisition = {
            ...data,
            id: `r${Date.now()}`,
            status: 'PENDING',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        this.requisitions.push(newRequisition);
        return newRequisition;
    }

    async updateRequisitionStatus(id: string, status: 'APPROVED' | 'REJECTED', approverId: string, rejectionReason?: string): Promise<Requisition> {
        await delay(500);
        const index = this.requisitions.findIndex((r) => r.id === id);
        if (index === -1) throw new Error('Requisition not found');

        this.requisitions[index] = {
            ...this.requisitions[index],
            status,
            approverId,
            rejectionReason,
            updatedAt: new Date().toISOString(),
        };
        return this.requisitions[index];
    }

    // User Management (Admin)
    async getUsers(): Promise<User[]> {
        await delay(500);
        return [...this.users];
    }
}

export const api = new MockApiService();
