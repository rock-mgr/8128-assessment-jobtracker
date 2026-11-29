import { useMemo, useState } from 'react';

function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export default function ApplicationCalendar({
  applications,
  activeDate,
  selectedDate,
  onHoverDate,
  onSelectDate,
}) {
  const [monthOffset, setMonthOffset] = useState(0);
  const monthDate = useMemo(() => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() + monthOffset);
    return date;
  }, [monthOffset]);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayFirstOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const applicationsByDate = applications.reduce((groups, application) => {
    groups[application.dateApplied] = [...(groups[application.dateApplied] || []), application];
    return groups;
  }, {});
  const cells = [
    ...Array.from({ length: mondayFirstOffset }, (_, index) => ({ key: `empty-${index}` })),
    ...Array.from({ length: daysInMonth }, (_, index) => ({
      key: dateKey(year, month, index + 1),
      day: index + 1,
      date: dateKey(year, month, index + 1),
    })),
  ];

  while (cells.length % 7) cells.push({ key: `empty-end-${cells.length}` });

  return (
    <section className="side-panel card border-0 p-3 p-md-4 mb-3" aria-label="Application calendar">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <p className="eyebrow mb-1">APPLICATION DATES</p>
          <h2 className="h5 mb-0">
            {monthDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
          </h2>
        </div>
        <div className="d-flex gap-1">
          <button className="calendar-nav" type="button" aria-label="Previous month" onClick={() => setMonthOffset(monthOffset - 1)}>‹</button>
          <button className="calendar-nav" type="button" aria-label="Next month" onClick={() => setMonthOffset(monthOffset + 1)}>›</button>
        </div>
      </div>
      <div className="calendar-grid calendar-weekdays" aria-hidden="true">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
      </div>
      <div className="calendar-grid">
        {cells.map((cell) => {
          if (!cell.day) return <span className="calendar-empty" key={cell.key} />;
          const dateApplications = applicationsByDate[cell.date] || [];
          const hasPriority = dateApplications.some((application) => application.isPriority);
          const isActive = activeDate === cell.date;
          const isSelected = selectedDate === cell.date;
          return (
            <button
              className={`calendar-day${dateApplications.length ? ' has-applications' : ''}${hasPriority ? ' has-priority' : ''}${isActive ? ' is-active' : ''}${isSelected ? ' is-selected' : ''}`}
              type="button"
              key={cell.key}
              aria-label={`${cell.date}${dateApplications.length ? `, ${dateApplications.length} application${dateApplications.length === 1 ? '' : 's'}` : ''}${hasPriority ? ', priority application' : ''}`}
              aria-pressed={isSelected}
              title={dateApplications.map((application) => `${application.company}: ${application.jobTitle}`).join('\n') || cell.date}
              onMouseEnter={() => onHoverDate(cell.date)}
              onMouseLeave={() => onHoverDate('')}
              onFocus={() => onHoverDate(cell.date)}
              onBlur={() => onHoverDate('')}
              onClick={() => onSelectDate(isSelected ? '' : cell.date)}
            >
              {cell.day}
              {dateApplications.length > 0 && <span className="calendar-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className="calendar-legend mt-3">
        <span><i className="legend-dot" /> Application</span>
        <span><i className="legend-dot legend-priority" /> Starred</span>
      </div>
      {selectedDate && (
        <button className="btn btn-link btn-sm p-0 mt-2 align-self-start" type="button" onClick={() => onSelectDate('')}>
          Clear selected date
        </button>
      )}
    </section>
  );
}
