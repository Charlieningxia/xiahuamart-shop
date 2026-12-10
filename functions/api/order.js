// Xiahuamart order intake — Cloudflare Pages Function
// Orders are stored in the KV namespace bound as ORDERS. No payment is taken:
// per store rules, payment happens only after a group forms.
const PRICES = {"NX001": {"price": 1.37, "target": 15, "title": "奈雪的茶 · 瓶装茶", "name": "蜜桃乌龙茶 450ml"}, "NX002": {"price": 1.37, "target": 15, "title": "奈雪的茶 · 瓶装茶", "name": "青提香乌龙茶 450ml · 低糖"}, "NX004": {"price": 1.37, "target": 15, "title": "奈雪的茶 · 瓶装茶", "name": "葡萄乌龙茶 450ml"}, "NX005": {"price": 1.37, "target": 15, "title": "奈雪的茶 · 瓶装茶", "name": "茉莉初雪 500ml · 0糖"}, "YJPZ001": {"price": 4.0, "target": 20, "title": "盐津铺子 · 大魔王火爆魔芋", "name": "奶油火鸡酱味 · 20包/盒"}, "YJPZ002": {"price": 4.0, "target": 20, "title": "盐津铺子 · 大魔王火爆魔芋", "name": "经典三养火鸡面酱味 · 20包/盒"}, "YJPZ005": {"price": 2.48, "target": 20, "title": "大魔王 · 袋装魔芋素毛肚", "name": "蒜蓉麻酱味 · 20包/袋"}, "YL001": {"price": 1.13, "target": 24, "title": "伊利营养早餐奶 250ml", "name": "麦香味"}, "SDL004": {"price": 1.51, "target": 15, "title": "三得利 · 维C饮", "name": "维C饮 针叶樱桃味 450ml"}, "QX002": {"price": 1.73, "target": 35, "title": "秋香瓜子 208g", "name": "薄盐"}, "QX003": {"price": 1.73, "target": 35, "title": "秋香瓜子 208g", "name": "黑丁儿原味"}, "YDL002": {"price": 0.71, "target": 36, "title": "永得利巧爆夹心饼干 85g", "name": "酸奶巧克力味"}, "YDL003": {"price": 0.71, "target": 36, "title": "永得利巧爆夹心饼干 85g", "name": "抹茶巧克力味"}, "YMGS003": {"price": 1.09, "target": 80, "title": "沂蒙公社冰糖葫芦 25g/串", "name": "山楂冰糖葫芦"}, "JJ001": {"price": 1.44, "target": 15, "title": "尖叫 · 运动饮料", "name": "西柚味"}, "DF0003": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "乌龙茶 500ml"}, "XC006": {"price": 1.58, "target": 15, "title": "喜茶 · 新口味茶饮 450ml", "name": "柚柚铁观音乌龙茶"}, "XC007": {"price": 1.58, "target": 15, "title": "喜茶 · 新口味茶饮 450ml", "name": "青提卡曼橘果茶"}, "XC009": {"price": 1.58, "target": 15, "title": "喜茶 · 新口味茶饮 450ml", "name": "蜜桃蔓越莓绿茶"}, "MZY001": {"price": 1.71, "target": 12, "title": "美汁源 · 果粒橙汁", "name": "果粒橙汁 450ml"}, "MZY002": {"price": 2.41, "target": 12, "title": "美汁源 · 果粒橙汁", "name": "果粒橙汁 1.25L"}, "kkmf002": {"price": 1.69, "target": 15, "title": "可可满分 · 果汁茶 450ml", "name": "柠香芭乐"}, "kkmf003": {"price": 1.69, "target": 15, "title": "可可满分 · 果汁茶 450ml", "name": "玫瑰荔荔"}, "OREO001": {"price": 1.8, "target": 24, "title": "奥利奥 · 网红新口味 87g", "name": "吮指炸鸡味"}, "OREO002": {"price": 1.8, "target": 24, "title": "奥利奥 · 网红新口味 87g", "name": "复古爆米花味"}, "ZZD001": {"price": 2.33, "target": 24, "title": "日日营 · 长汀豆腐干 158g", "name": "笋丝五香味"}, "ZZD002": {"price": 2.33, "target": 24, "title": "日日营 · 长汀豆腐干 158g", "name": "香菇香辣味"}, "ZZD003": {"price": 2.33, "target": 24, "title": "日日营 · 长汀豆腐干 158g", "name": "笋丝香辣味"}, "YX0001": {"price": 1.5, "target": 30, "title": "袁鲜 · 麻辣火锅粉 258g", "name": "麻辣火锅粉 258g"}, "MXB006": {"price": 3.33, "target": 24, "title": "满小饱 · 酸辣肉酱米线 238g", "name": "酸辣肉酱米线 238g"}, "XSLK01": {"price": 2.18, "target": 18, "title": "鲜辣食客 · 香辣萝卜干", "name": "香辣萝卜干"}, "HF001": {"price": 3.04, "target": 8, "title": "华丰 · 三鲜伊面（五连包）", "name": "三鲜伊面 · 五连包"}, "KY001": {"price": 3.21, "target": 16, "title": "康元 · 夹心饼干", "name": "柠檬味夹心饼干 350g"}, "KY002": {"price": 3.0, "target": 16, "title": "康元 · 夹心饼干", "name": "香橙味夹心饼干 285g"}, "YJSY001": {"price": 1.82, "target": 69, "title": "阳际山野 · 南昌拌粉 211.3g", "name": "剁椒款", "promo2": 1.27}, "RX001": {"price": 1.94, "target": 15, "title": "瑞幸咖啡 · 即饮咖啡 300ml", "name": "经典美式浓咖啡"}, "RX002": {"price": 1.94, "target": 15, "title": "瑞幸咖啡 · 即饮咖啡 300ml", "name": "柚C美式咖啡"}, "RX003": {"price": 1.94, "target": 15, "title": "瑞幸咖啡 · 即饮咖啡 300ml", "name": "生椰拿铁咖啡"}, "XG001": {"price": 3.51, "target": 12, "title": "桃酥 · 传统糕点", "name": "西关桃酥 528g"}, "YSF0001": {"price": 3.38, "target": 10, "title": "桃酥 · 传统糕点", "name": "姚师傅桃酥 600g"}, "JJ004": {"price": 1.44, "target": 15, "title": "尖叫 · 运动饮料", "name": "柠檬味"}, "DF0001": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "茉莉花茶 500ml"}, "DF0004": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "青柑普洱茶 500ml"}, "DF0005": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "桂花乌龙茶 500ml"}, "DF0006": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "绿茶 500ml"}, "DF0007": {"price": 1.44, "target": 15, "title": "东方树叶 · 茶饮料", "name": "红茶 500ml"}, "CP001": {"price": 1.48, "target": 15, "title": "茶π · 果味茶饮料", "name": "西柚茉莉花茶 500ml"}, "CP002": {"price": 1.48, "target": 15, "title": "茶π · 果味茶饮料", "name": "蜜桃乌龙茶 500ml"}};
const MIN_SUBTOTAL = 20;

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
function money(v) { return Math.round(v * 100) / 100; }

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.ORDERS) return json({ ok: false, error: "订单系统尚未开通（KV 未绑定）" }, 503);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: "请求格式错误" }, 400); }
  const name = String(body.name || "").trim().slice(0, 40);
  const phone = String(body.phone || "").trim().slice(0, 30);
  const wechat = String(body.wechat || "").trim().slice(0, 40);
  const addr = String(body.addr || "").trim().slice(0, 200);
  const note = String(body.note || "").trim().slice(0, 200);
  const referrer = String(body.referrer || "").trim().slice(0, 40);
  const method = ["pickup", "local", "ship"].includes(body.method) ? body.method : "pickup";
  const digits = phone.replace(/\D/g, "");
  if (!name) return json({ ok: false, error: "请填写姓名" }, 400);
  if (digits.length < 7 || digits.length > 15) return json({ ok: false, error: "手机号不正确" }, 400);
  if (method !== "pickup" && !addr) return json({ ok: false, error: "配送/快递需要收货地址" }, 400);
  const itemsIn = Array.isArray(body.items) ? body.items : [];
  const items = [];
  let subtotal = 0;
  for (const it of itemsIn) {
    const p = PRICES[it.sku];
    const qty = parseInt(it.qty, 10);
    if (!p || !qty || qty < 1 || qty > 200) return json({ ok: false, error: "商品或数量不正确：" + it.sku }, 400);
    const unitPrice = p.promo ? p.promo : ((p.promo2 && qty >= 2) ? p.promo2 : p.price);
    subtotal += unitPrice * qty;
    items.push({ sku: it.sku, title: p.title, name: p.name, price: unitPrice, qty, target: p.target });
  }
  if (!items.length) return json({ ok: false, error: "购物车是空的" }, 400);
  subtotal = money(subtotal);
  if (subtotal < MIN_SUBTOTAL) return json({ ok: false, error: "未达到每人最低拼单额 $20" }, 400);
  const fee = method === "local" ? (subtotal >= 35 ? 0 : 5.99) : (method === "ship" ? null : 0);
  const total = fee === null ? null : money(subtotal + fee);
  const id = "XM" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
  const order = { id, ts: new Date().toISOString(), status: "pending", name, phone, wechat, addr, note, referrer, method, items, subtotal, fee, total };
  await env.ORDERS.put("order:" + id, JSON.stringify(order));
  return json({ ok: true, id, subtotal, fee, total });
}
export async function onRequest(context) {
  if (context.request.method !== "POST") return json({ ok: false, error: "method not allowed" }, 405);
  return onRequestPost(context);
}
