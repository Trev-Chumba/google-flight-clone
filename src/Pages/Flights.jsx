import {
  Typography,
  useTheme,
  Card,
  CardContent,
  Button,
  Tooltip,
  IconButton,
  Popover,
  Box,
  Stack,
  Grid,
} from '@mui/material';
import { Search, InfoOutline } from '@mui/icons-material';
import { FlightSearchCard } from '../Components/FlightsSearchCard';
import { FlightSearchInputs } from '../Components/FlightSearchInputs';
import { useState, useEffect } from 'react';
import { FetchApi } from '../api/FetchApi';
import { Endpoints } from '../api/Endpoints';
import FlightCard from '../Components/FlightCard';

export default function Flights() {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const [userLocation, setUserLocation] = useState(null);
  const [airports, setAirports] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const getLocationFromIP = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        setUserLocation({
          latitude: data.latitude,
          longitude: data.longitude,
          city: data.city,
          country: data.country_name,
        });
      } catch (error) {
        console.error('Failed to fetch IP location:', error);
      }
    };

    getLocationFromIP();
  }, []);
  const mapUrl =
    `https://maps.googleapis.com/maps/api/staticmap?size=1058x312&key=AIzaSyCMXZJgNbwR_PUfsUlyKfRldqfOyQOEd_g&language=en-GB&theme=dark&markers=scale:2|anchor:center|icon:https://www.gstatic.com/flights/app/dot_pink_21_dark_theme.png|-1.2920659%2C36.8219462&scale=2&markers=scale:2|anchor:center|icon:https://www.gstatic.com/flights/app/dot_blue_21_dark_theme.png|-4.0434771%2C39.6682065|-0.0917016%2C34.7679568|0.062492%2C32.4728181&style=feature:all|element:labels|visibility:off&style=feature:poi|element:all|visibility:off&style=feature:road|element:all|visibility:off&style=feature:transit|element:all|visibility:off&style=feature:all|element:geometry|color:0x06080c&style=feature:water|element:geometry|color:0x06080c&style=feature:administrative|element:geometry|color:0x4a5462&style=feature:landscape.natural|element:geometry|color:0x162b31&style=feature:landscape.natural.landcover|element:geometry|color:0x213f42`.replace(
      /\s+/g,
      ''
    );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <div
        style={{
          minHeight: '136px',
          maxHeight: '299px',
          maxWidth: '1248px',
          position: 'relative',
          overflow: 'hidden',
          alignItems: 'center', // Vertical center
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        {mode === 'light' ? (
          <img
            src="https://www.gstatic.com/travel-frontend/animation/hero/flights_nc_4.svg"
            alt="Google Flights banner"
            style={{ zIndex: 1 }}
          />
        ) : (
          <img
            src="https://www.gstatic.com/travel-frontend/animation/hero/flights_nc_dark_theme_4.svg"
            alt="Google Flights banner dark"
            style={{ zIndex: 1 }}
          />
        )}
        <Typography
          style={{
            position: 'absolute',
            top: '85%',
            left: '50%',
            transform: 'translate(-40%, -50%)', // Centers both horizontally and vertically
            zIndex: 10,
            fontWeight: 400,
            fontSize: '56px',
            textAlign: 'center',
            lineHeight: '64px',
            letterSpacing: 0,
          }}
        >
          Flights
        </Typography>
      </div>
      <div
        style={{
          maxWidth: '1248px',
          position: 'relative',
          left: '5%',
        }}
      >
        <FlightSearchCard />
        <Button
          variant="contained"
          size="medium"
          sx={{
            mt: -3,
            mx: 'auto',
            display: 'flex', // Change from 'block' to 'flex'
            alignItems: 'center',
            paddingRight: 15,
            backgroundColor: 'primary.main',
            borderRadius: '24px',
            boxShadow: 3,
            py: 1.2,
            px: 2,
          }}
          startIcon={<Search sx={{ color: 'background.default' }} />}
        >
          <Typography
            fontSize={9.75}
            fontWeight={600}
            color={theme.palette.background.default}
          >
            Search
          </Typography>
        </Button>
      </div>
      <div
        style={{
          transform: 'translate(6%, -10%)',
          maxWidth: '1248px',
          display: 'flex',
        }}
      >
        {userLocation ? (
          <h2 style={{ fontWeight: 400, letterSpacing: 0.2 }}>
            Get cheap flights from {userLocation.country} to anywhere
          </h2>
        ) : (
          <h2>Get cheap flights from here to anywhere</h2>
        )}

        <IconButton
          size="small"
          onClick={handleClick}
          disableRipple
          sx={{
            '&:hover': {
              backgroundColor: 'transparent',
            },
            mb: 1.2,
          }}
        >
          <InfoOutline style={{ color: 'grey[400]', fontSize: 15 }} />
        </IconButton>
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
        >
          <Box sx={{ p: 1, maxWidth: 290 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              fontSize={'14px'}
              fontWeight={400}
            >
              Flight suggestions are based on the cheapest round-trip fares from
              popular cities in Kenya to popular destinations in the next three
              months. Prices include required taxes and fees for one adult in
              economy. Optional charges and bag fees may apply.
            </Typography>
          </Box>
        </Popover>
      </div>
      <div
        style={{
          transform: 'translate(6%, -10%)',
          maxWidth: '1248px',
          display: 'flex',
        }}
      >
        <Stack direction={'row'} spacing={1.2}>
          <Button
            variant="outlined"
            sx={{
              borderRadius: '20px',
              border: 'none',
              boxShadow: (theme) =>
                `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              '&:hover': {
                boxShadow: (theme) =>
                  `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              },
              color: 'text.primary',
              fontWeight: 500,
              padding: '6px 12px',
              paddingY: 1.2,
              paddingInline: 1.5,
              textTransform: 'none',
            }}
          >
            <Typography
              sx={{ fontWeight: 500, fontSize: '14px', letterSpacing: '0.2px' }}
            >
              Nairobi
            </Typography>
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderRadius: '20px',
              border: 'none',
              boxShadow: (theme) =>
                `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              '&:hover': {
                boxShadow: (theme) =>
                  `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              },
              color: 'primary.main',
              fontWeight: 500,
              padding: '6px 12px',
              paddingY: 1.2,
              paddingInline: 1.5,
              textTransform: 'none',
            }}
          >
            <Typography
              sx={{ fontWeight: 500, fontSize: '14px', letterSpacing: '0.2px' }}
            >
              Delhi
            </Typography>
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderRadius: '20px',
              border: 'none',
              boxShadow: (theme) =>
                `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              '&:hover': {
                boxShadow: (theme) =>
                  `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
              },
              color: 'text.primary',
              fontWeight: 500,
              padding: '6px 12px',
              paddingY: 1.2,
              paddingInline: 1.5,
              textTransform: 'none',
            }}
          >
            <Typography
              sx={{ fontWeight: 500, fontSize: '14px', letterSpacing: '0.2px' }}
            >
              Cape Town
            </Typography>
          </Button>
        </Stack>
      </div>
      <div
        style={{
          transform: 'translate(6%, -10%)',
          maxWidth: '1248px',
          display: 'flex',
        }}
      >
        <Grid container spacing={2} mt={5}>
          <Grid item>
            <FlightCard
              route="Nairobi → Mombasa"
              airlineLogo="https://www.gstatic.com/flights/airline_logos/70px/dark/KQ.png"
              dates="2 Oct – 8 Oct"
              stops="Non-stop"
              price="KES 17,105"
            />
          </Grid>
          <Grid item>
            <FlightCard
              route="Nairobi → Kisumu"
              airlineLogo="https://www.gstatic.com/flights/airline_logos/70px/dark/KQ.png"
              dates="4 Sept – 10 Sept"
              stops="Non-stop"
              price="KES 16,320"
            />
          </Grid>
          <Grid item>
            <FlightCard
              route="Nairobi → Entebbe"
              airlineLogo="https://www.gstatic.com/flights/airline_logos/70px/ET.png"
              dates="2 Oct – 8 Oct"
              stops="1 stop"
              price="KES 43,815"
            />
          </Grid>
        </Grid>
      </div>
      <div
        style={{
          transform: 'translate(6%, -10%)',
          maxWidth: '1248px',
          display: 'flex',
          marginTop: 18,
        }}
      >
        <div
          style={{
            minHeight: '136px',
            maxHeight: '299px',
            maxWidth: '1248px',
            position: 'relative',
            overflow: 'hidden',
            alignItems: 'center', // Vertical center
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          {userLocation && (
            <img
              src={mapUrl}
              alt="User Location Map"
              style={{ borderRadius: '24px', width: '90%', marginTop: 5 }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
