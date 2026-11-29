/**
 * HelloWorld 网站 · 练习一
 * 技术栈：Node.js + Express
 * 要求：页面显示 “Hello World！我是【名字】，我的第一个AI开发的网站”，并显示当前服务器时间。
 */

const express = require('express');

const app = express();

// 站点配置：改这里就能改页面上的名字
const SITE = {
  name: 'LJH',
  title: 'Hello World',
};

const TZ = 'Asia/Shanghai';

/** 服务器时间（格式化文本 + ISO） */
function serverTime() {
  const now = new Date();
  const dateTime = now.toLocaleString('zh-CN', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const week = now.toLocaleString('zh-CN', { timeZone: TZ, weekday: 'long' });
  return { iso: now.toISOString(), dateTime, week, tz: 'UTC+8' };
}

function page() {
  const t = serverTime();
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${SITE.title} · ${SITE.name}</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{
    min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
    background:radial-gradient(1200px 600px at 15% 10%,#2b3f7a 0%,transparent 60%),
               radial-gradient(900px 500px at 85% 90%,#4b2a6b 0%,transparent 60%),
               #0b1020;
    color:#e8eefc;
  }
  .card{
    width:min(720px,100%);padding:48px 40px;border-radius:24px;text-align:center;
    background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);
    box-shadow:0 30px 80px rgba(0,0,0,.45);backdrop-filter:blur(14px);
  }
  .badge{
    display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;
    font-size:13px;color:#9ff0c4;background:rgba(46,204,113,.12);border:1px solid rgba(46,204,113,.35);
  }
  .dot{width:7px;height:7px;border-radius:50%;background:#2ecc71;box-shadow:0 0 0 0 rgba(46,204,113,.7);animation:pulse 2s infinite}
  @keyframes pulse{70%{box-shadow:0 0 0 10px rgba(46,204,113,0)}100%{box-shadow:0 0 0 0 rgba(46,204,113,0)}}
  h1{
    margin:26px 0 14px;font-size:clamp(34px,7vw,56px);line-height:1.15;letter-spacing:-1px;
    background:linear-gradient(100deg,#7cb2ff 0%,#b98cff 45%,#ff9fbe 100%);
    -webkit-background-clip:text;background-clip:text;color:transparent;
  }
  .sub{font-size:clamp(15px,2.4vw,18px);color:#b9c6e2;line-height:1.8}
  .sub b{color:#fff;font-weight:600}
  .time-box{
    margin:32px auto 0;padding:20px 22px;border-radius:16px;max-width:440px;
    background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);
  }
  .time-label{font-size:12px;letter-spacing:2px;color:#8595b8;text-transform:uppercase}
  .time{font-size:clamp(22px,4.6vw,30px);font-variant-numeric:tabular-nums;font-weight:600;margin-top:10px;
        letter-spacing:.5px;color:#eaf2ff}
  .time small{display:block;margin-top:8px;font-size:12px;font-weight:400;color:#8595b8;letter-spacing:0}
  .chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:30px}
  .chip{font-size:12.5px;padding:7px 13px;border-radius:999px;color:#c8d5f0;
        background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}
  footer{margin-top:26px;font-size:12px;color:#6f7fa0}
</style>
</head>
<body>
  <main class="card">
    <div class="badge"><span class="dot"></span> 服务运行中</div>
    <h1>Hello World！</h1>
    <p class="sub">我是 <b>${SITE.name}</b>，我的第一个 AI 开发的网站</p>

    <div class="time-box">
      <div class="time-label">当前服务器时间</div>
      <div class="time" id="clock">${t.dateTime}<small>${t.week} · ${t.tz}（${t.iso}）</small></div>
    </div>

    <div class="chips">
      <span class="chip">Node.js + Express</span>
      <span class="chip">部署于 Vercel</span>
      <span class="chip">公网可访问</span>
    </div>

    <footer>低代码开发实践 · 练习一 &nbsp;|&nbsp; 页面每 1 秒自动同步服务器时间</footer>
  </main>

<script>
  // 每秒向服务器取一次时间，保证显示的是“服务器时间”而不是访客电脑时间
  const clock = document.getElementById('clock');
  async function tick(){
    try{
      const r = await fetch('/api/time', {cache:'no-store'});
      const d = await r.json();
      clock.innerHTML = d.dateTime + '<small>' + d.week + ' · ' + d.tz + '（' + d.iso + '）</small>';
    }catch(e){ /* 离线时保持上一次结果 */ }
  }
  setInterval(tick, 1000);
</script>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.type('html').send(page());
});

// 供页面轮询的接口：返回服务器时间
app.get('/api/time', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json(serverTime());
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'helloworld-ljh', time: serverTime().iso });
});

module.exports = app;
