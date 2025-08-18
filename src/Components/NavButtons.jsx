import { Button, Typography, useTheme } from '@mui/material';

export const NavButton = ({ textLabel, icon, selected }) => {
  const theme = useTheme();
  return (
    <Button
      variant="outlined"
      startIcon={icon}
      sx={{
        borderRadius: 50,
        border: 'none',
        boxShadow: (theme) => `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
        '&:hover': {
          boxShadow: (theme) => `inset 0 0 0 0.8px ${theme.palette.grey.main}`,
        },
        color: selected ? 'primary.main' : 'text.primary',

        fontWeight: 500,
        padding: 1.2,
        paddingY: 1.2,
        paddingInline: 1.5,
        textTransform: 'none',
      }}
    >
      <Typography sx={{ fontWeight: 900, fontSize: 12 }}>
        {textLabel}
      </Typography>
    </Button>
  );
};
