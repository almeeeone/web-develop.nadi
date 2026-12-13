import { NavLink, useMatch } from "react-router-dom";

function navClass(isActive) {
  return isActive ? "nav__link nav__link--active" : "nav__link";
}

export default function Navigation() {
  const isProjectPage = Boolean(useMatch("/projects/:id"));

  return (
    <nav className="nav" aria-label="Основная навигация">
      <NavLink to="/" end className={({ isActive }) => navClass(isActive || isProjectPage)}>Проекты</NavLink>
      <NavLink to="/tasks" className={({ isActive }) => navClass(isActive)}>Мои задачи</NavLink>
      <NavLink to="/reports" className={({ isActive }) => navClass(isActive)}>Отчёты</NavLink>
    </nav>
  );
}
