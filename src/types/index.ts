

export type EquipmentStatus = 'AVAILABLE' | 'OUT_OF_STOCK' | 'MAINTENANCE';

export interface Equipment {
    id: string;
    name: string;
    description: string;
    imageUrl?: string;
    status: EquipmentStatus;
    stock: number;
    category: string;
}

export type RequisitionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface RequisitionItem {
    equipmentId: string;
    equipmentName: string; // denormalized for easier display
    quantity: number;
}

export interface Requisition {
    id: string;
    requesterId: string;
    requesterName: string;
    status: RequisitionStatus;
    items: RequisitionItem[];
    reason: string;
    createdAt: string; // ISO Date
    updatedAt: string; // ISO Date
    approverId?: string;
    rejectionReason?: string;
}
