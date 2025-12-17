import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api } from '../../services/api';
import { Equipment } from '../../types';
import { useAppSelector } from '../../app/hooks';
import { useNavigate, useSearchParams } from 'react-router';
import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    MenuItem,
    IconButton,
    Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const requisitionSchema = z.object({
    reason: z.string().min(5, 'Reason is required'),
    items: z.array(z.object({
        equipmentId: z.string().min(1, 'Select equipment'),
        quantity: z.number().min(1, 'Quantity must be at least 1')
    })).min(1, 'Add at least one item')
});

type RequisitionFormValues = z.infer<typeof requisitionSchema>;

export default function RequisitionForm() {
    const user = useAppSelector((state) => state.auth.user);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preSelectedId = searchParams.get('equipmentId');

    const [equipmentList, setEquipmentList] = React.useState<Equipment[]>([]);
    const [error, setError] = React.useState<string | null>(null);

    const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<RequisitionFormValues>({
        resolver: zodResolver(requisitionSchema),
        defaultValues: {
            reason: '',
            items: [{ equipmentId: preSelectedId || '', quantity: 1 }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items'
    });

    useEffect(() => {
        api.getEquipment().then(setEquipmentList);
    }, []);

    const onSubmit = async (data: RequisitionFormValues) => {
        if (!user) return;
        try {
            const itemsWithNames = data.items.map(item => {
                const eq = equipmentList.find(e => e.id === item.equipmentId);
                return {
                    ...item,
                    equipmentName: eq?.name || 'Unknown'
                };
            });

            await api.createRequisition({
                requesterId: user.id,
                requesterName: user.name,
                reason: data.reason,
                items: itemsWithNames
            });
            navigate('/requisitions/history');
        } catch (err) {
            setError('Failed to submit requisition');
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>New Requisition</Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper sx={{ p: 3 }} component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
                    label="Reason for Request"
                    fullWidth
                    multiline
                    rows={3}
                    sx={{ mb: 3 }}
                    {...register('reason')}
                    error={!!errors.reason}
                    helperText={errors.reason?.message}
                />

                <Typography variant="h6" gutterBottom>Items</Typography>

                {fields.map((field, index) => (
                    <Box key={field.id} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'start' }}>
                        <TextField
                            select
                            label="Equipment"
                            fullWidth
                            defaultValue="" // Add default value to avoid uncontrolled/controlled warning
                            {...register(`items.${index}.equipmentId` as const)}
                            error={!!errors.items?.[index]?.equipmentId}
                        >
                            {equipmentList.map((eq) => (
                                <MenuItem key={eq.id} value={eq.id} disabled={eq.status !== 'AVAILABLE'}>
                                    {eq.name} ({eq.stock} in stock)
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            type="number"
                            label="Qty"
                            sx={{ width: 100 }}
                            {...register(`items.${index}.quantity` as const, { valueAsNumber: true })}
                            error={!!errors.items?.[index]?.quantity}
                        />

                        <IconButton color="error" onClick={() => remove(index)} disabled={fields.length === 1}>
                            <DeleteIcon />
                        </IconButton>
                    </Box>
                ))}

                <Button startIcon={<AddIcon />} onClick={() => append({ equipmentId: '', quantity: 1 })} sx={{ mb: 3 }}>
                    Add Item
                </Button>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                    <Button onClick={() => navigate(-1)}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={isSubmitting}>
                        Submit Request
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
