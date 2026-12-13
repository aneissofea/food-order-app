import {Button} from "@mui/material";
import React from "react";

const ButtonPrimary = ({children, onClick}) => {
    return (
        <Button variant="contained"
                onClick={onClick}
                sx={{ fontFamily: 'Inter, Arial, sans-serif',
                    backgroundColor: '#CE383C', color: '#FFFFFF',
                    borderRadius: '999px', padding: '8px 16px', fontWeight:'semibold',
                    '&:hover': { backgroundColor: '#AB3033', color: '#fff',} }}>
            {children}
        </Button>
    )
}

export default ButtonPrimary;