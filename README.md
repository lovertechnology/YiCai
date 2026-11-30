# 常熟溢彩企业门户

网站采用静态 HTML、CSS 和 JavaScript。`site/` 是完整站点目录，本地、GitHub Pages 和正式服务器均使用其中的文件，无需安装前端依赖或执行构建。

## 内容与素材

公司全称为常熟市溢彩金属表面处理剂有限公司，简称常熟溢彩。产品中心依据项目根目录的公司介绍、通用工业与电泳涂装资料编写。首页及行业配图为生成的应用场景示意。产品信息收录于 `site/products.js`，首页文案见 `site/index.html` 与 `site/app.js`。

全站采用已确认的 YC 图形及“常熟溢彩”字标，横版 Logo 为 `site/assets/yicai-logo.png`，独立图形为 `site/assets/yicai-mark.png`。全站导航交互见 `site/navigation.js`，视觉与响应式排版在 `site/style.css` 中维护。

首页轮播使用本地加载的 GSAP 3.15.1，文件位于 `site/vendor/gsap-3.15.1.min.js`，保留了官方版权及许可头。连续操作会从当前画面位置重新计算目标，自动播放通过 GSAP delayedCall 调度，间隔为 6 秒，切换动画约 0.62 秒。鼠标停留和普通点击后继续轮播，可通过暂停按钮停止。系统减少动态效果时使用即时切换；键盘焦点进入轮播控件、页面处于后台或首屏移出可视区时暂停。

`site/technical.html` 为技术资料中心，参数、流程、配套产品与性能表格在 `site/technical-data.js` 中维护。两份产品资料的 18 页正文已转为 35 张网页表格，共 203 行数据。通用工业的 10 套工艺分别列出完整工位顺序、药剂、配比和控制参数，手机端采用分项卡片排版。表格保留原有标题、栏目和完整内容。电泳工艺按原有产品介绍、所用的产品、应用方法、控制参数和工艺流程顺序展示。型号差异按各处原文保留，核对记录另存于 output/verification/technical-data-check.md。

`site/company.html` 为完整公司介绍，含公司概况、业务领域、研发制造、资质荣誉、发展历程、企业文化、客户业绩、服务网络和联系方式。待补资料在页面中以“待补充”明确标记，后续直接编辑该文件中的对应栏目即可。

## 本地预览

在本项目根目录打开 PowerShell，运行以下命令（需要 Python 3）。

```powershell
python -m http.server 8203 --bind 127.0.0.1 --directory site
```

打开 [本地首页](http://127.0.0.1:8203/)。修改文件后刷新页面即可，按 `Ctrl+C` 结束服务。

## GitHub Pages 预览

1. 将本项目的 `site/`、`.github/workflows/pages.yml`、`.gitignore` 和本说明提交到目标仓库的 `main` 分支。根目录的原始 PDF 已列入忽略规则。
2. 在仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 打开 **Actions → Preview on GitHub Pages → Run workflow** 并选择 `main`。成功后，从该次部署的 **github-pages** 环境链接打开预览。

后续推送到 `main` 的站点改动会自动更新预览。仓库的 Pages 可用性取决于仓库可见性和 GitHub 账户方案。[GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 正式服务器

验收后将同一版本 `site/` 中的全部内容复制到域名对应的网站根目录，保留资产目录结构，并将默认首页设为 `index.html`。可使用现有的 Nginx、Apache 或 IIS 静态站点配置。域名和 HTTPS 证书在服务器端配置。
