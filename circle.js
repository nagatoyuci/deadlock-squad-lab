// 预设圈子：打开页面时自动填入并（可选）自动分析。
// Preset circle: filled into the page on load; optionally analyzed automatically.
//
// - anchor + members 一起构成圈子（最多 12 人）。anchor 只是列表第一个，没有特殊地位：
//   页面默认是"Whole circle"视角，统计所有 ≥2 名成员同队的对局；
//   每个人可在顶部"Viewing as"选自己，链接会变成 ?me=<ID>，方便收藏。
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
