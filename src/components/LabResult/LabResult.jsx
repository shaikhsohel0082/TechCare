import React from "react";
import download from "src/assets/download.svg";
import styles from "./LabResult.module.scss";

const LabResult = ({selectedPatient}) => {
  
  return (
    <div className={`${styles.labResult}`}>
      <h5 className={`${styles.heading}`}>Lab Results</h5>
      <div className={`${styles.report}`}>
      {selectedPatient?.lab_results.map((report) => (
        <div key={report} className={`${styles.reportWrapper}`}>
          <div>{report}</div>
          <div>
            <img src={download} height={20} width={20}/>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
};

export default LabResult;
