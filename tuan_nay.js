// Danh sách T1–T8 chép từ bản C1 có trong src/script.js.
const tasks = [
    { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
    { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
    { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
    { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
    { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
    { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
    { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
    { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

function dateLocal(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function thisWeek(tasks, now) {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    const from = dateLocal(start);
    const until = dateLocal(end);
    return tasks.filter(task => !task.done && task.due !== null
        && task.due >= from && task.due < until);
}

// Date dùng các thành phần số để diễn giải theo giờ máy.
const cases = [
    { label: 'Chủ nhật 06/12 23:59', now: new Date(2026, 11, 6, 23, 59), expected: ['T1'] },
    { label: 'Thứ Hai 07/12 00:00', now: new Date(2026, 11, 7, 0, 0), expected: ['T2', 'T4', 'T6'] },
    { label: 'Thứ Hai 07/12 05:00', now: new Date(2026, 11, 7, 5, 0), expected: ['T2', 'T4', 'T6'] },
    { label: 'Thứ Hai 07/12 09:00', now: new Date(2026, 11, 7, 9, 0), expected: ['T2', 'T4', 'T6'] },
    { label: 'Thứ Tư 09/12 09:00', now: new Date(2026, 11, 9, 9, 0), expected: ['T2', 'T4', 'T6'] },
    { label: 'Chủ nhật 13/12 23:59', now: new Date(2026, 11, 13, 23, 59), expected: ['T2', 'T4', 'T6'] },
    { label: 'Thứ Hai 14/12 00:00', now: new Date(2026, 11, 14, 0, 0), expected: [] },
    { label: 'Thứ Sáu 01/01/2027 05:00', now: new Date(2027, 0, 1, 5, 0), expected: ['T7'] },
];

module.exports = { thisWeek, cases };

if (require.main === module) {
    for (const row of cases) {
        const actual = thisWeek(tasks, row.now).map(task => task.id);
        const passed = JSON.stringify(actual) === JSON.stringify(row.expected);
        console.log(`${row.label} | mong đợi: ${row.expected.join(', ') || '(rỗng)'} | thực tế: ${actual.join(', ') || '(rỗng)'} | ${passed ? 'ĐẠT' : 'SAI'}`);
        if (!passed) process.exitCode = 1;
    }
}
