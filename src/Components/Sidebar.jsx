import {
  Drawer,
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Icon,
  useTheme,
} from '@mui/material';
import {
  MoveToInbox,
  Mail,
  Luggage,
  TravelExplore,
  Flight,
  LocalHotel,
  House,
  Timeline,
  Language,
  EditLocationAltOutlined,
  PaymentOutlined,
  SettingsOutlined,
  FeedbackOutlined,
  HelpOutlineRounded,
} from '@mui/icons-material';
import { useState } from 'react';
import { grey, lightBlue } from '@mui/material/colors';

export default function SideBar({ isDrawerOpen, onClose }) {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const DrawerList = (
    <Box
      sx={{
        width: 290,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
      role="navigation"
    >
      <List>
        {[
          { label: 'Travel', icon: <Luggage /> },
          { label: 'Explore', icon: <TravelExplore /> },
          { label: 'Flights', icon: <Flight /> },
          { label: 'Hotels', icon: <LocalHotel /> },
          { label: 'Hotel Rentals', icon: <House /> },
        ].map((item, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              width: '80%',
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
          >
            <ListItemButton
              sx={{
                borderTopRightRadius: 30,
                borderBottomRightRadius: 30,
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                paddingY: 1.2,
                '&:hover, &.Mui-selected': {
                  borderTopRightRadius: 20,
                  borderBottomRightRadius: 20,
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                },
                '&.Mui-selected': {
                  bgcolor: lightBlue[300],
                },
              }}
            >
              <ListItemIcon>
                {mode === 'dark' ? (
                  <Icon style={{ color: grey[200] }}>{item.icon}</Icon>
                ) : (
                  <Icon style={{ color: grey[700] }}>{item.icon}</Icon>
                )}
              </ListItemIcon>
              <ListItemText>
                <Typography fontSize={14} fontWeight={600}>
                  {item.label}
                </Typography>
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List style={{ flex: 1 }}>
        {[
          { label: 'Tracked Flight Prices', icon: <Timeline /> },
          { label: 'Change Language', icon: <Language /> },
          { label: 'Change Currency', icon: <PaymentOutlined /> },
          { label: 'Change Location', icon: <EditLocationAltOutlined /> },
        ].map((item, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              width: '80%',
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
          >
            <ListItemButton
              sx={{
                borderTopRightRadius: 30,
                borderBottomRightRadius: 30,
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                paddingY: 1.2,
                '&:hover, &.Mui-selected': {
                  borderTopRightRadius: 20,
                  borderBottomRightRadius: 20,
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                },
                '&.Mui-selected': {
                  bgcolor: lightBlue[300],
                },
              }}
            >
              <ListItemIcon>
                {mode === 'dark' ? (
                  <Icon style={{ color: grey[200] }}>{item.icon}</Icon>
                ) : (
                  <Icon style={{ color: grey[700] }}>{item.icon}</Icon>
                )}
              </ListItemIcon>
              <ListItemText>
                <Typography fontSize={14} fontWeight={600}>
                  {item.label}
                </Typography>
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {[
          { label: 'Flights Settings', icon: <SettingsOutlined /> },
          { label: 'Feedback', icon: <FeedbackOutlined /> },
          { label: 'Help', icon: <HelpOutlineRounded /> },
        ].map((item, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              width: '80%',
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
          >
            <ListItemButton
              sx={{
                borderTopRightRadius: 30,
                borderBottomRightRadius: 30,
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                paddingY: 1.2,
                '&:hover, &.Mui-selected': {
                  borderTopRightRadius: 20,
                  borderBottomRightRadius: 20,
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                },
                '&.Mui-selected': {
                  bgcolor: lightBlue[300],
                },
              }}
            >
              <ListItemIcon>
                {mode === 'dark' ? (
                  <Icon style={{ color: grey[200] }}>{item.icon}</Icon>
                ) : (
                  <Icon style={{ color: grey[700] }}>{item.icon}</Icon>
                )}
              </ListItemIcon>
              <ListItemText>
                <Typography fontSize={14} fontWeight={600}>
                  {item.label}
                </Typography>
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Drawer
      open={isDrawerOpen}
      onClose={onClose}
      variant="persistent"
      anchor="left"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          position: 'fixed', // keep fixed
          top: '64px', // offset to avoid navbar
          height: `calc(100% - 64px)`,
        },
      }}
    >
      {DrawerList}
    </Drawer>
  );
}
