import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Requisition, User, Equipment, Role } from '../types';
import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    CircularProgress,
    Button
} from '@mui/material';
import { useNavigate } from 'react-router';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import { useAppSelector } from '../app/hooks';

export default function Dashboard() {
    const { user, isLoading } = useAppSelector((state) => state.auth);

    const navigate = useNavigate();
    const [stats, setStats] = useState<{
        myRequisitions?: number;
        pendingApprovals?: number;
        totalUsers?: number;
        totalEquipment?: number;
    }>({});

    // useEffect(() => {
    //     const fetchStats = async () => {
    //         if (!user) return;
    //         setLoading(true);
    //         try {
    //             if (user.role === 'STAFF') {
    //                 const reqs = await api.getRequisitions(user.role, user.id);
    //                 setStats({ myRequisitions: reqs.length });
    //             } else if (user.role === 'MANAGER') {
    //                 const reqs = await api.getRequisitions(user.role, user.id);
    //                 const pending = reqs.filter(r => r.status === 'PENDING').length;
    //                 setStats({ pendingApprovals: pending });
    //             } else if (user.role === 'ADMIN') {
    //                 const users = await api.getUsers();
    //                 const equip = await api.getEquipment();
    //                 setStats({ totalUsers: users.length, totalEquipment: equip.length });
    //             }
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     fetchStats();
    // }, [user]);

    if (isLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
    }

    const StatCard = ({ title, value, icon, color, onClick }: any) => (
        <Card sx={{ height: '100%', cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ p: 1, borderRadius: 1, bgcolor: `${color}.light`, color: `${color}.main`, mr: 2 }}>
                        {icon}
                    </Box>
                    <Typography variant="h6" color="text.secondary">
                        {title}
                    </Typography>
                </Box>
                <Typography variant="h3" fontWeight="bold">
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );

    return (
        <Box sx={{ p: 3, }}>
            <Typography variant="h4" sx={{ mb: 4 }}>
                Welcome back, {user?.name}
            </Typography>

            <Grid container spacing={3}>
                {user?.role === 'STAFF' && (
                    <>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <StatCard
                                title="My Requisitions"
                                value={stats.myRequisitions}
                                icon={<ShoppingCartIcon />}
                                color="primary"
                                onClick={() => navigate('/requisitions/history')}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Button variant="contained" size="large" onClick={() => navigate('/requisitions/new')}>
                                    Create New Request
                                </Button>
                            </Card>
                        </Grid>
                    </>
                )}

                {user?.role === 'MANAGER' && (
                    <>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <StatCard
                                title="Pending Approvals"
                                value={stats.pendingApprovals}
                                icon={<AssignmentIcon />}
                                color="warning"
                                onClick={() => navigate('/requisitions/approvals')}
                            />
                        </Grid>
                    </>
                )}

                {user?.role === 'ADMIN' && (
                    <>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <StatCard
                                title="Total Users"
                                value={stats.totalUsers}
                                icon={<PeopleIcon />}
                                color="info"
                                onClick={() => navigate('/admin/users')}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <StatCard
                                title="Total Equipment"
                                value={stats.totalEquipment}
                                icon={<MedicalServicesIcon />}
                                color="success"
                                onClick={() => navigate('/admin/equipment')}
                            />
                        </Grid>
                    </>
                )}
            </Grid>
        </Box>
    );
}
