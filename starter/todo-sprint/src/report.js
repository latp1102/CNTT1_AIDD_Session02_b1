/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    const due = typeof t.due === 'string' ? t.due.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || due >= today) continue;
    const rawAssignee = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const assignee = rawAssignee || 'Chưa giao';
    result[assignee] = (Object.prototype.hasOwnProperty.call(result, assignee) ? result[assignee] : 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
