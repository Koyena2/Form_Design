import {
  Avatar,  
  Box,
  Button,
  Paper,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import type {ReactNode, ChangeEvent}  from "react";

/* ---------------------------
   Page Container (White Card)
---------------------------- */
interface PageContainerProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const PageContainer = ({
  title,
  subtitle,
  children,
}: PageContainerProps) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#c9cbd5ff",
        display: "flex",
        justifyContent: "center",
        padding: 4,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "1200px",
          padding: 4,
          borderRadius: 2,
          backgroundColor: "#f0e8e8ff",
        }}
      >
        <Typography variant="h5" fontWeight={600}>
          {title}
        </Typography>

        {subtitle && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, mb: 3 }}
          >
            {subtitle}
          </Typography>
        )}

        {children}
      </Paper>
    </Box>
  );
};

/* ---------------------------
   Profile Photo Upload
---------------------------- */
export const ProfilePhotoUpload = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 3,
        mb: 4,
      }}
    >
      <Avatar
        sx={{
          width: 80,
          height: 80,
          bgcolor: "#e0e0e0",
          fontSize: 32,
        }}
      >
        U
      </Avatar>

      <Box>
        <Typography variant="subtitle1" fontWeight={600}>
          Profile Photo
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          Upload a clear profile picture
        </Typography>

        <Button variant="outlined" component="label">
          Upload Photo
          <input type="file" hidden />
        </Button>
      </Box>
    </Box>
  );
};

/* ---------------------------
   Status Switch (Active / Inactive)
---------------------------- */
export const StatusSwitch = ({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (val: boolean) => void;
}) => {

  return (
    <Box>
      <Typography
        variant="body2"
        fontWeight={500}
        sx={{ mb: 0.5 }}
      >
        Status
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Switch
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          color="success"
        />
        <Typography variant="body2">
          {value ? "Active" : "Inactive"}
        </Typography>
      </Box>
    </Box>
  );
};
/* ---------------------------
   Reusable Text Input
---------------------------- */
interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export const InputField = ({
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
}: InputFieldProps) => {
  return (
    <TextField
      fullWidth
      label={label}
      placeholder={placeholder}
      size="small"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  );
};

/* ---------------------------
   Action Buttons
---------------------------- */
export const FormButtons = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 2,
        mt: 4,
      }}
    >
      <Button variant="outlined">Cancel</Button>
      <Button variant="contained" color="secondary">
        Edit
      </Button>
      <Button variant="contained" color="primary">
        Save
      </Button>
    </Box>
  );
};
