import { Box, Chip, Grid, TextField } from "@mui/material";
import { useState } from "react";
import { SectionWrapper } from "../common/SectionWrapper";

interface SubjectSectionProps {
  subjects: string[];
  onAddSubject: (subject: string) => void;
  onRemoveSubject: (subject: string) => void;
}

const SubjectSection = ({
  subjects,
  onAddSubject,
  onRemoveSubject,
}: SubjectSectionProps) => {
  const [input, setInput] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();
      onAddSubject(input.trim());
      setInput("");
    }
  };

  return (
    <SectionWrapper title="Subjects">
      <Grid container spacing={3}>
        {/* Subject Chips */}
        <Grid size={{ xs: 12 }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {subjects.map((subject) => (
              <Chip
                key={subject}
                label={subject}
                onDelete={() => onRemoveSubject(subject)}
                color="secondary"
                variant="outlined"
              />
            ))}
          </Box>
        </Grid>

        {/* Add Subject Input */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Add Subject"
            size="small"
            fullWidth
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type subject and press Enter"
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
};

export default SubjectSection;
