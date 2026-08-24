# DetailForge — 交接文档

## 一、项目概况

| 项 | 值 |
|---|---|
| 项目名 | DetailForge |
| 品类 | Car Detailing 汽车美容与清洁工具 |
| 技术栈 | Next.js 16.3.0 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react |
| 构建命令 | `npx next build --webpack`（本机不支持Turbopack原生绑定，必须加`--webpack`） |
| 开发命令 | `npx next dev --webpack --port 3000` |
| 工作目录 | `E:\web\web33` |
| 产品数 | 72个（7分类×10-12，均匀分布） |
| 页面总数 | 95个（静态生成） |

## 二、设计系统

| 项 | 值 |
|---|---|
| 主色 | 暗青 `#0D3B3B` |
| 辅色 | 琥珀 `#FFB627` |
| 背景 | 雾沫白 `#F4F1EC` |
| 展示字体 | Familjen Grotesk |
| 正文字体 | Manrope |
| CSS变量定义 | `src/app/globals.css` + `@theme` block |
| 字体加载 | `src/app/layout.tsx` (next/font/google) |

## 三、目录结构

```
src/
├── app/
│   ├── layout.tsx              # 根布局（字体+Header+Footer+CartDrawer+CookieBanner+Toast）
│   ├── page.tsx                # 首页（8区段）
│   ├── globals.css             # 全局样式+CSS变量+keyframes
│   ├── icon.svg                # Favicon
│   ├── sitemap.ts              # 自动生成sitemap
│   ├── shop/
│   │   ├── page.tsx            # Shop页（Suspense wrapper）
│   │   └── ShopContent.tsx     # Shop内容（useSearchParams分类筛选）
│   ├── product/[slug]/
│   │   ├── page.tsx            # 产品详情（generateStaticParams + generateMetadata）
│   │   └── ProductDetail.tsx   # 客户端组件（变体选择+加购）
│   ├── cart/page.tsx           # 购物车页
│   ├── checkout/
│   │   ├── page.tsx            # 三步结账表单
│   │   └── confirmation/page.tsx
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx   # 密码匹配验证
│   ├── policies/               # 9个政策页
│   │   ├── shipping/
│   │   ├── returns/            # 7天退货
│   │   ├── refund/
│   │   ├── privacy/            # CCPA合规
│   │   ├── terms/              # JAMS仲裁+集体诉讼豁免+特拉华州
│   │   ├── warranty/           # 电子12月/非电子90天
│   │   ├── cookie/
│   │   ├── prop65/             # 加州Prop65
│   │   └── accessibility/      # WCAG 2.1 AA
│   ├── about/page.tsx
│   ├── contact/
│   │   ├── page.tsx            # 服务端组件（metadata）
│   │   └── ContactForm.tsx     # 客户端表单
│   └── faq/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # sticky，含User图标链接
│   │   ├── Footer.tsx          # 4列+支付图标，无社媒
│   │   ├── CartDrawer.tsx      # 居中弹窗，免运费进度条
│   │   └── PolicyLayout.tsx    # 政策页通用布局
│   ├── product/
│   │   ├── ProductCard.tsx     # flex-col h-full，底部对齐
│   │   ├── ProductGallery.tsx  # 图片画廊（img标签）
│   │   └── VariantSelector.tsx
│   ├── payment/
│   │   └── PaymentIcons.tsx    # 7个纯SVG（Visa/MC/AmEx/PayPal/ApplePay/GPay/Discover）
│   ├── animations/
│   │   └── HeroAnimation.tsx   # 浮动图标动画
│   └── ui/
│       ├── Toast.tsx           # 通知系统
│       └── CookieBanner.tsx    # "Got it"按钮
├── config/
│   └── site.ts                 # 站点配置+7分类定义+navLinks+footerLinks
├── lib/
│   ├── data/products.ts        # 72个产品（从4个Shopify店抓取）
│   ├── store.ts                # Zustand cart store (persist)
│   ├── types.ts                # TypeScript类型
│   └── utils.ts                # 工具函数
└── public/
    ├── robots.txt
    └── icon.svg
```

## 四、产品数据

### 数据源（4个Shopify店）
1. **theragcompany.com** — 主数据源，图片质量最佳
2. **chemicalguys.com** — 补充数据
3. **detailking.com** — 专业设备
4. **torquedetail.com** — 毛巾类

