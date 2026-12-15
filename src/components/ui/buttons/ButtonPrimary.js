import { Button } from "@mui/material";
import React from "react";

// The red pill button. Colours come from the theme (src/theme/theme.js),
// so `variant="contained"` is already brand red with a darker hover.
//
// Usage:
//   <ButtonPrimary onClick={openCart}>Order now</ButtonPrimary>
//   <ButtonPrimary type="submit" size="large" startIcon={<AddIcon />}>Add</ButtonPrimary>
//
// `...rest` forwards every other prop (onClick, type, disabled, size…) to MUI's Button.
const ButtonPrimary = ({ children, sx, ...rest }) => {
    return (
        <Button variant="contained" {...rest} sx={{ fontWeight: 700, ...sx }}>
            {children}
        </Button>
    );
};

export default ButtonPrimary;
