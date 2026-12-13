import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section>
      <h2>Раздел не найден</h2>
      <Link to="/">Вернуться к списку проектов</Link>
    </section>
  );
}
