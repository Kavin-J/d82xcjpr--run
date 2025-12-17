import { Equipment, Requisition, User } from '../types';

export const MOCK_USERS: User[] = [
    {
        id: 'u1',
        name: 'Somchai Staff',
        email: 'staff@hospital.com',
        role: 'STAFF',
        avatar: 'https://i.pravatar.cc/150?u=u1',
    },
    {
        id: 'u2',
        name: 'Maneerat Manager',
        email: 'manager@hospital.com',
        role: 'MANAGER',
        avatar: 'https://i.pravatar.cc/150?u=u2',
    },
    {
        id: 'u3',
        name: 'Admin Arkom',
        email: 'admin@hospital.com',
        role: 'ADMIN',
        avatar: 'https://i.pravatar.cc/150?u=u3',
    },
];

export const MOCK_EQUIPMENT: Equipment[] = [
    {
        id: 'e1',
        name: 'Digital Thermometer',
        description: 'High precision digital thermometer',
        status: 'AVAILABLE',
        stock: 50,
        category: 'Diagnostic',
        imageUrl: 'https://placehold.co/200x200?text=Thermometer',
    },
    {
        id: 'e2',
        name: 'Wheelchair',
        description: 'Standard foldable wheelchair',
        status: 'AVAILABLE',
        stock: 10,
        category: 'Mobility',
        imageUrl: 'https://placehold.co/200x200?text=Wheelchair',
    },
    {
        id: 'e3',
        name: 'Blood Pressure Monitor',
        description: 'Automated BP monitor',
        status: 'MAINTENANCE',
        stock: 0,
        category: 'Diagnostic',
        imageUrl: 'https://placehold.co/200x200?text=BP+Monitor',
    },
];

export const MOCK_REQUISITIONS: Requisition[] = [
    {
        id: 'r1',
        requesterId: 'u1',
        requesterName: 'Somchai Staff',
        status: 'PENDING',
        items: [
            { equipmentId: 'e1', equipmentName: 'Digital Thermometer', quantity: 2 },
        ],
        reason: 'For Ward A',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // yesterday
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: 'r2',
        requesterId: 'u1',
        requesterName: 'Somchai Staff',
        status: 'APPROVED',
        items: [
            { equipmentId: 'e2', equipmentName: 'Wheelchair', quantity: 1 },
        ],
        reason: 'Patient transfer',
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 100000000).toISOString(),
        approverId: 'u2',
    },
];
