import { Components, Theme } from '@mui/material/styles';

export const sliderOverrides: Components<Theme> = {
    MuiSlider: {
        styleOverrides: {
            root: {
                width: '100%',
                height: 5,
                borderRadius: 3,
                p: 0,

            },
            thumb: {
                height: 20,
                width: 20,
                backgroundColor: 'white',
                border: '3px solid #00ced9ff',
                '&:hover, &$focused, &$active': {
                    height: 24,
                    width: 24,
                },
            },
            track: {
                height: 4,
                borderRadius: 2,
                border: 'none',
            },
            rail: {
                height: 4,
                borderRadius: 2,
                opacity: 0.3,
                backgroundColor: 'rgba(255,255,255,0.08)',
            },
            mark: {
                height: 8,
                width: 8,
                borderRadius: 4,
                backgroundColor: '#6C63FF',
                marginTop: -2,
            },
            markActive: {
                backgroundColor: '#00D9A6',
            },
        }
    }

}