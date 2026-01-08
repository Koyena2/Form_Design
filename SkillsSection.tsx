import { Box, Chip, Grid, TextField } from "@mui/material";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { SectionWrapper } from "../common/SectionWrapper";

interface SkillsSectionProps {
  skills: string[];
  onAddSkill: (skill: string) => void;
  onRemoveSkill: (skill: string) => void;
}

const SkillsSection = ({
  skills,
  onAddSkill,
  onRemoveSkill,
}: SkillsSectionProps) => {
  const [input, setInput] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();

      // avoid duplicate skills
      if (!skills.includes(input.trim())) {
        onAddSkill(input.trim());
      }

      setInput("");
    }
  };

  return (
    <SectionWrapper title="Skills">
      <Grid container spacing={3}>
        {/* Skill Chips */}
        <Grid size={{ xs: 12 }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {skills.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                onDelete={() => onRemoveSkill(skill)}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        </Grid>

        {/* Add Skill Input */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Add Skill"
            size="small"
            fullWidth
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type skill and press Enter"
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
};

export default SkillsSection;
