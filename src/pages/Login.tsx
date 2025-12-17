import {
    Box,
    Container,
} from '@mui/material';
import SignInCard from '../components/SignInCard';
import ThemeSwitcher from '../components/ThemeSwitcher';

export default function LoginPage() {


    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'end',
                justifyContent: 'center',
                bgcolor: 'background.default',
                p: 2,
            }}
        >
            <ThemeSwitcher />
            <Container maxWidth="sm">
                <SignInCard />
            </Container>
        </Box>
    );
}
