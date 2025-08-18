import React, { useState } from 'react';
import {
  Button,
  Menu,
  Box,
  Typography,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  useTheme,
} from '@mui/material';
import {
  Add,
  Remove,
  Person2Outlined,
  ArrowDropDown,
  ArrowDropUp,
} from '@mui/icons-material';

export const PassengerDropDown = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infantsInSeat: 0,
    infantsOnLap: 0,
  });

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const updatePassenger = (type, increment) => {
    setPassengers((prev) => ({
      ...prev,
      [type]: Math.max(type === 'adults' ? 1 : 0, prev[type] + increment),
    }));
  };

  const getLabel = () => {
    const { adults, children, infantsInSeat, infantsOnLap } = passengers;
    const total = adults + children + infantsInSeat + infantsOnLap;
    return `${total}`;
  };

  const PassengerRow = ({ label, type, value, secondary }) => (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 10px',
          minWidth: 300,
        }}
      >
        <ListItemText secondary={secondary}>
          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: 15 }}>
            {label}
          </Typography>
        </ListItemText>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            size="small"
            onClick={() => updatePassenger(type, -1)}
            disabled={value === 0 || (type === 'adults' && value === 1)}
            sx={{
              width: 24,
              height: 24,
              borderRadius: 1,
              backgroundColor: theme.palette.grey.main,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            <Remove sx={{ fontSize: 16 }} />
          </IconButton>
          <Typography
            variant="body2"
            sx={{
              minWidth: 20,
              textAlign: 'center',
              fontWeight: 500,
            }}
          >
            {value}
          </Typography>
          <IconButton
            size="small"
            onClick={() => updatePassenger(type, 1)}
            sx={{
              width: 24,
              height: 24,
              borderRadius: 1,
              backgroundColor: theme.palette.primary.light,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            <Add sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>
    </>
  );

  return (
    <>
      <List sx={{ bgcolor: 'background.primary' }}>
        <Button
          variant="text"
          startIcon={<Person2Outlined sx={{ color: 'text.secondary' }} />}
          endIcon={
            open ? (
              <ArrowDropUp sx={{ color: 'text.secondary' }} />
            ) : (
              <ArrowDropDown sx={{ color: 'text.secondary' }} />
            )
          }
          onClick={handleClick}
          sx={{
            textTransform: 'none',
            color: 'text.secondary',
            display: 'flex',
            '&:hover': {
              borderColor: 'primary.main',
            },
          }}
        >
          {getLabel()}
        </Button>
      </List>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          sx: {},
        }}
      >
        <PassengerRow label="Adults" type="adults" value={passengers.adults} />
        <PassengerRow
          label="Children "
          type="children"
          secondary="Aged 2–11"
          value={passengers.children}
        />
        <PassengerRow
          label="Infants"
          type="infantsInSeat"
          secondary="In seat"
          value={passengers.infantsInSeat}
        />
        <PassengerRow
          label="Infants"
          type="infantsOnLap"
          secondary="On lap"
          value={passengers.infantsOnLap}
          showDivider={false}
        />
      </Menu>
    </>
  );
};
