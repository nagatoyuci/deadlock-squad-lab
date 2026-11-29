// 预设圈子：打开页面时自动填入并（可选）自动分析。
// Preset circle: filled into the page on load; optionally analyzed automatically.
//
// - anchor：锚点（你自己）。所有统计都以锚点的比赛记录为基础。
// - members：圈子成员。Lineup splits 默认勾选前 5 个，Adjusted impact 模型使用前 10 个。
//   留空则自动用场次最多的队友。
// - id：Deadlock Account ID 或 SteamID64 都可以。name 可选，用作显示名。
// - 注意：这个文件会随页面公开发布，只放愿意公开的 ID。
window.SQUAD_CIRCLE = {
  anchor: { id: "292823960", name: "最上30" },
  members: [
    // 2026-11-29 场次最多的 10 个队友（括号内为当时共同场次）
    { id: "157838299", name: "Walkingsmall" },   // 52
    { id: "337336501", name: "Isma-eel" },       // 35
    { id: "1127520226", name: "noicee_toit" },   // 24
    { id: "981002171", name: "＃凌波微步＃" },     // 13
    { id: "1012344779", name: "CheeseBurrito" }, // 13
    { id: "880010125", name: "khchuhikiddo" },   // 10
    { id: "323302311", name: "toast" },          // 10
    { id: "932136994", name: "treatmelikeyt" },  // 9
    { id: "916845018", name: "Kininarimasu" },   // 7
    { id: "377410274", name: "Minu" },           // 7
  ],
  defaults: {
    days: 0,          // 0 = 全部历史；可选 7 / 30 / 90
    min: 5,           // 最少共同场次
    // size: 6,       // 组合人数上限：2 / 3 / 4 / 6
    // kind: "inclusive",
  },
  autoRun: true,      // 打开页面就自动跑一次
};
