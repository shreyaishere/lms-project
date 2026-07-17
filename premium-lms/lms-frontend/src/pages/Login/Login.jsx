import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowLeft,
  FaGoogle,
  FaLinkedinIn,
  FaGraduationCap,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

import AuthLayout from "../../components/AuthLayout/AuthLayout";
import AuthCard from "../../components/AuthCard/AuthCard";
import RoleSelector from "../../components/RoleSelector/RoleSelector";
import FormInput from "../../components/FormInput/FormInput";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

import styles from "./Login.module.css";

function Login() {
  const [role, setRole] = useState("student");

  const leftContent = (
    <div className={styles.leftContent}>
      <div className={styles.logoBox}>
        <FaGraduationCap />
      </div>

      <h1>Welcome Back!</h1>

      <p>
        Continue your learning journey with AI-powered personalization and
        expert mentorship.
      </p>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <h2>50K+</h2>
          <span>Students</span>
        </div>

        <div className={styles.statCard}>
          <h2>100+</h2>
          <span>Courses</span>
        </div>

        <div className={styles.statCard}>
          <h2>98%</h2>
          <span>Placement</span>
        </div>

        <div className={styles.statCard}>
          <h2>300+</h2>
          <span>Partners</span>
        </div>
      </div>
    </div>
  );

  // right
  const rightContent = (
    <AuthCard>
      <div className="upper-login-card">
        <Link to="/" className={styles.back}>
          <FaArrowLeft />
        </Link>
        <h2 className={styles.heading}>Welcome Back</h2>
      </div>

      <p className={styles.subHeading}>
        Sign in to continue your learning journey
      </p>

      <RoleSelector selectedRole={role} onSelect={setRole} />

      <div className={styles.formArea}>
        <FormInput
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          icon={<FaEnvelope />}
        />

        <PasswordInput label="Password" />

        <div className={styles.options}>
          <label className={styles.checkbox}>
            <input type="checkbox" />
            Remember me
          </label>

          <button className={styles.forgot}>Forgot Password?</button>
        </div>

        <PrimaryButton>Sign In</PrimaryButton>

        <div className={styles.divider}>
          <span>OR CONTINUE WITH</span>
        </div>

        <div className={styles.socialButtons}>
          <button>
            <FaGoogle />
            Google
          </button>

          <button>
            <FaWhatsapp />
            Whatsapp
          </button>

          <button>
            <FaLinkedinIn />
            LinkedIn
          </button>
        </div>

        <p className={styles.register}>
          New here?
          <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </AuthCard>
  );

  return <AuthLayout leftContent={leftContent} rightContent={rightContent} />;
}

export default Login;

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaGoogle,
//   FaLinkedinIn,
//   FaGraduationCap,
//   FaEnvelope,
// } from "react-icons/fa";

// import AuthLayout from "../../components/AuthLayout/AuthLayout";
// import AuthCard from "../../components/AuthCard/AuthCard";
// import RoleSelector from "../../components/RoleSelector/RoleSelector";
// import FormInput from "../../components/FormInput/FormInput";
// import PasswordInput from "../../components/PasswordInput/PasswordInput";
// import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

// import styles from "./Login.module.css";

// function Login() {
//   const [role, setRole] = useState("student");

//   const leftContent = (
//     <div className={styles.leftContent}>
//       <div className={styles.logoBox}>
//         <FaGraduationCap />
//       </div>

//       <h1>Welcome Back!</h1>

//       <p>
//         Continue your learning journey with AI-powered personalization and
//         expert mentorship.
//       </p>

//       <div className={styles.stats}>
//         <div className={styles.statCard}>
//           <h2>50K+</h2>
//           <span>Students</span>
//         </div>

//         <div className={styles.statCard}>
//           <h2>100+</h2>
//           <span>Courses</span>
//         </div>

//         <div className={styles.statCard}>
//           <h2>98%</h2>
//           <span>Placement</span>
//         </div>

//         <div className={styles.statCard}>
//           <h2>300+</h2>
//           <span>Partners</span>
//         </div>
//       </div>
//     </div>
//   );

//   const rightContent = (
//     <AuthCard>
//       <Link to="/" className={styles.back}>
//         <FaArrowLeft />
//       </Link>

//       <h1 className={styles.heading}>Sign In</h1>

//       <p className={styles.subHeading}>Choose your role and login</p>

//       <RoleSelector selectedRole={role} onSelect={setRole} />

//       <div className={styles.formArea}>
//         <FormInput
//           label="Email Address"
//           type="email"
//           placeholder="you@example.com"
//           icon={<FaEnvelope />}
//         />

//         <PasswordInput label="Password" />

//         <div className={styles.options}>
//           <label className={styles.checkbox}>
//             <input type="checkbox" />
//             Remember me
//           </label>

//           <button className={styles.forgot}>Forgot password?</button>
//         </div>

//         <PrimaryButton>
//           Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
//         </PrimaryButton>

//         <div className={styles.divider}>
//           <span>or continue with</span>
//         </div>

//         <div className={styles.socialButtons}>
//           <button>
//             <FaGoogle />
//             Google
//           </button>

//           <button>
//             <FaLinkedinIn />
//             LinkedIn
//           </button>
//         </div>

//         <p className={styles.register}>
//           New here?
//           <Link to="/register">Create an account</Link>
//         </p>
//       </div>
//     </AuthCard>
//   );

//   return <AuthLayout leftContent={leftContent} rightContent={rightContent} />;
// }

// export default Login;
