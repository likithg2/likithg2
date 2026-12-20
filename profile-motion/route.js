// Visit only occupied weeks vertically. Cross empty weeks in a straight line.
function calendarRoute(days) {
  const columns = new Map();
  for (const day of days) {
    const x = day.cellIndex;
    if (!columns.has(x)) columns.set(x, []);
    columns.get(x).push(day);
  }
  const week = [...columns.keys()].sort((a,b)=>a-b).map(x=>columns.get(x));
  const active = day => Number(day.dataset.level) > 0;
  const last = week.findLastIndex(col => col.some(active));
  if (last < 0) return [];
  const path = [];
  const row = d => d.parentElement.sectionRowIndex;
  let y = row(week[0][0]);
  for (const [index,col] of week.slice(0,last+1).entries()) {
    // Partial first and last weeks have no cells for out-of-range dates.
    const first = row(col[0]), end = row(col.at(-1));
    y = Math.min(end,Math.max(y,first));
    const visit = to => {
      while (y !== to) {
        y += Math.sign(to-y);
        path.push(col[y-first]);
      }
    };
    path.push(col[y-first]);
    if (col.some(active) || first>0) visit(y===first ? end : first);
    if (index+1===last && y>row(week[last].at(-1))) visit(0);
  }
  return path;
}
if (typeof module !== 'undefined') module.exports = calendarRoute;
