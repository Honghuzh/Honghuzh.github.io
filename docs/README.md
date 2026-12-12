# Honghu Zhou 个人主页维护说明

[访问主页](https://honghuzh.github.io/) · [在线编辑](https://github.com/Honghuzh/Honghuzh.github.io/edit/main/docs/content.js) · [上传照片、插图或 PDF](https://github.com/Honghuzh/Honghuzh.github.io/upload/main/docs/assets) · [查看发布进度](https://github.com/Honghuzh/Honghuzh.github.io/actions)

## 更新网站

1. 登录 GitHub 后点上面的「在线编辑」。英文内容在 `en`，中文内容在 `zh`，请保留字符串外的引号、逗号与括号。
2. 修改完成后点 **Commit changes…**，填入简短说明，提交到 `main`。GitHub Pages 会自动构建和发布网站。
3. 在 **Actions** 查看发布状态。发布成功后重新打开公开主页，在 Mac 上可用 Command + Shift + R 刷新。

| 更新内容 | 对应位置 |
| --- | --- |
| 自我介绍、研究兴趣、邮箱和 GitHub | `docs/content.js` 的 `profile` |
| 项目标题、图像、简介、技术细节、链接 | `projects` 中的 `title`、`image`、`summary`、`detail`、`link`。没有外部链接时可留空。 |
| 论文与 BibTeX | `publications`，其中 `doi` 只需要编号 |
| 学位、学校和时间 | `education`，简介内出现完整校名时会自动生成链接 |
| 按钮文字和交互 | `docs/site.js` 的 `msg` 及后续函数 |
| 字体、颜色和间距 | `docs/style.css`，例如 `--blue` 控制链接及主要按钮颜色 |
| 结构与搜索摘要 | `docs/index.html` 中的各个 section 和 meta description |

增加一条项目、论文或教育经历时，复制相应数组内一整组大括号及其中的内容，粘贴到数组开头，条目之间保留一个英文逗号。项目图片推荐宽高比 2:1。

## 替换照片和简历

将新照片保存为 `portrait.webp`，通过上面的上传入口覆盖 `docs/assets/portrait.webp`。头像按竖版比例展示。将 `profile.portrait` 留空可恢复爱丁堡插画。

把公开版简历更新为同名的 `docs/assets/Honghu_Zhou_CV.pdf` 并提交。PDF 和网页分别维护。若使用新文件名，请同时修改 `docs/content.js` 里的路径和 `docs/index.html` 中对应的默认链接。公开仓库会保留上传文件的历史版本。

## 本地预览和 GitHub Pages

用浏览器打开 `docs/index.html` 即可预览。也可以在仓库根目录运行 `python3 -m http.server 8000 --directory docs`，然后访问 [本地页面](http://localhost:8000/)。

现有 Pages 从 `main` 根目录构建，根目录的 `index.html` 使用 Jekyll 引入 `docs/index.html` 并处理资源路径。日常维护只需修改 `docs/`。如果将来需要改成纯静态发布，也可以在 Settings → Pages 选择 Deploy from a branch、main、/docs，点击 Save。

需要恢复某个文件时，在该文件的 **History** 里找到上一次可用的内容，复制到当前版本并提交。原始模板仍保留在[初始提交](https://github.com/Honghuzh/Honghuzh.github.io/tree/030928c6cbffc6eb09a14bd9de5cc4e6cfd0a18d)中。

网站参考了 [RedInn7/personal-site](https://github.com/RedInn7/personal-site) 和其链接的个人主页，采用 HTML、CSS 和 JavaScript 实现。DM Sans 与 Fraunces 字体许可证位于 `docs/assets/fonts/`。
