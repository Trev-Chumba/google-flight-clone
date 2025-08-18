import { useState } from 'react';
import { ArrowDropDown, ArrowDropUp, Check } from '@mui/icons-material';
import {
  Button,
  Menu,
  Box,
  Typography,
  IconButton,
  MenuItem,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  useTheme,
} from '@mui/material';

const classOptions = ['Economy', 'Premium Economy', 'Business', 'First'];
export const ClassDropDown = () => {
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
    <div>
      <List
        component="options"
        aria-label="Trip options"
        sx={{ bgcolor: 'background.primary' }}
      >
        {/* <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-label="Trip options"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClickListItem}
        >
          <ListItemText>
            <Typography fontSize={12} fontWeight={600}>
              {classOptions[selectedIndex]}
            </Typography>
          </ListItemText>
          <ListItemIcon sx={{ minWidth: 'auto', marginLeft: 1 }}>
            {open ? <ArrowDropUp /> : <ArrowDropDown />}
          </ListItemIcon>
        </ListItemButton> */}
        <Button
          variant="text"
          endIcon={
            open ? (
              <ArrowDropUp sx={{ color: 'text.secondary' }} />
            ) : (
              <ArrowDropDown sx={{ color: 'text.secondary' }} />
            )
          }
          onClick={handleClickListItem}
          sx={{
            textTransform: 'none',
            color: 'text.secondary',
            display: 'flex',
            '&:hover': {
              borderColor: 'primary.main',
            },
          }}
        >
          {classOptions[selectedIndex]}
        </Button>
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
        {classOptions.map((option, index) => (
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
    </div>
  );
};
