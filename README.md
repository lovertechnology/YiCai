# 常熟益彩企业门户

网站采用静态 HTML、CSS 和 JavaScript。`site/` 是完整站点目录，本地、GitHub Pages 和正式服务器均使用其中的文件，无需安装前端依赖或执行构建。

## 内容与素材

公司全称为常熟市溢彩金属表面处理剂有限公司，简称常熟益彩。产品中心依据项目根目录的公司介绍、通用工业与电泳涂装资料编写。行业详情中的产线图片来自原资料，首页图片为生成的应用场景示意。产品信息收录于 `site/products.js`，首页文案见 `site/index.html` 与 `site/app.js`。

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
