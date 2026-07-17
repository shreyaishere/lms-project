import styles from "./Newsletter.module.css";

function Newsletter() {
  return (
    <section className={styles.section}>
      <div className="container">

        <div className={styles.box}>

          <h2>
            Subscribe For Learning Updates
          </h2>

          <p>
            Get free resources, webinars and exclusive offers directly in your inbox.
          </p>

          <div className={styles.form}>

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              Subscribe
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;