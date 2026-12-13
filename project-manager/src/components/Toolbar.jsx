export default function Toolbar({ query, status, sort, onQueryChange, onStatusChange, onSortChange }) {
  return (
    <div className="toolbar">
      <label>
        Поиск по названию
        <input
          type="search"
          className="toolbar__search"
          placeholder="Поиск по названию проекта"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label>
        Статус
        <select
          className="toolbar__select"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">Все статусы</option>
          <option value="new">Новые</option>
          <option value="in-progress">В работе</option>
          <option value="done">Завершённые</option>
        </select>
      </label>
      <label>
        Сортировка
        <select className="toolbar__sort" value={sort} onChange={event => onSortChange(event.target.value)}>
          <option value="deadline">По сроку</option>
          <option value="title">По названию</option>
          <option value="progress">По готовности</option>
        </select>
      </label>
    </div>
  );
}
