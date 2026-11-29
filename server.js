/**
 * 本地运行入口：node server.js
 * 默认端口 3000，可用环境变量 PORT 覆盖
 */
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ HelloWorld 网站已启动：http://localhost:${PORT}`);
});
