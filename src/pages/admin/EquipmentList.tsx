import * as React from 'react';
import {
    DataGrid,
    GridColDef,
    GridToolbar,
} from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import { api } from '../../services/api';
import { Equipment } from '../../types';

const columns: GridColDef[] = [
    { field: 'name', headerName: 'Name', flex: 1.5, minWidth: 200 },
    { field: 'category', headerName: 'Category', flex: 1, minWidth: 150 },
    { field: 'stock', headerName: 'Stock', width: 100, type: 'number' },
    {
        field: 'status',
        headerName: 'Status',
        width: 150,
        renderCell: (params) => {
            const status = params.value as string;
            let color: 'default' | 'success' | 'error' | 'warning' = 'default';
            if (status === 'AVAILABLE') color = 'success';
            else if (status === 'OUT_OF_STOCK') color = 'error';
            else if (status === 'MAINTENANCE') color = 'warning';
            return <Chip label={status.replace(/_/g, ' ')} color={color} size="small" />;
        },
    },
];

export default function EquipmentList() {
    const [rows, setRows] = React.useState<Equipment[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchEquipment = async () => {
            setLoading(true);
            try {
                const data = await api.getEquipment();
                setRows(data);
            } catch (error) {
                console.error('Failed to fetch equipment', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEquipment();
    }, []);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4">
                    Equipment Management
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Add Equipment
                </Button>
            </Box>
            <Paper sx={{ width: '100%' }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    loading={loading}
                    slots={{ toolbar: GridToolbar }}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 10 } },
                    }}
                    pageSizeOptions={[10, 25, 50]}
                    autoHeight
                />
            </Paper>
        </Container>
    );
}
