import { CLASSES, LABELS, SKELETON_COUNT } from "./constants";
import "./LoadingState.scss";

const SKELETON_KEYS = Array.from({ length: SKELETON_COUNT }, (_, i) => `skeleton-${i}`);

const LoadingState = () => {
  return (
    <div className={CLASSES.root} role="status" aria-label={LABELS.loading}>
      {SKELETON_KEYS.map((key) => (
        <div key={key} className={CLASSES.tile} aria-hidden="true">
          <div className={CLASSES.image} />
          <div className={CLASSES.line} />
          <div className={CLASSES.lineShort} />
        </div>
      ))}
    </div>
  );
};

export default LoadingState;