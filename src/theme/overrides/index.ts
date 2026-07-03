import { Components, Theme } from '@mui/material/styles';
import { sliderOverrides } from './slider';
import { switchOverrides } from './switch';
import { toggleButtonOverrides } from './toggleButton';

export const ComponentOverrides: Components<Theme> = {
    ...sliderOverrides,
    ...switchOverrides,
    ...toggleButtonOverrides,
}