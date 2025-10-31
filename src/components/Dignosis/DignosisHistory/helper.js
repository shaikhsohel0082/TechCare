/** blood pressure in mmHg**/
const SYSTOLIC_UPPER_LIMIT = 120;
const DIASTOLIC_LOWWER_LIMIT = 80;

/**Heart Rate in bpm (beats per minute) **/
const MAX_HEART_RATE = 100;
const MIN_HEART_RATE = 60;

/***Respiratory rate in bPM ( breaths per minute) **/
const MAX_RESPIRATORY_RATE = 20;
const MIN_RESPIRATORY_RATE = 12;

/** temparature in Fahrenheit o^F***/
const MAX_BODY_TEMPARATURE = 99;
const MIN_BODY_TEMPARATURE = 97;
function checkPatientBP(type, value) {
  if (type === "systolic") {
    if (value > SYSTOLIC_UPPER_LIMIT) {
      return "higher";
    } else {
      return "normal";
    }
  } else if (type === "diastolic") {
    if (value < DIASTOLIC_LOWWER_LIMIT) {
      return "lower";
    } else {
      return "normal";
    }
  }
}

function checkPatientHeartRate(averageValue) {
  if (averageValue < MIN_HEART_RATE) {
    return "lower";
  } else if (averageValue > MAX_HEART_RATE) {
    return "higher";
  } else return "normal";
}

function checkPatientRespiratoryRate(averageValue) {
  if (averageValue < MIN_RESPIRATORY_RATE) {
    return "lower";
  } else if (averageValue > MAX_RESPIRATORY_RATE) {
    return "higher";
  } else return "normal";
}
function checkPatientBodyTemparature(averageValue) {
  if (averageValue < MIN_BODY_TEMPARATURE) {
    return "lower";
  } else if (averageValue > MAX_BODY_TEMPARATURE) {
    return "higher";
  } else return "normal";
}
function calculateAverage(values) {
    if (!Array.isArray(values) || values.length === 0) return 0;
    const sum = values.reduce((acc, curr) => acc + curr, 0);
    const avg = sum / values.length;
    return avg.toFixed(2); 
  }
  
export {
  checkPatientBP,
  checkPatientHeartRate,
  checkPatientRespiratoryRate,
  checkPatientBodyTemparature,
  calculateAverage
};
