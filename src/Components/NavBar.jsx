import { useState } from 'react';
import {
  AccountCircle,
  MenuOutlined,
  Luggage,
  TravelExplore,
  Flight,
  LocalHotel,
  House,
  LightModeOutlined,
  DarkMode,
  Check,
  AppsRounded,
} from '@mui/icons-material';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  useColorScheme,
  ListItemText,
  ListItemIcon,
  Tooltip,
} from '@mui/material';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/700.css';
import { NavButton } from './NavButtons';

export default function NavBar({ toggleDrawer }) {
  const [auth, setAuth] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const { mode, setMode } = useColorScheme();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleSelectTheme = (thisMode) => {
    handleClose();
    setMode(thisMode);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          width: '100%',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <Toolbar
          sx={{
            backgroundColor: 'background.default',
          }}
        >
          <Tooltip title="Main Menu" placement="bottom">
            <IconButton
              size="large"
              edge="start"
              color="text.primary"
              aria-label="main menu"
              sx={{ mr: 2 }}
              onClick={toggleDrawer}
            >
              <MenuOutlined />
            </IconButton>
          </Tooltip>

          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center">
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 400,
                    display: 'flex',
                    gap: '2px',
                    color: 'text.primary',
                  }}
                >
                  Google
                </Typography>
              </Box>

              <Stack direction="row" spacing={2} alignItems="center">
                <NavButton
                  textLabel="Travel"
                  icon={
                    <Luggage color="primary" sx={{ width: 18, height: 18 }} />
                  }
                />
                <NavButton
                  textLabel="Explore"
                  icon={
                    <TravelExplore
                      color="primary"
                      sx={{ width: 18, height: 18 }}
                    />
                  }
                />
                <NavButton
                  textLabel="Flights"
                  icon={
                    <Flight color="primary" sx={{ width: 18, height: 18 }} />
                  }
                  selected={true}
                />
                <NavButton
                  textLabel="Hotels"
                  icon={
                    <LocalHotel
                      color="primary"
                      sx={{ width: 18, height: 18 }}
                    />
                  }
                />
                <NavButton
                  textLabel="Holiday Rentals"
                  icon={
                    <House color="primary" sx={{ width: 18, height: 18 }} />
                  }
                />
              </Stack>
            </Stack>
          </Box>
          {auth && (
            <Stack direction={'row'} spacing={1}>
              <Tooltip title="Change Appearence" placement="bottom">
                <IconButton
                  size="large"
                  aria-label="Change Appearence"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleMenu}
                  color="text.primary"
                >
                  {mode == 'light' ? <DarkMode /> : <LightModeOutlined />}
                </IconButton>
              </Tooltip>

              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                slotProps={{
                  paper: {
                    sx: {
                      bgcolor: 'background.primary',
                      padding: 1.5,
                    },
                  },
                }}
              >
                <MenuItem
                  divider
                  disabled
                  sx={{
                    justifyContent: 'center',
                    alignItems: 'baseline',
                    mb: 1.5,
                    mt: 0,
                  }}
                >
                  <ListItemText
                    primary="Appearance"
                    slots={{ primary: Typography }}
                    slotProps={{
                      primary: {
                        align: 'center',
                        sx: {
                          fontSize: '15px',
                          fontWeight: 400,
                        },
                      },
                    }}
                  />
                </MenuItem>
                <MenuItem
                  onClick={() => handleSelectTheme('system')}
                  sx={{ paddingBottom: 2 }}
                >
                  {mode == 'system' && (
                    <ListItemIcon>
                      <Check />
                    </ListItemIcon>
                  )}
                  <ListItemText>Use Device Default</ListItemText>
                </MenuItem>
                <MenuItem
                  onClick={() => handleSelectTheme('dark')}
                  sx={{ paddingBottom: 2 }}
                >
                  {mode == 'dark' && (
                    <ListItemIcon>
                      <Check />
                    </ListItemIcon>
                  )}
                  <ListItemText>Dark Theme</ListItemText>
                </MenuItem>
                <MenuItem
                  onClick={() => handleSelectTheme('light')}
                  sx={{ paddingBottom: 1.5 }}
                >
                  {mode == 'light' && (
                    <ListItemIcon>
                      <Check />
                    </ListItemIcon>
                  )}
                  <ListItemText>Light Theme</ListItemText>
                </MenuItem>
              </Menu>
              <Tooltip title="Google Apps" placement="bottom">
                <IconButton
                  size="large"
                  aria-label="Google Apps"
                  aria-controls="AccountMenu-appbar"
                  aria-haspopup="true"
                  // onClick={handleMenu}
                  color="text.primary"
                  sx={{ fontSize: '24px' }}
                >
                  <AppsRounded />
                </IconButton>
              </Tooltip>

              <Tooltip title="Google Account" placement="bottom">
                <IconButton
                  size="large"
                  aria-label="Google Account"
                  aria-controls="Gmenu-appbar"
                  aria-haspopup="true"
                  // onClick={handlMenu}
                  color="text.primary"
                >
                  <AccountCircle fontSize="medium" />
                </IconButton>
              </Tooltip>
            </Stack>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
