// 招聘数据文件 - 每天修改下面数字即可
window.dashboardData = {
    date: "2026-06-25",          // 修改为当天日期
    activeJobs: 30,              // 活跃岗位数
    resumeHigh: 163,             // ≥80分简历数
    resumeLow: 311,              // 60-79分简历数
    inviteHigh: 22,              // ≥80分邀约数
    inviteLow: 8,                // 60-79分邀约数
    stages: [                    // 各阶段人数
        { name: "邀约面试中", high: 0, low: 2 },
        { name: "已安排一面", high: 17, low: 4 },
        { name: "一面通过",   high: 7, low: 2 },
        { name: "待一面",     high: 2, low: 0 },
        { name: "安排二面",   high: 3, low: 2 },
        { name: "二面通过",   high: 1, low: 0 },
        { name: "待二面",     high: 1, low: 1 },
        { name: "二面不通过", high: 1, low: 1 }
    ]
};
