# 排名攀升动效（Remotion）

用 Remotion 复刻的竖屏榜单动效：高亮行从第 11 名一路升到第 2 名，镜头贴着它推进，落位后拉远露出整张榜单。

![关键帧预览](docs/preview.jpg)

| 项目 | 参数 |
| --- | --- |
| 画幅 | 1080 × 1920 |
| 帧率与时长 | 30 fps，240 帧（8 秒） |
| 合成 ID | `RankClimb` |
| 声音 | 无 |

参考片段：<https://motionface.cc/?recording=8850561c-1ae6-4f37-97a7-4f2032acf773>

## 运行与渲染

需要 Node.js 18 以上。

```bash
npm ci                # 按锁文件安装依赖
npm run dev           # 打开 Remotion Studio 预览
npm run render        # 输出 out/rank-climb.mp4
npm run still         # 输出单帧 out/still.png
npm run typecheck     # 类型检查
```

首次渲染时 Remotion 会自动下载无头浏览器。如果网络受限，可以指定本机的 Chrome：

```bash
npx remotion render RankClimb out/rank-climb.mp4 --browser-executable=/usr/bin/google-chrome
```

## 时间线

| 帧 | 画面 |
| --- | --- |
| 0–23 | 面板从上方滑入，画面由虚变实 |
| 38–158 | 高亮行上升 9 位，被超过的行依次下移，绿色进度条同步增长 |
| 154–170 | 高亮行落位，伴随一次全局虚焦和轻微的镜头震动 |
| 176–230 | 镜头拉远并转正，标题区淡入，景深与暗角减弱 |
| 230–239 | 静止收尾 |

## 实现要点

- **镜头**：面板是一块 3D 平面，由 `perspective`、`rotateX/Y/Z` 和整体缩放控制，参数集中在 `src/timeline.ts`。
- **缓动**：爬升、行位移、缩放和拉远共用一条曲线 `cubic-bezier(0.22, 1, 0.36, 1)`。
- **景深**：每一行的模糊度和透明度由它与高亮行的距离决定。
- **落位**：使用欠阻尼弹簧。高亮行会短暂沉到面板下方约 3 帧，与参考片段一致；如需始终停在面板上方，传入 `landingDip: false`：

  ```bash
  npx remotion render RankClimb out/rank-climb.mp4 --props='{"landingDip": false}'
  ```

## 目录结构

```
src/data.ts          榜单文字与数值
src/layout.ts        面板尺寸与列位置
src/timeline.ts      节奏、镜头、景深与震动
src/components.tsx   标题区、表头、表格行
src/RankClimb.tsx    主合成
src/PanelFlat.tsx    平面版榜单，用于核对排版
```

替换内容时修改 `src/data.ts` 即可，动画无需调整。

## 说明

- 榜单中的机构、模型和分数是参考片段里的演示文字，不代表真实排名。
- 行首标记是普通 Unicode 字符，不是各机构的标志。
- 内置字体为 Liberation Sans、DejaVu Sans、DejaVu Sans Mono 和 Gelasio，许可文件见 `public/fonts/licenses`。
- Remotion 对部分公司用途需要商业授权，详见 <https://www.remotion.dev/license>。
