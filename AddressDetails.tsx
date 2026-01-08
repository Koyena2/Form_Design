import { Grid, MenuItem, TextField } from "@mui/material";
import { SectionWrapper } from "../common/SectionWrapper";
import { InputField } from "../customcomponent";

/* ---------------------------
   Props Interface
---------------------------- */
interface AddressDetailsProps {
  data: {
    address1: string;
    address2: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  onChange: (data: AddressDetailsProps["data"]) => void;
}

/* ---------------------------
   Component
---------------------------- */
const AddressDetails = ({ data, onChange }: AddressDetailsProps) => {
  return (
    <SectionWrapper title="Address Details">
      <Grid container spacing={3}>
        {/* Address Line 1 */}
        <Grid size={{ xs: 12 }}>
          <InputField
            label="Address Line 1"
            value={data.address1}
            onChange={(e) =>
              onChange({ ...data, address1: e.target.value })
            }
          />
        </Grid>

        {/* Address Line 2 */}
        <Grid size={{ xs: 12 }}>
          <InputField
            label="Address Line 2"
            value={data.address2}
            onChange={(e) =>
              onChange({ ...data, address2: e.target.value })
            }
          />
        </Grid>

        {/* City */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="City"
            value={data.city}
            onChange={(e) =>
              onChange({ ...data, city: e.target.value })
            }
          />
        </Grid>

        {/* State */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="State"
            value={data.state}
            onChange={(e) =>
              onChange({ ...data, state: e.target.value })
            }
          >
            <MenuItem value="West Bengal">West Bengal</MenuItem>
            <MenuItem value="Delhi">Delhi</MenuItem>
            <MenuItem value="Maharashtra">Maharashtra</MenuItem>
          </TextField>
        </Grid>

        {/* Pincode */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Pincode"
            value={data.pincode}
            onChange={(e) =>
              onChange({ ...data, pincode: e.target.value })
            }
          />
        </Grid>

        {/* Country */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="Country"
            value={data.country}
            onChange={(e) =>
              onChange({ ...data, country: e.target.value })
            }
          >
            <MenuItem value="India">India</MenuItem>
            <MenuItem value="USA">USA</MenuItem>
            <MenuItem value="UK">UK</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </SectionWrapper>
  );
};

export default AddressDetails;
