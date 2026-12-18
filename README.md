# 轻办 LiteDo — 静态部署包

这是从原 ChatGPT Sites 地址提取并清理后的纯静态 PWA 版本，去除了 Cloudflare 注入脚本。
数据仍保存在每个访问者浏览器的 localStorage 中，没有服务端，也不依赖 OpenAI/ChatGPT。

## 部署要求

- 必须使用 HTTPS（PWA Service Worker 需要安全上下文）。
- 站点根目录必须能直接访问下面的文件。
- 无需构建命令，无环境变量，无后端。

## 推荐：帽子云（中国大陆可直接访问）

1. 注册并登录 https://dash.maoziyun.com/ ，建议先在「Git 集成」授权 GitHub/Gitee。
2. 将本目录推送到一个仓库。
3. 控制台「新建 → 静态网站」，应用名填 `litedo`（小写字母数字，4-20 位）。
4. 部署来源选 GitHub/Gitee，选择该仓库和分支。
5. 构建命令留空，输出目录留空（文件就在仓库根目录）。
6. 部署完成后使用平台分配的 `*.maozi.io` 域名，HTTPS 自动启用。

## 部署到 EdgeOne Pages / 其他平台

使用免费账号直接上传本目录即可。EdgeOne 的免登录预览地址带临时 token，不适合长期公开分享；
长期稳定访问国内用户通常需要绑定自己的域名（大陆加速需按平台要求备案）。

## 文件说明

- `index.html` — 应用主体
- `manifest.webmanifest`、`sw.js` — PWA 安装与离线缓存
- `icon-192.png`、`icon-512.png`、`apple-touch-icon.png` — 图标
