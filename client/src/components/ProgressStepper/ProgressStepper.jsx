import styles from "./ProgressStepper.module.css";

function ProgressStepper({ step }) {

return(

<div className={styles.stepper}>

<div
className={`${styles.line} ${step>=1?styles.active:""}`}
/>

<div
className={`${styles.line} ${step>=2?styles.active:""}`}
/>

<div
className={`${styles.line} ${step>=3?styles.active:""}`}
/>

</div>

);

}

export default ProgressStepper;