import { Box, Divider, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  title: string;
  children: ReactNode;
}

export const SectionWrapper = ({ title, children }: SectionWrapperProps) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        {title}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {children}
    </Box>
  );
};
