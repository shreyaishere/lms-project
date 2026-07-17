import styles from "./Navbar.module.css";
import Logo from "../Logo/Logo";

function Navbar() {
  return (
    <header className={styles.header}>

      <div className="container">

        <div className={styles.wrapper}>

          <Logo />

          <nav>

            <ul>

              <li><a href="/">Home</a></li>

              <li><a href="/">Courses</a></li>

              <li><a href="/">Placements</a></li>

              <li><a href="/">Success Stories</a></li>

              <li><a href="/">Pricing</a></li>

              <li><a href="/">Blog</a></li>

              <li><a href="/">Contact</a></li>

            </ul>

          </nav>

          <div className={styles.buttons}>

            <button className={styles.login}>
              Login
            </button>

            <button className={styles.register}>
              Register
            </button>

            <button className={styles.demo}>
              Book Free Demo
            </button>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;