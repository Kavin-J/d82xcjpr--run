import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Requisition } from '../../types';
import { useAppSelector } from '../../app/hooks';
import {
    DataGrid,
    GridColDef,
} from '@mui/x-data-grid';
import { Container, Typography, Paper, Chip } from '@mui/material';

const columns: GridColDef[] = [
    { field: 'createdAt', headerName: 'Date', width: 150, valueFormatter: (params) => new Date(params as string).toLocaleDateString() },
    { field: 'items', headerName: 'Items', flex: 1, valueGetter: (params, row) => row.items.map((i: any) => `${i.equipmentName} (x${i.quantity})`).join(', ') },
    { field: 'reason', headerName: 'Reason', flex: 1 },
    {
        field: 'status',
        headerName: 'Status',
        width: 120,
        renderCell: (params) => {
            const status = params.value;
            const color = status === 'APPROVED' ? 'success' : status === 'REJECTED' ? 'error' : 'warning';
            return <Chip label={status} color={color} size="small" />;
        }
    },
];

export default function RequisitionHistory() {
    const user = useAppSelector((state) => state.auth.user);
    const [rows, setRows] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            api.getRequisitions(user.role, user.id).then(setRows).finally(() => setLoading(false));
        }
    }, [user]);

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>My Requisitions</Typography>
            <Paper sx={{ width: '100%' }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    loading={loading}
                    autoHeight
                    initialState={{
                        pagination: { paginationModel: { pageSize: 10 } },
                    }}
                />
            </Paper>
        </Container>
    );
}
