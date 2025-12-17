import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Requisition } from '../../types';
import { useAppSelector } from '../../app/hooks';
import {
    DataGrid,
    GridColDef,
    GridActionsCellItem
} from '@mui/x-data-grid';
import { Container, Typography, Paper, Chip, Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export default function RequisitionApproval() {
    const user = useAppSelector((state) => state.auth.user);
    const [rows, setRows] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(true);
    const [rejectDialog, setRejectDialog] = useState<{ open: boolean, id: string | null }>({ open: false, id: null });
    const [rejectReason, setRejectReason] = useState('');

    const fetchRequisitions = () => {
        if (user) {
            setLoading(true);
            api.getRequisitions(user.role, user.id)
                .then(data => setRows(data.filter(r => r.status === 'PENDING')))
                .finally(() => setLoading(false));
        }
    };

    useEffect(() => {
        fetchRequisitions();
    }, [user]);

    const handleApprove = async (id: string) => {
        if (!user) return;
        await api.updateRequisitionStatus(id, 'APPROVED', user.id);
        fetchRequisitions();
    };

    const handleReject = async () => {
        if (!user || !rejectDialog.id) return;
        await api.updateRequisitionStatus(rejectDialog.id, 'REJECTED', user.id, rejectReason);
        setRejectDialog({ open: false, id: null });
        setRejectReason('');
        fetchRequisitions();
    };

    const columns: GridColDef[] = [
        { field: 'requesterName', headerName: 'Requester', width: 150 },
        { field: 'createdAt', headerName: 'Date', width: 120, valueFormatter: (params) => new Date(params as string).toLocaleDateString() },
        { field: 'items', headerName: 'Items', flex: 1, valueGetter: (params, row) => row.items.map((i: any) => `${i.equipmentName} (x${i.quantity})`).join(', ') },
        { field: 'reason', headerName: 'Reason', flex: 1 },
        {
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            width: 100,
            getActions: ({ id }) => [
                <GridActionsCellItem
                    icon={<CheckIcon color="success" />}
                    label="Approve"
                    onClick={() => handleApprove(id as string)}
                />,
                <GridActionsCellItem
                    icon={<CloseIcon color="error" />}
                    label="Reject"
                    onClick={() => setRejectDialog({ open: true, id: id as string })}
                />,
            ],
        },
    ];

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>Pending Approvals</Typography>
            <Paper sx={{ width: '100%' }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    loading={loading}
                    autoHeight
                />
            </Paper>

            <Dialog open={rejectDialog.open} onClose={() => setRejectDialog({ open: false, id: null })}>
                <DialogTitle>Reject Requisition</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Reason for Rejection"
                        fullWidth
                        variant="standard"
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setRejectDialog({ open: false, id: null })}>Cancel</Button>
                    <Button onClick={handleReject} color="error">Reject</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
}
