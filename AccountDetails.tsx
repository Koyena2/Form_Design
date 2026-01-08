import { Grid, MenuItem, TextField } from "@mui/material";
import { InputField, StatusSwitch } from "../customcomponent";
import { SectionWrapper } from "../common/SectionWrapper";

/* ---------------------------
   Props Interface
---------------------------- */
interface AccountDetailsProps {
  data: {
    username: string;
    role: string;
    dateCreated: string;
    active: boolean;
  };
  onChange: (data: AccountDetailsProps["data"]) => void;
}


const AccountDetails = ({data , onChange}: AccountDetailsProps) => {
  return (
    <SectionWrapper title="Account Details">
      <Grid container spacing={3}>
        {/* Username */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Username"
            value={data.username}
            onChange={(e) =>
              onChange({...data , username: e.target.value })
            }
          />
        </Grid>

        {/* Role */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            select
            size="small"
            label="Role"
            value={data.role}
            onChange={(e) =>
              onChange({ ...data, role: e.target.value })
            }
          >
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="editor">Editor</MenuItem>
            <MenuItem value="viewer">Viewer</MenuItem>
          </TextField>
        </Grid>

        {/* Date Created */}
        <Grid size={{ xs: 12, md: 6 }}>
          <InputField
            label="Date Created"
            placeholder="DD/MM/YYYY"
            value={data.dateCreated}
            onChange={(e) =>
              onChange({ ...data, dateCreated: e.target.value })
            }
          />
        </Grid>

        {/* Status */}
        <Grid size={{ xs: 12, md: 6 }}>
          <StatusSwitch
            value={data.active}
            onChange={(val) =>
              onChange({ ...data, active: val })
            }
            />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
};

export default AccountDetails;
