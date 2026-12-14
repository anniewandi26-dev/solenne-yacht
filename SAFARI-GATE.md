# Safari 优先打开（产品指令）

所有用户打开 VelaMarine（`index.html` / `app.html`，http 与 https 均生效）时：

1. **已是真正的 Safari**（iPhone / Mac Safari，且非微信等内置浏览器）→ 不弹窗；之后保持隐藏。
2. **其他任何 App / 浏览器 / 电脑端** → 立即弹出不可关闭的引导层（无关闭钮、点遮罩无效、Esc 无效）。
3. 文案与站点配色一致（海军蓝 / 象牙色 / 金色），语言与站点相同：**按 IP / 时区国家映射**（可手动语言面板覆盖后刷新文案）。
4. 正文说明：用 Safari 打开操作更顺畅、色彩观感更好；并注明 Safari 打开后网站可正常运行且本提示保持隐藏。
5. 文本下方仅一个按钮：**使用 Safari 打开** → 尝试 `x-safari-http(s)://` / `safari-http(s)://` 跳转，并尽量复制当前完整链接。

实现文件：`js/safari-gate.js`、`css/safari-gate.css`（已挂入开场页与主站）。
