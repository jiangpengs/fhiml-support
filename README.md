# FHIML Rise Support Website

一个可直接部署到 GitHub Pages 的静态英文技术支持网站，无构建步骤、无第三方依赖、无外部字体或 CDN，也不使用 Cookie、统计脚本或广告跟踪。

客服邮箱已设置为：`dibajusan88@icloud.com`

## 页面

- `index.html`：技术支持首页，包含快速帮助、使用指南、故障排查、联系客服、支持清单复制和 FAQ。
- `privacy.html`：FHIML Rise 隐私政策。
- `terms.html`：FHIML Rise 使用条款。
- `404.html`：GitHub Pages 自定义 404 页面。
- `assets/styles.css`：完整响应式样式。
- `assets/site-config.js`：邮箱与应用版本配置。
- `assets/site.js`：移动端导航、邮箱填充和复制支持清单。
- `assets/icon.png`：FHIML Rise 应用图标。

## 上传到 GitHub Pages

### 方法一：网页上传

1. 在 GitHub 新建一个公开仓库，例如 `fhiml-rise-support`。
2. 进入仓库的 **Add file → Upload files**。
3. 把本文件夹里面的全部内容上传到仓库根目录。必须保证仓库根目录直接存在 `index.html`，不要多套一层 `FHIMLRise-support-site` 文件夹。
4. 提交到 `main` 分支。
5. 打开仓库 **Settings → Pages**。
6. 在 **Build and deployment** 中选择：
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
7. 点击 **Save**，等待 GitHub Pages 部署完成。

假设 GitHub 用户名是 `USERNAME`、仓库名是 `fhiml-rise-support`，部署后的地址为：

```text
支持首页：
https://USERNAME.github.io/fhiml-rise-support/

隐私政策：
https://USERNAME.github.io/fhiml-rise-support/privacy.html

使用条款：
https://USERNAME.github.io/fhiml-rise-support/terms.html
```

### 方法二：Git 命令

在本文件夹内执行：

```bash
git init
git add .
git commit -m "Add FHIML Rise support website"
git branch -M main
git remote add origin https://github.com/USERNAME/fhiml-rise-support.git
git push -u origin main
```

然后把 GitHub 仓库名替换到上面的网址中，并在仓库 Settings → Pages 里启用 `main` 分支根目录。

## 填到 App Store Connect

- **Support URL**：`https://USERNAME.github.io/fhiml-rise-support/`
- **Privacy Policy URL**：`https://USERNAME.github.io/fhiml-rise-support/privacy.html`
- **Marketing URL（可选）**：`https://USERNAME.github.io/fhiml-rise-support/`

部署完成后，请用浏览器实际打开三个链接，确认没有 404。仓库必须是 Public；如果仓库是 Private，GitHub Pages 能否使用取决于你的 GitHub 套餐。

## 修改邮箱或版本号

主要动态内容在 `assets/site-config.js`：

```js
window.FHIML_SITE_CONFIG = {
  supportEmail: "dibajusan88@icloud.com",
  appVersion: "1.0"
};
```

页面的静态 `mailto:` 链接也写了同一个邮箱。如果未来更换邮箱，建议同时在本文件夹内全局搜索并替换 `dibajusan88@icloud.com`，避免禁用 JavaScript 时仍显示旧邮箱。

## 本地预览

在网站文件夹里运行：

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000/
```

## 上线前检查

- 隐私政策中的数据处理描述必须继续和应用实际行为一致。当前描述对应：无账号、无网络请求、无广告、无统计 SDK、无云同步、仅本地通知和本地存储。
- 如果未来加入云同步、崩溃统计、第三方登录、内购、广告或新的数据权限，需要先更新 `privacy.html`、`Assets` 中的隐私清单以及 App Store Connect 的 App Privacy 回答。
- GitHub Pages 部署后，确认首页、隐私政策、使用条款和 FAQ 在手机宽度下均可正常阅读。
- 如果以后绑定自定义域名，可在仓库根目录创建名为 `CNAME` 的文件并填写域名，同时在域名服务商处配置 DNS。
