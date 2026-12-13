import { getProgress } from "../utils/format.js";

export default function ProgressBar({ done, total }) {
  const percent = getProgress(done, total);

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="Готовность проекта"
      aria-valuenow={percent}
      title={"Готовность " + percent + "%"}
    >
      <div className="progress__bar" style={{ width: percent + "%" }} />
    </div>
  );
}
