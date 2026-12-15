import { CLASSES, LABELS } from "./constants";
import "./ErrorState.scss";

type ErrorStateProps = {
  onRetry: () => void;
};

const ErrorState = ({ onRetry }: ErrorStateProps) => {
  return (
    <div className={CLASSES.root} role="alert">
      <p className={CLASSES.message}>{LABELS.message}</p>
      <button type="button" className={CLASSES.retry} onClick={onRetry}>
        {LABELS.retry}
      </button>
    </div>
  );
};

export default ErrorState;