import {
  Card,
  CardContent,
  CardHeader,
  Menu,
  MenuItem,
  Button,
  Stack,
  List,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  useTheme,
  Typography,
  TextField,
} from '@mui/material';
import {
  ArrowDropDown,
  ArrowDropUp,
  Check,
  MultipleStop,
} from '@mui/icons-material';
import { useState } from 'react';
import { PassengerDropDown } from './PassengerDropDown';
import { ClassDropDown } from './ClassDropDown';
import { FlightSearchInputs } from './FlightSearchInputs';

const tripOptions = ['Round Trip', 'One-Way', 'Multi-City'];
export const FlightSearchCard = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const open = Boolean(anchorEl);
  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card
      variant="elevation"
      style={{
        width: '90%',
        backgroundColor: theme.palette.background.paper,
        paddingBottom: 15,
      }}
      elevation={8}
      raised
    >
      <Stack direction={'column'} spacing={0.2}>
        <Stack
          direction={'row'}
          spacing={2}
          width={'100%'}
          top={0}
          alignItems={'center'}
        >
          <List
            component="options"
            aria-label="Trip options"
            sx={{ bgcolor: 'background.primary' }}
          >
            <ListItemButton
              id="lock-button"
              aria-haspopup="listbox"
              aria-controls="lock-menu"
              aria-label="Trip options"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClickListItem}
            >
              <ListItemIcon sx={{ minWidth: 'auto', marginRight: 1 }}>
                <MultipleStop sx={{ color: 'text.secondary' }} />
              </ListItemIcon>
              <ListItemText>
                <Typography
                  fontSize={12}
                  fontWeight={600}
                  color="text.secondary"
                >
                  {tripOptions[selectedIndex]}
                </Typography>
              </ListItemText>
              <ListItemIcon sx={{ minWidth: 'auto', marginLeft: 1 }}>
                {open ? (
                  <ArrowDropUp sx={{ color: 'text.secondary' }} />
                ) : (
                  <ArrowDropDown sx={{ color: 'text.secondary' }} />
                )}
              </ListItemIcon>
            </ListItemButton>
          </List>
          <Menu
            id="lock-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            slotProps={{
              list: {
                'aria-labelledby': 'lock-button',
                role: 'listbox',
              },
            }}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
          >
            {tripOptions.map((option, index) => (
              <MenuItem
                key={option}
                selected={index === selectedIndex}
                onClick={(event) => handleMenuItemClick(event, index)}
              >
                {index === selectedIndex && (
                  <ListItemIcon>
                    <Check />
                  </ListItemIcon>
                )}
                <Typography fontSize={14}>{option}</Typography>
              </MenuItem>
            ))}
          </Menu>
          <PassengerDropDown />
          <ClassDropDown />
        </Stack>
        <CardContent>
          <FlightSearchInputs />
        </CardContent>
      </Stack>
    </Card>
  );
};
