import { FaShoppingBag } from "react-icons/fa";
import styles from "./FloatingCart.module.css";

function FloatingCart() {
  return (
    <button className={styles.cart}>
      <FaShoppingBag />
    </button>
  );
}

export default FloatingCart;