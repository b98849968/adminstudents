import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '@mui/material';
import { useForm } from "react-hook-form"
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const currencies = [
    {
        value: 'Admin',
        label: 'Admin',
    },
    {
        value: 'Manager',
        label: 'Manager',
    },
    {
        value: 'User',
        label: 'User',
    },

];
const regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const phoneRegExp = /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;


export default function Form() {
    const [open, setOpen] = React.useState(false);

    const handleClick = () => {
        setOpen(true);
    };

    function handleClose(event, reason) {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    }
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()
    const onSubmit = (data) => {
        console.log(data);
        handleClick();
    };

    return (
        <Box
            onSubmit={handleSubmit(onSubmit)}
            component="form"
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: "15px",
            }}
            noValidate
            autoComplete="off"
        >
            <Snackbar anchorOrigin={{ vertical: 'top', horizontal: 'right' }} open={open} autoHideDuration={3000} onClose={handleClose}>
                <Alert
                    // @ts-ignore
                    onClose={handleClose}
                     
                    severity="info"
                    variant="filled"

                    sx={{ width: '100%' }}
                >
                    Acount Created Successfully
                </Alert>
            </Snackbar>
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                gap: "15px",
            }}>
                <TextField
                    error={Boolean(errors.firstName)}
                    {...register("firstName", { required: true, maxLength: 20 })}
                    helperText={errors.firstName ? "This field is required." : ""}
                    sx={{ flex: 1 }} label="First Name " variant="filled" />
                <TextField
                    error={Boolean(errors.lastName)}
                    {...register("lastName", { required: true, maxLength: 20 })}
                    helperText={errors.lastName ? "This field is required." : ""}
                    sx={{ flex: 1 }} label="Last Name " variant="filled" />
            </div>

            <TextField
                error={Boolean(errors.email)}
                {...register("email", { required: true, pattern: regEmail })}
                helperText={errors.email ? "Email is required." : ""}
                label="email " variant="filled" />
            <TextField
                error={Boolean(errors.contactNumber)}
                {...register("contactNumber", { required: true, pattern: phoneRegExp })}
                helperText={errors.contactNumber ? "Contact Number is required." : ""}
                label="Contact Number " variant="filled" />
            <TextField error={false} helperText="Incorrect entry." label="Adress 1" variant="filled" />
            <TextField error={false} helperText="Incorrect entry." label="Adress 2" variant="filled" />
            <TextField
                id="outlined-select-currency"
                select
                variant="filled"
                label="Select"
                defaultValue="User"

            >
                {currencies.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </TextField>

            <Box sx={{ textAlign: "right" }}>
                <Button type='submit' variant='contained' >Create NEW User</Button>
            </Box>

        </Box>
    )
}