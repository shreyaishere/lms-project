import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import AuthCard from "../../components/AuthCard/AuthCard";
import ProgressStepper from "../../components/ProgressStepper/ProgressStepper";
import RoleSelector from "../../components/RoleSelector/RoleSelector";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

import styles from "./RegisterStep1.module.css";

function RegisterStep1() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const continueHandler = () => {
    navigate("/register/details", {
      state: {
        role,
      },
    });
  };

  return (
    <div className={styles.wrapper}>
      <AuthCard>
        <div className="upper">
          <Link to="/login" className={styles.back}>
            <FaArrowLeft />
          </Link>

          <h1>Create Account</h1>
        </div>

        <p>Step 1 of 3</p>

        <ProgressStepper step={1} />

        <div className={styles.body}>
          <h2>Choose Your Role</h2>

          <RoleSelector selectedRole={role} onSelect={setRole} />

          <div className={styles.button}>
            <PrimaryButton onClick={continueHandler}>Continue →</PrimaryButton>
          </div>

          <p className={styles.login}>
            Already have an account?
            <Link to="/login">Sign In</Link>
          </p>
        </div>
      </AuthCard>
    </div>
  );
}

export default RegisterStep1;
