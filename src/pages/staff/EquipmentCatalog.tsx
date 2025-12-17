import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Equipment } from '../../types';
import {
    Grid,
    Card,
    CardMedia,
    CardContent,
    Typography,
    CardActions,
    Button,
    Container,
    Chip
} from '@mui/material';
import { useNavigate } from 'react-router';

export default function EquipmentCatalog() {
    const [equipment, setEquipment] = useState<Equipment[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.getEquipment().then(setEquipment);
    }, []);

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>Equipment Catalog</Typography>
            <Grid container spacing={3}>
                {equipment.map((item) => (
                    <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardMedia
                                component="img"
                                height="140"
                                image={item.imageUrl}
                                alt={item.name}
                            />
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography gutterBottom variant="h5" component="h2">
                                    {item.name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {item.description}
                                </Typography>
                                <Chip
                                    label={item.status}
                                    color={item.status === 'AVAILABLE' ? 'success' : 'warning'}
                                    size="small"
                                />
                            </CardContent>
                            <CardActions>
                                <Button
                                    size="small"
                                    variant="contained"
                                    disabled={item.status !== 'AVAILABLE'}
                                    onClick={() => navigate(`/requisitions/new?equipmentId=${item.id}`)}
                                >
                                    Request
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
