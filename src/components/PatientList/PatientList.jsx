import React from "react";
import dots from "src/assets/horizontalDots.svg";
import search from "src/assets/search.svg";
import styles from "./PatientList.module.scss";
const PatientList = ({ data, setSelectedPatient, selectedPatient }) => {
  return (
    <div className={styles.patientWrapper}>
      <div className={styles.header}>
        <div className={styles.heading}>Patients</div>
        <div>
          <img src={search} alt="search" height={18} width={18} />
        </div>
      </div>
      <div className={`${styles.content}`}>
        {data?.length > 0 &&
          data.map((patient) => (
            <div
              key={patient?.phone_number}
              className={`${styles.patientDiv} ${
                selectedPatient?.phone_number === patient?.phone_number
                  ? styles.selected
                  : ""
              }`}
              onClick={() => {
                setSelectedPatient(patient);
              }}
            >
              <div className="d-flex">
                <img
                  src={patient.profile_picture}
                  alt={patient.name}
                  height={48}
                  width={48}
                />

                <div className={`${styles.patientDetails} ms-2`}>
                  <span className={`${styles.name}`}>{patient.name}</span>
                  <span
                    className={styles.detail}
                  >{`${patient.gender}, ${patient.age}`}</span>
                </div>
              </div>
              <div>
                <img src={dots} alt="dots" width={18} height={4} />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default PatientList;
