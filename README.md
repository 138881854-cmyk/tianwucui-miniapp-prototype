# 天物萃小程序高仿真线上预览包

这个目录是可直接发布到 GitHub Pages 的静态站点包。

## 包含内容

- `index.html`：当前最佳高仿真版本 v05
- `ui-compare.html`：v01-v05 并排对比页
- `styles.css` / `app.js`：原型样式和交互
- `versions/`：版本归档
- `.nojekyll`：避免 GitHub Pages 按 Jekyll 处理静态资源

## 推荐发布方式：GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `tianwucui-prototype`。
2. 把本目录里的所有文件上传到仓库根目录。
3. 进入仓库 `Settings -> Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 1-2 分钟。
7. 线上链接通常是：

```text
https://你的GitHub用户名.github.io/tianwucui-prototype/
```

## 页面入口

发布后：

```text
https://你的GitHub用户名.github.io/tianwucui-prototype/
```

打开当前最佳版本。

```text
https://你的GitHub用户名.github.io/tianwucui-prototype/ui-compare.html
```

打开版本对比看板。

## 其他可选方案

- Vercel：连接 GitHub 仓库后自动部署，适合后续变成 React/Vue 项目。
- Netlify：可以拖拽本目录快速生成预览链接。
- Cloudflare Pages：也适合静态站点，速度和稳定性都不错。

当前这个原型是纯静态文件，GitHub Pages 已经足够。
