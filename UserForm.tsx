import { useState, useEffect } from "react";
import { Box, Button } from "@mui/material";
import { useNavigate , useLocation } from "react-router-dom";

import {
  PageContainer,
  ProfilePhotoUpload,
} from "../component/customcomponent";

import PersonalInfo from "../component/forms/PersonalInfo";
import AccountDetails from "../component/forms/AccountDetails";
import AddressDetails from "../component/forms/AddressDetails";
import SkillsSection from "../component/forms/SkillsSection";
import SubjectSection from "../component/forms/SubjectSection";

const STORAGE_KEY = "USER_FORM_DATA";



/* ---------------------------
   TYPES
---------------------------- */
interface PersonalInfoType {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string | null;
  gender: string;
}

interface AccountDetailsType {
  username: string;
  role: string;
  dateCreated: string;
  active: boolean;
}

interface AddressDetailsType {
  address1: string;
  address2: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

function UserForm() {
  const navigate = useNavigate();
  const location = useLocation();
  /* ---------------------------
     STATES
  ---------------------------- */
  const [personalInfo, setPersonalInfo] = useState<PersonalInfoType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: null,
    gender: "",
  });

  const [accountDetails, setAccountDetails] =
    useState<AccountDetailsType>({
      username: "",
      role: "",
      dateCreated: "",
      active: true,
    });

  const [addressDetails, setAddressDetails] =
    useState<AddressDetailsType>({
      address1: "",
      address2: "",
      city: "",
      state: "",
      pincode: "",
      country: "",
    });

  const [skills, setSkills] = useState<string[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);

  /* ---------------------------
     LOAD SAVED DATA (EDIT MODE)
  ---------------------------- */
   useEffect(() => {
  // Load data ONLY when coming from Edit button
  if (location.state?.mode === "edit") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setPersonalInfo(data.personalInfo);
      setAccountDetails(data.accountDetails);
      setAddressDetails(data.addressDetails);
      setSkills(data.skills);
      setSubjects(data.subjects);
    }
  }
}, [location.state]);

  /* ---------------------------
     SAVE HANDLER
  ---------------------------- */
  const handleSave = () => {
    const formData = {
      personalInfo,
      accountDetails,
      addressDetails,
      skills,
      subjects,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    navigate("/view");
  };

  return (
    <PageContainer
      title="User Profile"
      subtitle="Create or edit user information"
    >
      <ProfilePhotoUpload />

      <PersonalInfo data={personalInfo} onChange={setPersonalInfo} />
      <AccountDetails
        data={accountDetails}
        onChange={setAccountDetails}
      />
      <AddressDetails
        data={addressDetails}
        onChange={setAddressDetails}
      />

      <SkillsSection
        skills={skills}
        onAddSkill={(s) => setSkills([...skills, s])}
        onRemoveSkill={(s) =>
          setSkills(skills.filter((k) => k !== s))
        }
      />

      <SubjectSection
        subjects={subjects}
        onAddSubject={(s) => setSubjects([...subjects, s])}
        onRemoveSubject={(s) =>
          setSubjects(subjects.filter((k) => k !== s))
        }
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </Box>
    </PageContainer>
  );
}

export default UserForm;
