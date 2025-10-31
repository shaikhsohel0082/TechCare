import React, { useEffect, useState } from "react";
import Dignosis from "../Dignosis/Dignosis";
import LabResult from "../LabResult/LabResult";
import Navbar from "../Navabar/Navbar";
import Patient from "../Patient/Patient";
import PatientList from "../PatientList/PatientList";
import styles from "./Home.module.scss";
import { usePatientData } from "./usePatientData";
import loader from "src/assets/loading.gif";
const Home = () => {
  const { data, status } = usePatientData();
  const [selectedPatient, setSelectedPatient] = useState(null);

  /** set selected patient when data is fetched **/
  useEffect(() => {
    if (selectedPatient === null && data && data.length) {
      setSelectedPatient(data[0]);
    }
  }, [data]);

  return (
    <>
      {status === "pending" ? (
        <div className={`${styles.loading}`}>
          <img src={loader} height={200} />
          <div className={styles.loaderText}>Loading...</div>
        </div>
      ) : status === "error" ? (
        <div className={`${styles.errorText} text-danger`}>
          Error loading content...
        </div>
      ) : (
        <div className={`${styles.home}`}>
          <Navbar />
          <div className={`${styles.mainContent}`}>
            <PatientList
              data={data}
              setSelectedPatient={setSelectedPatient}
              selectedPatient={selectedPatient}
            />
            <Dignosis selectedPatient={selectedPatient} />
            <div className={styles.patientContainer}>
              <Patient selectedPatient={selectedPatient} />
              <LabResult selectedPatient={selectedPatient} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
