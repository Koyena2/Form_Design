import { Grid, MenuItem, TextField } from "@mui/material";
import { SectionWrapper } from "../common/SectionWrapper";
import { InputField } from "../customcomponent";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import dayjs, { Dayjs } from "dayjs";

// -----------------------------
// Props Interface
// -----------------------------
interface PersonalInfoProps {
  data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dob: string | null;
    gender: string;
  };
  onChange: (data: PersonalInfoProps["data"]) => void;
}

// -----------------------------
// Component
// -----------------------------
const PersonalInfo = ({ data, onChange }: PersonalInfoProps) => {
  return (
    <SectionWrapper title="Basic Information">
      <Grid container spacing={3}>
        {/* First Name */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="First Name"
            placeholder="Enter first name"
            value={data.firstName}
            onChange={(e) =>
              onChange({ ...data, firstName: e.target.value })
            }
          />
        </Grid>

        {/* Last Name */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Last Name"
            placeholder="Enter last name"
            value={data.lastName}
            onChange={(e) =>
              onChange({ ...data, lastName: e.target.value })
            }
          />
        </Grid>

        {/* Email */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Email"
            placeholder="Enter email address"
            value={data.email}
            onChange={(e) =>
              onChange({ ...data, email: e.target.value })
            }
          />
        </Grid>

        {/* Phone */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Phone"
            placeholder="Enter phone number"
            value={data.phone}
            onChange={(e) =>
              onChange({ ...data, phone: e.target.value })
            }
          />
        </Grid>

        {/* Date of Birth */}
        <Grid size={{ xs: 12, md: 6 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Date of Birth"
              format="DD/MM/YYYY"
              value={data.dob ? dayjs(data.dob) : null}
              onChange={(newValue: Dayjs | null) =>
                onChange({
                  ...data,
                  dob: newValue ? newValue.format("YYYY-MM-DD") : null,
                })
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </LocalizationProvider>
        </Grid>

        {/* Gender */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            select
            size="small"
            label="Gender"
            value={data.gender}
            onChange={(e) =>
              onChange({ ...data, gender: e.target.value })
            }
          >
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Third Gender">Third Gender</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </SectionWrapper>
  );
};

export default PersonalInfo;
