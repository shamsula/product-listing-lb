import { CLASSES, LABELS } from "./constants";
import "./EmptyState.scss";

const EmptyState = () => {
  return (
    <div className={CLASSES.root}>
      <p className={CLASSES.message}>{LABELS.message}</p>
    </div>
  );
};

export default EmptyState;