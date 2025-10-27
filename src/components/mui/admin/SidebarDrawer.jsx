import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Link } from 'react-router-dom';
import Collapse from '@mui/material/Collapse';

// ICONOS
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CancelIcon from '@mui/icons-material/Cancel';
import ListAltIcon from '@mui/icons-material/ListAlt';
import QrCodeIcon from '@mui/icons-material/QrCode';
import GroupIcon from '@mui/icons-material/Group';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import MoneyOffIcon from '@mui/icons-material/MoneyOff';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

import { Outlet } from 'react-router-dom';

const drawerWidth = 260;

const openedMixin = (theme) => ({

  width: drawerWidth,
    
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  backgroundColor: 'var(--color-p-3)',

  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

export default function MiniDrawer() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  // Estados para desplegables
  const [openReserva, setOpenReserva] = React.useState(false);
  const [openUsuarios, setOpenUsuarios] = React.useState(false);
  const [openTransacciones, setOpenTransacciones] = React.useState(false);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ marginRight: 5, ...(open && { display: 'none' }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Administracion
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" open={open}  
       sx={{
        '& .MuiDrawer-paper': {
        backgroundColor: 'var(--color-p-2)', 
        color: 'var(--color-p-6)',
        fontFamily: 'var(--font-Alumni)',   

        // iconos blancos
      '& .MuiListItemIcon-root': {
        color: 'var(--color-p-6)',
        minWidth: 60,
      },

        // efecto hover 
      '& .MuiListItemButton-root:hover': {
        backgroundColor: 'var(--color-pb-5)', 
        borderRadius: '8px',
        color: 'var(--color-p-6)', 

      },
        },
  }}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>

        {/* ----------- DASHBOARD ----------- */}
        <Divider />
        <List>
          <ListItem disablePadding sx={{ display: 'block' }}>
            <ListItemButton component={Link} to="/admin/dashboard" sx={{ px: 2.5 }}>
              <ListItemIcon><DashboardIcon /></ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ display: 'block' }}>
            <ListItemButton component={Link} to="/admin/canchas" sx={{ px: 2.5 }}>
              <ListItemIcon><SportsSoccerIcon /></ListItemIcon>
              <ListItemText primary="Canchas" />
            </ListItemButton>
          </ListItem>
        </List>

        {/* ----------- RESERVA DESPLEGABLE ----------- */}
        <Divider />
        <List>
          <ListItemButton onClick={() => setOpenReserva(!openReserva)} sx={{ px: 2.5 }}>
            <ListItemIcon><CalendarMonthIcon /></ListItemIcon>
            <ListItemText primary="Reservas" />
            {openReserva ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openReserva} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton component={Link} to="/admin/calendario" sx={{ pl: 6 }}>
                <ListItemIcon><CalendarMonthIcon /></ListItemIcon>
                <ListItemText primary="Calendario" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/cancelaciones" sx={{ pl: 6 }}>
                <ListItemIcon><CancelIcon /></ListItemIcon>
                <ListItemText primary="Cancelaciones" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/todas-reservas" sx={{ pl: 6 }}>
                <ListItemIcon><ListAltIcon /></ListItemIcon>
                <ListItemText primary="Todas Reservas" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/qrs" sx={{ pl: 6 }}>
                <ListItemIcon><QrCodeIcon /></ListItemIcon>
                <ListItemText primary="QRs" />
              </ListItemButton>
            </List>
          </Collapse>
        </List>

        {/* ----------- GESTIÓN USUARIOS DESPLEGABLE ----------- */}
        <Divider />
        <List>
          <ListItemButton onClick={() => setOpenUsuarios(!openUsuarios)} sx={{ px: 2.5 }}>
            <ListItemIcon><SupervisorAccountIcon /></ListItemIcon>
            <ListItemText primary="Gestión Usuarios" />
            {openUsuarios ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openUsuarios} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton component={Link} to="/admin/usuarios-control" sx={{ pl: 6 }}>
                <ListItemIcon><SupervisorAccountIcon /></ListItemIcon>
                <ListItemText primary="Usuario Control" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/clientes" sx={{ pl: 6 }}>
                <ListItemIcon><GroupIcon /></ListItemIcon>
                <ListItemText primary="Clientes" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/invitados" sx={{ pl: 6 }}>
                <ListItemIcon><PersonIcon /></ListItemIcon>
                <ListItemText primary="Invitados" />
              </ListItemButton>
            </List>
          </Collapse>
        </List>

        {/* ----------- TRANSACCIONES DESPLEGABLE ----------- */}
        <Divider />
        <List>
          <ListItemButton onClick={() => setOpenTransacciones(!openTransacciones)} sx={{ px: 2.5 }}>
            <ListItemIcon><AttachMoneyIcon /></ListItemIcon>
            <ListItemText primary="Transacciones" />
            {openTransacciones ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openTransacciones} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton component={Link} to="/admin/pagos-realizados" sx={{ pl: 6 }}>
                <ListItemIcon><AttachMoneyIcon /></ListItemIcon>
                <ListItemText primary="Pagos Realizados" />
              </ListItemButton>
              <ListItemButton component={Link} to="/admin/pagos-pendientes" sx={{ pl: 6 }}>
                <ListItemIcon><MoneyOffIcon /></ListItemIcon>
                <ListItemText primary="Pagos Pendientes" />
              </ListItemButton>
            </List>
          </Collapse>
        </List>

        {/* ----------- NOTIFICACIONES Y FOOTER ----------- */}
        <Box sx={{ mt: 'auto' }}>
        {/* Notificaciones */}
        <Divider />
        <ListItemButton
            component={Link}
            to="/admin/notificaciones"
            sx={{
            px: 2.5,
            py: 1.5,
            display: 'flex',
            justifyContent: open ? 'flex-start' : 'center',
            }}
        >
            <ListItemIcon
            sx={{
                minWidth: 0,
                mr: open ? 2 : 'auto',
                justifyContent: 'center',
            }}
            >
            <NotificationsIcon />
            </ListItemIcon>
            {open && <ListItemText primary="Notificaciones" />}
        </ListItemButton>

        <ListItemButton
        component={Link}
        to="/admin/mi_area"
        sx={{
          px: 2.5,
          py: 1.5,
          display: 'flex',
          justifyContent: open ? 'flex-start' : 'center',
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: 0,
            mr: open ? 2 : 'auto',
            justifyContent: 'center',
          }}
        >
          <HomeIcon fontSize="small" />
        </ListItemIcon>
        {open && <ListItemText primary="Mi área" />}
      </ListItemButton>

        </Box>

      </Drawer>

      
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: 'var(--color-p-6)' }}>
        <DrawerHeader />
        <Outlet /> {/* Aquí se renderiza MiAreaPage u otra página */}
      </Box>

      
    </Box>
  );
}
