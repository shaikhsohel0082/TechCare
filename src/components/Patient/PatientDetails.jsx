import React from "react";
import styles from "./Patient.module.scss";
const PatientDetails = ({ logo, title, value }) => {
  return (
    <div className={`${styles.patientDetails} mb-4 ms-3 mt-3`}>
      <div>
        <img src={logo} />
      </div>
      <div className="ms-2">
        <span className={styles.title}>{title}</span>
        <span className={styles.value}>{value}</span>
      </div>
    </div>
  );
};

export default PatientDetails;
