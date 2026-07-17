import styles from "./RoleSelector.module.css";

import {
  FaUserGraduate,
  FaUserFriends,
  FaChalkboardTeacher,
  FaUserShield,
} from "react-icons/fa";

const roles = [
  {
    id: "student",
    title: "Student",
    icon: <FaUserGraduate />,
  },
  {
    id: "parent",
    title: "Parent",
    icon: <FaUserFriends />,
  },
  {
    id: "trainer",
    title: "Trainer",
    icon: <FaChalkboardTeacher />,
  },
  {
    id: "admin",
    title: "Admin",
    icon: <FaUserShield />,
  },
];

function RoleSelector({ selectedRole, onSelect }) {
  return (
    <div className={styles.roles}>
      {roles.map((role) => (
        <button
          type="button"
          key={role.id}
          onClick={() => onSelect(role.id)}
          className={`${styles.roleCard} ${
            selectedRole === role.id ? styles.active : ""
          }`}
        >
          <div className={styles.icon}>{role.icon}</div>

          <span>{role.title}</span>
        </button>
      ))}
    </div>
  );
}

export default RoleSelector;

// import styles from "./RoleSelector.module.css";

// import {
//   FaUserGraduate,
//   FaUserFriends,
//   FaChalkboardTeacher,
//   FaUserShield,
// } from "react-icons/fa";

// const roles = [
//   {
//     id: "student",

//     title: "Student",

//     icon: <FaUserGraduate />,
//   },

//   {
//     id: "trainer",

//     title: "Trainer",

//     icon: <FaChalkboardTeacher />,
//   },

//   {
//     id: "admin",

//     title: "Admin",

//     icon: <FaUserShield />,
//   },

//   {
//     id: "parent",

//     title: "Parent",

//     icon: <FaUserFriends />,
//   },
// ];

// function RoleSelector({
//   selectedRole,

//   onSelect,
// }) {
//   return (
//     <div className={styles.grid}>
//       {roles.map((role) => (
//         <div
//           key={role.id}
//           className={`${styles.card}
// ${selectedRole === role.id ? styles.active : ""}`}
//           onClick={() => onSelect(role.id)}
//         >
//           <div>{role.icon}</div>

//           <h4>{role.title}</h4>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default RoleSelector;
