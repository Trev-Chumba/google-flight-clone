import { useState } from 'react';
import {
  RadioButtonUnchecked,
  PlaceOutlined,
  CompareArrows,
  CalendarMonthOutlined,
  ArrowBackIos,
  ArrowForwardIos,
} from '@mui/icons-material';
import {
  Stack,
  TextField,
  FormControl,
  IconButton,
  InputAdornment,
  Box,
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

export const FlightSearchInputs = () => {
  const [departure, setDeparture] = useState('Nairobi');
  const [destination, setDestination] = useState('Paris');
  const [departureDate, setDepartureDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState('');
  const [departureDate2, setDepartureDate2] = useState(dayjs().add(1, 'day'));
  const [returnDate2, setReturnDate2] = useState(null);
  const [opendatePicker, setOpendatePicker] = useState(false);
  const [opendatePicker2, setOpendatePicker2] = useState(false);

  const handleSwap = () => {
    const temp = departure;
    setDeparture(destination);
    setDestination(temp);
  };
  return (
    <Stack
      spacing={2}
      direction={'row'}
      width={'100%'}
      justifyContent={'space-between'}
    >
      <Stack direction="row" alignItems="center" spacing={0.1}>
        <TextField
          label="From"
          variant="outlined"
          fullWidth
          sx={{
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            minWidth: 260,
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <RadioButtonUnchecked />
                </InputAdornment>
              ),
            },
          }}
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
        />

        <IconButton
          color="text.secondary"
          sx={{
            color: 'text.primary',
            '&:hover': {
              transform: 'rotate(180deg)',
            },
            transition: 'all 0.3s ease',
            minWidth: 48,
            height: 48,
          }}
          onClick={handleSwap}
          disabled={!destination || !departure}
        >
          <CompareArrows />
        </IconButton>

        <TextField
          variant="outlined"
          fullWidth
          sx={{
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
            minWidth: 260,
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PlaceOutlined />
                </InputAdornment>
              ),
            },
          }}
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </Stack>
      <Stack direction="row" alignItems={'start'} spacing={0.2}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box
            sx={{
              display: 'flex',
              gap: 0,
              position: 'relative',
              overflow: 'visible',
            }}
          >
            <DatePicker
              value={departureDate2}
              open={opendatePicker}
              onOpen={() => setOpendatePicker(true)}
              onClose={() => setOpendatePicker(false)}
              onChange={(newValue) =>
                setDepartureDate2(newValue ? dayjs(newValue) : null)
              }
              minDate={dayjs()}
              format="ddd DD MMM"
              slots={{
                openPickerIcon: () => null,
              }}
              slotProps={{
                textField: {
                  InputProps: {
                    startAdornment: (
                      <CalendarMonthOutlined
                        sx={{
                          color: 'text.primary',
                          cursor: 'pointer',
                          fontSize: 24,
                          mr: 2,
                        }}
                      />
                    ),
                    endAdornment: (
                      <div style={{ display: 'flex', flexDirection: 'row' }}>
                        <IconButton
                          size="small"
                          onClick={() =>
                            setDepartureDate2(departureDate2.subtract(1, 'day'))
                          }
                          disabled={departureDate2
                            .subtract(1, 'day')
                            .isBefore(dayjs(), 'day')}
                        >
                          <ArrowBackIos
                            sx={{ color: 'text.secondary', fontSize: 12 }}
                          />
                        </IconButton>
                        <IconButton
                          onClick={() =>
                            setDepartureDate2(departureDate2.add(1, 'day'))
                          }
                        >
                          <ArrowForwardIos
                            sx={{ color: 'text.secondary', fontSize: 12 }}
                          />
                        </IconButton>
                      </div>
                    ),
                  },
                  onClick: (event) => {
                    setOpendatePicker(true);
                  },
                  sx: {
                    cursor: 'pointer',
                    '& .MuiInputBase-input': {
                      cursor: 'pointer',
                    },
                    maxWidth: 230,
                  },
                },
              }}
            />
            <DatePicker
              value={returnDate2}
              minDate={departureDate2}
              open={opendatePicker2}
              onOpen={() => setOpendatePicker2(true)}
              onClose={() => setOpendatePicker2(false)}
              onChange={(newValue) =>
                setReturnDate2(newValue ? dayjs(newValue) : null)
              }
              format="ddd DD MMM"
              slots={{
                openPickerIcon: () => null,
              }}
              slotProps={{
                textField: {
                  onClick: (event) => {
                    setOpendatePicker2(true);
                  },
                  sx: {
                    cursor: 'pointer',
                    '& .MuiInputBase-input': {
                      cursor: 'pointer',
                    },
                    maxWidth: 230,
                  },
                  placeholder: 'Return',
                },
              }}
            />
          </Box>
        </LocalizationProvider>
      </Stack>
    </Stack>
  );
};
