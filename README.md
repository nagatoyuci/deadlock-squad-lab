# Deadlock Squad Lab

用公开对局记录分析 Deadlock 开黑阵容：谁和谁一起打胜率更高，以及圈子里每个人"在场时"的修正后影响。纯静态页面，数据直接从浏览器请求 [Deadlock API](https://api.deadlock-api.com/docs)（非官方）。

## 两种视角

- **Whole circle（默认）**：没有主视角。拉取圈子里每个人的对局，只要有 ≥2 名成员同队就计入，每个人一视同仁。
- **As &lt;名字&gt;**：某个成员的个人视角，只看他打过的局，并自动发现他的其他队友。链接会变成 `?me=<ID>`，每个朋友可以收藏自己的链接。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 页面本体 |
| `circle.js` | 预设圈子：锚点、成员、默认筛选、是否打开即分析 |

## 修改预设圈子

编辑 `circle.js`：

```js
window.SQUAD_CIRCLE = {
  anchor: { id: "292823960", name: "最上30" },
  members: [
    { id: "123456789", name: "朋友A" },
  ],
  defaults: { days: 0, min: 2 },
  autoRun: true,
};
```

`members` 留空时自动用场次最多的 10 个队友。这个文件会公开，只放愿意公开的 ID。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个 public 仓库，例如 `deadlock-squad-lab`。
2. 在本文件夹里执行：
   ```
   git init
   git add index.html circle.js README.md
   git commit -m "Initial Squad Lab"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/deadlock-squad-lab.git
   git push -u origin main
   ```
3. 仓库页面 → Settings → Pages → Source 选 "Deploy from a branch"，Branch 选 `main` / `/ (root)`，保存。
4. 一两分钟后访问 `https://<你的用户名>.github.io/deadlock-squad-lab/`。

之后改 `circle.js` 再 commit + push，页面会自动更新。

## 03 / Adjusted impact 的算法

贝叶斯逻辑回归：

- 每局先验胜率 50%（匹配系统尽量做平局面）。
- 每个成员的效应先验为 N(0, 0.5²)（对数几率，约 ±12 pp），小样本会被收缩向 0。
- 同时放入所有列出的成员，所以一个人的效应会和常一起出现的其他人分开。
- 如果大多数对局有双方平均段位，会加入段位差作为协变量以控制对手强度；Unranked 对局 API 不提供段位，此时这一项关闭。

限制：同队不等于组排；匹配系统本身会把胜率往 50% 拉，所以效应会被低估；结果是相关而非因果。
