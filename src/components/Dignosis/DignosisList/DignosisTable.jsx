import React from "react";
import styles from "./DignosisList.module.scss";
const DignosisTable = ({ tableHeading, tableRow }) => {
  return (
    <>
      <div className={styles.tableHeading}>
        {tableHeading.map((heading) => (
          <div key={heading.key} style={{ width: heading.width }}>
            {heading.title}
          </div>
        ))}
      </div>
    <div className={`${styles.row}`}>
      {tableRow?.map((row, index) => (
        <div key={index} className={styles.tableRow}>
          {tableHeading.map((heading) => (
            <div key={heading.key} style={{ width: heading.width }}>
              {row[heading.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
    </>
  );
};

export default DignosisTable;
