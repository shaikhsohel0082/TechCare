import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import styles from "./DignosisHistory.module.scss";
import downArrow from "src/assets/arrowDown.svg";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
  Title,
} from "chart.js";
import { calculateAverage, checkPatientBP } from "./helper";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
  Title
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false, // hides the top label section
    },
  },
  elements: {
    point: {
      radius: 0, // hides the round dots on the line
    },
  },
  scales: {
    x: {
      grid: {
        display: false, // hides vertical lines
      },
    },
    y: {
      min: 60,
      max: 180,
      ticks: {
        stepSize: 20,
      },
      grid: {
        display: true,
        color: "#e6d5f6", // optional
      },
    },
  },
};

const Chart = ({ diagnosticHistory }) => {
  const labels = useMemo(() => {
    if (!diagnosticHistory) return [];
    return diagnosticHistory
      .slice(0, 6)
      .map(
        (history) => `${String(history?.month).slice(0, 3)}, ${history.year}`
      );
  }, [diagnosticHistory]);

  const systolicData = useMemo(() => {
    if (!diagnosticHistory) return [];
    return diagnosticHistory
      .slice(0, 6)
      .map((history) => history?.blood_pressure?.systolic?.value);
  }, [diagnosticHistory]);

  const diastolicData = useMemo(() => {
    if (!diagnosticHistory) return [];
    return diagnosticHistory
      .slice(0, 6)
      .map((history) => history?.blood_pressure?.diastolic?.value);
  }, [diagnosticHistory]);
  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: "#E61C87",
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#8B2FE3",
        backgroundColor: "#8B2FE3",
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: "#8B2FE3",
      },
    ],
  };
  const systolicAvg = calculateAverage(systolicData);
  const diastolicAvg = calculateAverage(diastolicData);
  return (
    <div className="d-flex">
      <div
        style={{
          background: "#F4F0FE",
          borderRadius: "15px",
          padding: "20px",
          maxWidth: "502px",
          maxHeight: "298px",
        }}
      >
        <div className={`${styles.chartHeader}`}>
          <h4>Blood Pressure</h4>
          <div className={styles.text}>
            Last 6 months{" "}
            <span className="ms-1">
              <img src={downArrow} />
            </span>
          </div>
        </div>
        <Line data={data} options={options} />
      </div>
      <div className={styles.chartRightSection}>
        <div className="d-flex">
          <div className={`${styles.systolic}`}></div>
          <div className="ms-2">Systolic</div>
        </div>
        <div className={`${styles.value} my-2`}>{systolicAvg}</div>
        <div className={styles.note}>
          {checkPatientBP("systolic", systolicAvg) === "lower" ? (
            <span>
              <i className="fa-solid fa-caret-down me-2"></i> Lower than Average
            </span>
          ) : checkPatientBP("systolic", systolicAvg) === "higher" ? (
            <span>
              <i className="fa-solid fa-caret-up me-2"></i> Higher than Average
            </span>
          ) : (
            "Normal"
          )}
        </div>
        <hr></hr>
        <div className="d-flex">
          <div className={`${styles.diastolic}`}></div>
          <div className="ms-2">Diastolic</div>
        </div>
        <div className={`${styles.value} my-2`}>{diastolicAvg}</div>
        <div className={styles.note}>
          <i className="fa-solid fa-caret-down me-2"></i> Lower than Average
        </div>
      </div>
    </div>
  );
};

export default Chart;
