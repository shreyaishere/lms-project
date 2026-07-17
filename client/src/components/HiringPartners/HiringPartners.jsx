import styles from "./HiringPartners.module.css";

const companies = [
  "Google",
  "Amazon",
  "Microsoft",
  "Meta",
  "Adobe",
  "Infosys",
  "TCS",
  "Wipro"
];

function HiringPartners() {
  return (
    <section className={styles.section}>
      <div className="container">

        <h2>Trusted By Hiring Partners</h2>

        <div className={styles.grid}>
          {companies.map((company,index)=>(
            <div className={styles.logo} key={index}>
              {company}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HiringPartners;