### 分类与产品数

| 分类 | slug | icon | 产品数 |
|---|---|---|---|
| Detailing Brushes | `detailing-brushes` | `Brush` | 10 |
| Wash Mitts & Gloves | `wash-mitts-gloves` | `Hand` | 10 |
| Drying Towels & Cloths | `drying-towels` | `Layers` | 10 |
| Wheel Cleaning Tools | `wheel-cleaning` | `CircleDot` | 10 |
| Polishing Tools & Pads | `polishing-pads` | `Sparkles` | 10 |
| Interior Cleaning Tools | `interior-cleaning` | `Wind` | 10 |
| Car Care Tool Kits | `car-care-kits` | `Package` | 12 |

### 引流商品
- $3.99-$6.99价位产品共6个，含 $4.95 Trim Remover Tools

### 变体
- 每产品3个变体，部分标记 unavailable
- 总计216个变体（156 available + 60 unavailable）

### 图片
- 全部来自 cdn.shopify.com
- 每产品2-4张图
- 0张AI生成图片
- 使用 `<img>` 标签（非 next/image）避免加载问题

## 五、合规状态

| 要求 | 状态 |
|---|---|
| 退货窗口 | 7天 |
| 保修 | 电子12月 / 非电子90天 |
| 9个政策页 | 全部通过 |
| JAMS仲裁 | Terms含 |
| 集体诉讼豁免 | Terms含 |
| 特拉华州法律 | Terms含 |
| CCPA | Privacy含 |
| Prop 65 | 含致癌+先天缺陷+OEHHA链接 |
| WCAG 2.1 AA | Accessibility含 |
| Footer合规 | Do Not Sell + Prop65 + Cookie + Accessibility |
| 社媒按钮 | 无（全站零社媒） |
| 30-day退货矛盾 | 无 |
| demo/dev文字 | 无 |
| 支付图标 | 7个纯SVG |
| $3.99-$6.99引流品 | 6个 |

## 六、首页8区段

1. **Hero** — hero-gradient + Framer Motion + CTA
2. **信任栏** — 4个信任标识
3. **分类瓷砖** — 7分类 + 1个"View All"卡片 = 8格4列
4. **精选产品** — 8个featured产品卡片
5. **内容指南** — 4步detailing流程 + 分类图标展示
6. **品牌证明** — 3条评价（Star图标）
7. **品牌故事** — 品牌使命
8. **订阅** — 邮件表单

## 七、待部署后替换的占位符

在 `src/config/site.ts` 中：
```
companyName: "[COMPANY_NAME]"
address: "[COMPANY_ADDRESS]"
email: "[CONTACT_EMAIL]"
phone: "[CONTACT_PHONE]"
url: "https://detailforge.com"
```

在所有政策页中通过 `siteConfig` 引用，替换site.ts中的值即可全站生效。

## 八、已知限制

1. **构建必须用 `--webpack`** — 本机Application Control策略阻止了`@next/swc-win32-x64-msvc`原生绑定，Turbopack不可用
2. **产品图片用`<img>`标签** — 非next/image，因为next/image对Shopify CDN优化在dev模式下有加载问题
3. **搜索功能未实现** — Header有搜索图标但无实际搜索逻辑
4. **产品评价未实现** — 按用户要求不编造评价数据
5. **心愿单/最近浏览/快速预览** — 未实现（进阶功能）
6. **支付/登录/注册** — 前端表单已就绪，后端API未接入

## 九、审计脚本

审计脚本位于：`C:\Users\app\AppData\Local\Temp\opencode\final_audit.py`

运行方式：
```bash
python3 "C:\Users\app\AppData\Local\Temp\opencode\final_audit.py"
```

检查项：产品数、分类分布、AI图片、社媒引用、demo文字、30-day矛盾、政策页完整性、Footer合规、SEO文件等。

## 十、产品数据重新生成

如需重新生成产品数据，运行：
```bash
python3 "C:\Users\app\AppData\Local\Temp\opencode\regen_products_v3.py"
```

该脚本从4个Shopify JSON文件重新筛选产品，排除：
- AI生成图片（文件名含`_ai.`/`_ai_`/`chatgpt`）
- B2B/批发/Case产品
- demo/二手/翻新产品
- 纯化学产品（标题含化学关键词）
- 超过$800的产品
- 描述不足100字符的产品
