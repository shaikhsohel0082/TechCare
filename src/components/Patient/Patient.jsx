import React from "react";
import BirthIcon from "src/assets/BirthIcon.svg";
import FemaleIcon from "src/assets/FemaleIcon.svg";
import InsuranceIcon from "src/assets/InsuranceIcon.svg";
import PhoneIcon from "src/assets/PhoneIcon.svg";
import styles from "./Patient.module.scss";
import PatientDetails from "./PatientDetails";
const Patient = ({ selectedPatient }) => {
  if (!selectedPatient) return null;
  const details = [
    {
      logo: BirthIcon,
      title: "Date Of Birth",
      value: selectedPatient.date_of_birth,
    },
    {
      logo: FemaleIcon,
      title: "Gender",
      value: selectedPatient.gender,
    },
    {
      logo: PhoneIcon,
      title: "Contact Info.",
      value: selectedPatient.phone_number,
    },
    {
      logo: PhoneIcon,
      title: "Emergency Contacts",
      value: selectedPatient.emergency_contact,
    },
    {
      logo: InsuranceIcon,
      title: "Insurance Provider",
      value: selectedPatient.insurance_type,
    },
  ];
  return (
    <div className={`${styles.patientWrapper}`}>
      <div className={styles.patientImg}>
        <img src={selectedPatient.profile_picture} height={200} width={200} />
      </div>
      <div className={`${styles.patientName} w-100 mt-2`}>{selectedPatient.name}</div>
      {details.map((detail) => (
        <PatientDetails
          key={detail.value}
          logo={detail.logo}
          title={detail.title}
          value={detail.value}
        />
      ))}
      <div className={`${styles.showAllBtn}`}>Show All Information</div>
    </div>
  );
};

export default Patient;
