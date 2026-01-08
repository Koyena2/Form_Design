import { Box, Button, Paper, Typography } from "@mui/material";
import { useNavigate} from "react-router-dom";

const STORAGE_KEY = "USER_FORM_DATA";

function UserView() {
  const navigate = useNavigate();
  const data = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "{}"
  );

  return (
    <Box sx={{ minHeight: "100vh", p: 4, bgcolor: "#f5f6fa" }}>
      <Paper sx={{ maxWidth: 900, mx: "auto", p: 4 }}>
        <Typography variant="h5" gutterBottom>
          User Profile (View Mode)
        </Typography>

        <pre style={{ whiteSpace: "pre-wrap" }}>
          {JSON.stringify(data, null, 2)}
        </pre>

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button
            variant="contained"
            onClick={() => navigate("/", { state: { mode: "edit" } })
           }
          >
            Edit
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default UserView;
