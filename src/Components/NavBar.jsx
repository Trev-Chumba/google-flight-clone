import { useState } from 'react';
import {
  AccountCircle,
  MenuOutlined,
  Luggage,
  TravelExplore,
  Flight,
  LocalHotel,
  House,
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
  Button,
} from '@mui/material';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/700.css';

export default function NavBar() {
  const [auth, setAuth] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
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
            backgroundColor: '#202124',
          }}
        >
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuOutlined />
          </IconButton>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center">
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 6 }}>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 400,
                    display: 'flex',
                    gap: '2px',
                  }}
                >
                  Google
                </Typography>
              </Box>

              <Stack direction="row" spacing={2} alignItems="center">
                <Button
                  variant="outlined"
                  startIcon={<Luggage color="primary" />}
                  sx={{
                    borderRadius: 50,
                    borderColor: 'grey.main',
                    borderWidth: '0.7px', // Half the default thickness
                    '&:hover': {
                      borderWidth: '0.7px', // Keep it thin on hover too
                    },
                    color: 'text.primary',
                    fontWeight: 400,
                    padding: 1,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: 10 }}>
                    Travel
                  </Typography>
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<TravelExplore color="primary" />}
                  sx={{
                    borderRadius: 50,
                    borderColor: 'grey.main',
                    borderWidth: '0.7px', // Half the default thickness
                    '&:hover': {
                      borderWidth: '0.7px', // Keep it thin on hover too
                    },
                    color: 'text.primary',
                    fontWeight: 400,
                    padding: 1,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: 10 }}>
                    Explore
                  </Typography>
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: 50,
                    borderColor: 'grey.main',
                    borderWidth: '0.7px', // Half the default thickness
                    '&:hover': {
                      borderWidth: '0.7px', // Keep it thin on hover too
                    },
                    color: 'text.primary',
                    fontWeight: 400,
                    padding: 1,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: 10 }}>
                    Outlined
                  </Typography>
                </Button>
              </Stack>
            </Stack>
          </Box>
          {auth && (
            <div>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                color="inherit"
              >
                <AccountCircle />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose}>Profile</MenuItem>
                <MenuItem onClick={handleClose}>My account</MenuItem>
              </Menu>
            </div>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
