import React from "react";
import styles from "./DignosisHistory.module.scss";
const ShowHistory = ({
  title,
  value,
  image,
  note,
  backgroundColor,
  dropdown,
}) => {
  return (
    <div
      className={styles.historyCom}
      style={{ backgroundColor: backgroundColor }}
    >
      <img src={image} className={styles.symbol} />
      <div>
        <span className={`${styles.title}`}>{title}</span>
        <span className={`${styles.value} mb-2`}>{value}</span>
        <span className={`${styles.note}`}>
          {" "}
          {dropdown && <i className={`fa-solid fa-caret-${dropdown} me-1`}></i>}
          {note}
        </span>
      </div>
    </div>
  );
};

export default ShowHistory;
