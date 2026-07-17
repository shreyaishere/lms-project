import styles from "./Stats.module.css";

const stats = [
  {
    number: "50,000+",
    title: "Students Trained",
  },
  {
    number: "300+",
    title: "Hiring Partners",
  },
  {
    number: "100+",
    title: "Expert Trainers",
  },
  {
    number: "98%",
    title: "Placement Rate",
  },
];

function Stats() {
  return (
    <section className={styles.stats}>

      <div className="container">

        <div className={styles.grid}>

          {stats.map((item, index) => (

            <div className={styles.card} key={index}>

              <h2>{item.number}</h2>

              <p>{item.title}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;