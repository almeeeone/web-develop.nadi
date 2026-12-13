import { getStatusLabel } from "../utils/format.js";

export default function StatusBadge({ status }) {
  return <span className={"badge badge--" + status}>{getStatusLabel(status)}</span>;
}
