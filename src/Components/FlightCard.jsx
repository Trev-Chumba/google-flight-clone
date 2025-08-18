import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  IconButton,
} from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const FlightCard = ({ route, airlineLogo, dates, stops, price }) => {
  return (
    <Card
      sx={{
        bgcolor: 'transparent',
        color: 'text.primary',
        borderRadius: 3,
        p: 2,
        width: 370,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      variant="outlined"
    >
      {/* Route */}
      <Typography variant="h6" fontWeight={500}>
        {route}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mt: 1,
          color: 'gray',
        }}
      >
        <Avatar
          src={airlineLogo}
          alt="Airline logo"
          sx={{ width: 40, height: 40 }}
        />
        <Typography variant="body2">{dates}</Typography>
        <Typography variant="body2">·</Typography>
        <Typography variant="body2">{stops}</Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          mt: 2,
        }}
      >
        <Typography variant="body2">
          <Box component="span" fontWeight="bold">
            {price}
          </Box>
        </Typography>
        <IconButton size="small" sx={{ color: 'gray' }}>
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Card>
  );
};

export default FlightCard;
