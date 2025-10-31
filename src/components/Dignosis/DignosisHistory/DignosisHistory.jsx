import React, { useMemo } from "react";
import HeartBPM from "src/assets/HeartBPM.svg";
import RespiratoryRate from "src/assets/respiratoryRate.svg";
import temperature from "src/assets/temperature.svg";
import Chart from "./Chart";
import styles from "./DignosisHistory.module.scss";
import ShowHistory from "./ShowHistory";
import {
  calculateAverage,
  checkPatientBodyTemparature,
  checkPatientHeartRate,
  checkPatientRespiratoryRate,
} from "./helper";
const DignosisHistory = ({ diagnosticHistory }) => {
  const heartRate = useMemo(() => {
    return diagnosticHistory?.map((history) => history?.heart_rate?.value);
  }, [diagnosticHistory]);

  const heartRateAvg = calculateAverage(heartRate);

  const respiratoryRate = useMemo(() => {
    return diagnosticHistory?.map(
      (history) => history?.respiratory_rate?.value
    );
  }, [diagnosticHistory]);

  const respiratoryRateAvg = calculateAverage(respiratoryRate);

  const bodyTemparature = useMemo(() => {
    return diagnosticHistory?.map((history) => history?.temperature?.value);
  }, [diagnosticHistory]);

  const temparatureAvg = calculateAverage(bodyTemparature);
  return (
    <div className={styles.dignosisHistoryWrapper}>
      <h5 className={styles.heading}>Diagnosis History</h5>
      <div className={`${styles.chartContainer}`}>
        <Chart diagnosticHistory={diagnosticHistory} />
      </div>
      <div className="d-flex justify-content-between">
        <ShowHistory
          title={"Respiratory Rate"}
          value={`${respiratoryRateAvg} bpm`}
          note={
            checkPatientRespiratoryRate(respiratoryRateAvg) === "higher"
              ? "Higher than average"
              : checkPatientRespiratoryRate(respiratoryRateAvg) === "lower"
              ? "Lower than average"
              : "Normal"
          }
          image={RespiratoryRate}
          backgroundColor={"#E0F3FA"}
          dropdown={
            checkPatientRespiratoryRate(respiratoryRateAvg) === "higher"
              ? "up"
              : checkPatientRespiratoryRate(respiratoryRateAvg) === "lower"
              ? "down"
              : null
          }
        />
        <ShowHistory
          title={"Temperature"}
          value={`${temparatureAvg}°F`}
          note={
            checkPatientBodyTemparature(temparatureAvg) === "higher"
              ? "Higher than average"
              : checkPatientBodyTemparature(temparatureAvg) === "lower"
              ? "Lower than average"
              : "Normal"
          }
          image={temperature}
          backgroundColor={"#FFE6E9"}
          dropdown={
            checkPatientBodyTemparature(temparatureAvg) === "higher"
              ? "up"
              : checkPatientBodyTemparature(temparatureAvg) === "lower"
              ? "down"
              : null
          }
        />
        <ShowHistory
          title={"Heart Rate"}
          value={`${heartRateAvg} bpm`}
          note={
            checkPatientHeartRate(heartRateAvg) === "higher"
              ? "Higher than average"
              : checkPatientHeartRate(heartRateAvg) === "lower"
              ? "Lower than average"
              : "Normal"
          }
          image={HeartBPM}
          backgroundColor={"#FFE6F1"}
          dropdown={
            checkPatientHeartRate(heartRateAvg) === "higher"
              ? "up"
              : checkPatientHeartRate(heartRateAvg) === "lower"
              ? "down"
              : null
          }
        />
      </div>
    </div>
  );
};

export default DignosisHistory;
