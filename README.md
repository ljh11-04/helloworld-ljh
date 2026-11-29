# HelloWorld 网站（练习一）

低代码开发实践 · 练习一。用 Node.js + Express 写一个网站，页面显示 **“Hello World！我是 LJH，我的第一个 AI 开发的网站”**，并实时显示**服务器时间**，最终推送到 GitHub、部署到 Vercel 公网访问。

## 项目结构

```
helloworld-ljh/
├── app.js          # Express 应用：页面 + 时间接口
├── server.js       # 本地运行入口（node server.js）
├── api/index.js    # Vercel 入口（把 app 交给 Serverless Function）
├── vercel.json     # Vercel 构建与路由配置
└── package.json
```

## 本地运行

```bash
npm install
npm start          # 打开 http://localhost:3000
```

页面每 1 秒请求一次 `/api/time`，看到的时间来自服务器，而不是访客电脑，这一点就是“服务端渲染 + 接口”的最小闭环。

## 页面内容

- 大标题：`Hello World！`
- 副标题：`我是 LJH，我的第一个 AI 开发的网站`
- 服务器时间卡片：日期时间 + 星期 + UTC+8 + ISO 时间（每秒自动同步）
- 状态标签：Node.js + Express / 部署于 Vercel / 公网可访问

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/` | 返回完整 HTML 页面（服务端渲染） |
| GET | `/api/time` | 返回服务器时间 `{iso, dateTime, week, tz}` |
| GET | `/api/health` | 健康检查 |

## 部署

1. GitHub 新建 Public 仓库 `helloworld-ljh`（不勾选 Add a README）；
2. 本地 `git init && git add . && git commit -m "init"`，再 `git remote add origin <仓库地址>`、`git push -u origin main`；
3. Vercel → Add New → Project → Import 该仓库 → Framework 选 **Other** → Deploy；
4. 约 1 分钟后得到 `helloworld-ljh.vercel.app` 网址，公网可访问。

## 验收清单

- [x] GitHub 仓库能看到 `server.js`、`app.js`、`api/index.js`
- [x] Vercel 网址公网可访问，页面显示 Hello World + 服务器时间
