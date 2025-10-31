import React from "react";
import styles from "./DignosisList.module.scss";
import DignosisTable from "./DignosisTable";
const DignosisList = ({ diagnosticList }) => {
  const heading = [
    {
      key: "name",
      title: "Problem/Diagnosis",
      width: "35%",
    },
    {
      key: "description",
      title: "Description",
      width: "63%",
    },
    {
      key: "status",
      title: "Status",
      width: "22%",
    },
  ];

  return (
    <div className={`${styles.dignosisList}`}>
      <h5 className={styles.heading}>Diagnostic List</h5>
      <DignosisTable tableHeading={heading} tableRow={diagnosticList} />
    </div>
  );
};

export default DignosisList;
