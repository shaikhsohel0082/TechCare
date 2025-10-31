import React from 'react'
import DignosisHistory from './DignosisHistory/DignosisHistory'
import DignosisList from './DignosisList/DignosisList'
import styles from "./DignosisList/DignosisList.module.scss"
const Dignosis = ({selectedPatient}) => {
  return (
    <div className={styles.diagnosisMain}>
      <DignosisHistory diagnosticHistory={selectedPatient?.diagnosis_history}/>
      <DignosisList diagnosticList={selectedPatient?.diagnostic_list}/>
    </div>
  )
}

export default Dignosis
