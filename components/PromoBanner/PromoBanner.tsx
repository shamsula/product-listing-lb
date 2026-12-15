import { CLASSES, LABELS } from "./constants";
import "./PromoBanner.scss";

const PromoBanner = () => {
  return (
    <section className={CLASSES.root}>
      <h2 className={CLASSES.title}>{LABELS.title}</h2>
      <p className={CLASSES.text}>{LABELS.text}</p>
    </section>
  );
};

export default PromoBanner;