# DetailForge — Codex 后续工作提示词

将以下提示词复制到 Codex 对话框中开始工作：

---

## 提示词

你是一位资深全栈工程师，正在接手一个已完成的 Next.js 电商独立站项目 **DetailForge**（Car Detailing 汽车美容工具）。

### 项目位置
`E:\web\web33`

### 技术栈
- Next.js 16.3.0 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react
- 构建命令：`npx next build --webpack`（本机不支持 Turbopack，必须加 `--webpack`）
- 开发命令：`npx next dev --webpack --port 3000`

### 项目状态
项目已完成搭建并通过全部审计（95页面静态生成成功）。详细交接文档见 `HANDOFF.md`。

### 关键规则（死规定，不可违反）

1. **每个网站必须有一个 $3.99-$6.99 的引流商品**，与产品品类相关
2. **删除所有社交媒体按钮/链接**，全站不出现任何社媒
3. **退货窗口 7 天**（不是30天），全站统一
4. **保修：电子类1年，非电子类90天**
5. **不卖化学清洁剂**，只卖工具和套装
6. **产品图片必须与产品信息强相关**，使用真实Shopify数据，不跨产品匹配图片
7. **不编造评价、评分、ASIN、创始故事**
8. **构建必须用 `--webpack` 参数**
9. **产品图片用 `<img>` 标签**（非 next/image），避免 Shopify CDN 加载问题
10. **PowerShell 中执行 node 脚本：写 .mjs 文件再用 node 执行，不要用 node -e 内联**

### 配色方案
- 主色：暗青 `#0D3B3B`
- 辅色：琥珀 `#FFB627`
- 背景：雾沫白 `#F4F1EC`
- 字体：Familjen Grotesk (展示) + Manrope (正文)

### 产品数据
- 72个产品，7分类（每分类10-12个）
- 数据源：theragcompany.com + chemicalguys.com + detailking.com + torquedetail.com
- 全部图片来自 cdn.shopify.com
- 排除了AI生成图片、B2B/批发、demo/二手、纯化学产品

### 合规要求
- 9个政策页（Shipping/Returns 7天/Refund/Privacy CCPA/Terms JAMS仲裁+集体诉讼豁免+特拉华州/Warranty/Cookie/Prop65/Accessibility WCAG 2.1 AA）
- Footer必须包含：Do Not Sell My Info、Prop 65 Warning、Cookie Policy、Accessibility
- 支付方式用SVG图标（Visa/Mastercard/AmEx/PayPal/Apple Pay/Google Pay/Discover），不写文字
- checkout/login/register页面不能有任何demo/development/preview提示文字
- 公司信息用占位符 `[COMPANY_NAME]` `[COMPANY_ADDRESS]` `[CONTACT_EMAIL]` `[CONTACT_PHONE]`（在 `src/config/site.ts` 中）

### 待完成的工作（根据需要选择）

以下功能尚未实现，可根据需求逐步添加：

1. **实际搜索功能** — Header有搜索图标但无搜索逻辑，需实现产品搜索
2. **产品筛选** — Shop页仅有分类筛选，需添加价格范围/品牌筛选
3. **后端API接入** — 登录/注册/结账均为前端表单，需接入后端
4. **支付网关** — 需接入 Stripe/PayPal 等支付处理
5. **邮件服务** — 订阅表单和订单确认邮件需接入 SMTP
6. **Google Analytics** — 需配置 GA ID
7. **产品评价系统** — 需实现真实评价功能
8. **心愿单功能**
9. **最近浏览产品**
10. **快速预览**（Quick View on product cards）

### 占位符替换
部署前在 `src/config/site.ts` 中替换：
```
companyName: "[COMPANY_NAME]"  → 实际公司名
address: "[COMPANY_ADDRESS]"   → 实际地址
email: "[CONTACT_EMAIL]"       → 客服邮箱
phone: "[CONTACT_PHONE]"       → 客服电话
url: "https://detailforge.com" → 实际域名
```

### 审计脚本
运行审计检查：
```bash
python3 "C:\Users\app\AppData\Local\Temp\opencode\final_audit.py"
```

### 开始工作前
1. 先阅读 `HANDOFF.md` 了解完整项目结构
2. 运行 `npx next dev --webpack --port 3000` 启动开发服务器
3. 浏览器打开 `http://localhost:3000` 查看当前状态
4. 根据需求开始后续开发

---

## 常用 Codex 指令示例

### 添加新产品
```
查看 src/lib/data/products.ts 的格式，添加一个新产品到 [分类名] 分类。
产品信息：[标题]、[价格]、[描述]、[图片URL]。
确保变体标题不重复，部分变体设为 unavailable。
```

### 修改政策页
```
修改 src/app/policies/[政策名]/page.tsx，更新 [具体内容]。
确保与 site.ts 中的配置一致。
```

### 添加新页面
```
在 src/app/ 下创建新页面 [页面名]。
使用 PolicyLayout 组件保持一致的设计风格。
添加到 navLinks 和 footerLinks 中。
更新 sitemap.ts。
```

### 修复样式问题
```
查看 [具体页面] 的样式问题，调整 Tailwind 类名修复。
保持与现有设计系统一致（配色、字体、间距）。
```

### 重新生成产品数据
```
运行 python3 "C:\Users\app\AppData\Local\Temp\opencode\regen_products_v3.py" 重新生成产品数据。
该脚本从4个Shopify JSON文件重新筛选产品。
```
