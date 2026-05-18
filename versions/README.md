# 天物萃小程序 UI 版本归档

> 规则：从现在开始，每次重要 UI 改版都必须先保存一个独立版本，再更新根目录的 `index.html`、`styles.css`、`app.js` 作为当前预览版。

---

## 当前可打开版本

### 并排对比看板

路径：

- `../ui-compare.html`

说明：

- 同时展示 v01、v02、v03、v04。
- v01-v03 是复刻重建版。
- v04 是已完整归档版。

### v04-restored-member-learning-checkin

路径：

- `versions/v04-restored-member-learning-checkin/index.html`
- `versions/v04-restored-member-learning-checkin/styles.css`
- `versions/v04-restored-member-learning-checkin/app.js`

说明：

- 在商城链路基础上恢复并增强了会员、学习、打卡三个板块。
- 保留商城搜索、分类、商品详情、购物袋、结算。
- 会员页包含权益、价格对比、13800 服务承接。
- 学习页包含今日课、直播、会员课路径、回放。
- 打卡页包含周状态、表单、图片上传、最近记录、顾问可见提示。

### v05-premium-health-retail

路径：

- `versions/v05-premium-health-retail/index.html`
- `versions/v05-premium-health-retail/styles.css`
- `versions/v05-premium-health-retail/app.js`

说明：

- 当前最佳展示版本。
- 基于 v04 的完整结构做重大视觉升级。
- 深绿品牌首屏、米白纸感背景、金棕价格强调。
- 更接近高端健康会员商城的视觉方向。

---

## 已经历但未完整保存的版本

以下版本因为之前没有建立版本归档，被覆盖后无法保证 100% 原文件还原。后续如需要，我可以基于对话记录和设计描述重建“复刻版”，但必须标注为重建，不冒充原文件。

### v01-initial-warm-health-mall

状态：未完整保存。

特征：

- 首页 / 商城 / 打卡 / 学习 / 我的五 Tab。
- 视觉偏温暖健康生活 + 会员商城。
- 有 399 会员、自用代理、普通顾客身份切换。
- 问题：交互路径和商城逻辑较初级，像功能展示。

### v02-research-driven-daily-plan

状态：未完整保存。

特征：

- 加入今日计划、会员省钱、严选理由、商品详情。
- 学习了 Keep、薄荷健康、Noom、丁香医生等结构。
- 问题：仍偏概念展示，商城体验没有足够成熟。

### v03-over-minimal-core-flow

状态：未完整保存。

特征：

- 尝试只打磨首页 → 商城 → 商品详情 → 订单确认 → 支付成功。
- 问题：把简洁误做成删减，会员、学习、打卡被过度削弱。

### v04-restored-member-learning-checkin

状态：已完整保存。

特征：

- 当前版本。
- 从 v03 的过度简化中恢复会员、学习、打卡。
- 商城链路仍保留完整度。

---

## 后续版本命名规则

格式：

```text
v05-short-theme-name
v06-short-theme-name
v07-short-theme-name
```

每个版本目录必须包含：

```text
index.html
styles.css
app.js
README.md
```

每次改版前必须做：

```text
1. 复制当前根目录三件套到 versions/vXX-xxx/
2. 写清楚本版目标、改动、优点、问题
3. 再开始覆盖根目录当前预览版
```

---

## 对比维度

后续每个版本都按这些维度比较：

1. 首页首屏是否清楚。
2. 商城路径是否顺。
3. 商品卡是否能促成购买。
4. 商品详情是否解决决策。
5. 会员价值是否足够明显。
6. 学习/直播是否能承接 399 会员。
7. 打卡是否真的低摩擦。
8. 自用代理是否只体现价格权益。
9. 视觉是否有品牌感和品位。
10. 是否具备可上线小程序的完整性。
