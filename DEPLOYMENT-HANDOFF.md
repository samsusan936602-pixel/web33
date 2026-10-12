# CHRIS ZELVORA 上线与邮件交接

更新日期：2026-09-23。正式站点：https://chriszelvora.com

## 网站与功能

- 公司：CHRIS ZELVORA INC。
- 企业地址：340 400 S, Provo, UT 84606, Utah County, United States。
- 客服：support@chriszelvora.com。未提供电话，页面不展示空号码。
- 现有目录共 72 款商品、216 个规格，已按要求全部开放选购。价格与图片沿用项目原有产品资料，没有接入实时库存或供应商同步；图片依赖原有 Shopify CDN。
- 保留购物车、Contact → Shipping → Payment → Review 四步结账，保留七种支付标识和卡片表单展示。卡片输入禁用，最终付款按钮禁用，无收款接口、无虚假成功订单、不清空购物车。运费为现有规则的估算，税费待支付开通后计算。
- 登录/注册仅使用客户当前浏览器的 localStorage；保存邮箱、随机盐及 PBKDF2-SHA256 密码验证值（600,000 次迭代），不保存明文密码、不向服务器发送账号凭证。支持错误密码提示、退出、删除本地账号。
- 本地账号是便利功能，不是服务端认证：不验证邮箱、不跨设备同步、没有邮件找回密码；清理浏览器站点数据后丢失。页面已明确说明。
- 联系表单打开客户邮件程序，由客户发送邮件；不会假装已发送。
- 个人身份信息、SSN、银行账户、API Key、SSH 私钥均未写入网站发布文件。

## 部署

| 项目 | 值 |
| --- | --- |
| 服务器 | 47.85.106.42 / Alibaba Cloud Linux 3 |
| 方式 | Next.js 静态导出 + Nginx；无本站 Node 常驻进程或额外监听端口 |
| 发布目录 | `/srv/chriszelvora/releases/20260923-01` |
| 当前目录软链接 | `/srv/chriszelvora/current` |
| Nginx 配置 | `/etc/nginx/conf.d/chriszelvora.conf` |
| 配置备份 | `/srv/chriszelvora/backups` |
| 日志 | `/var/log/nginx/chriszelvora.access.log`、`chriszelvora.error.log` |
| 证书 | `/etc/letsencrypt/live/chriszelvora.com/` |
| 证书到期 | 2026-12-22（UTC） |
| ACME 验证目录 | `/var/www/chriszelvora-acme` |
| 续期 | 已有 `certbot-renew.timer` 与 Nginx reload hook；HTTP/HTTPS 均保留 ACME 路径 |
| HTTPS | Cloudflare Full (strict)，HTTP 与 www 重定向到主域名 HTTPS |

发布包 `output/chriszelvora-20260923.tar.gz` 的 SHA256：

```
dee0aa3a5559456dcc6b201b9f1517ec16222f71d9897fc0569e1082da1eabbd
```

其他网站 `ericmavora.com` / `janizorvex.com` 的 Nginx 配置校验值在部署前后相同，部署后均返回 HTTP 200。其 3210/3211 服务端口未改动。

后续更新：本地 `npm run build`，只上传 `out/` 的内容到新的本站 release 目录，检查文件权限后切换本站 `current` 软链接。更新 Nginx 时先备份本站配置，再 `nginx -t`，仅测试通过后执行 `systemctl reload nginx`。不要覆盖主配置或其他域名配置。回滚应用时把 `current` 切回上一个 release；当前是首次发布，应保留本次 release 作为后续回滚基线。

`deploy/bootstrap.sh` 是本次首次部署记录，含防止覆盖现有本站配置的检查，不是可重复运行的更新脚本。

## DNS 清单

权威 NS：`denver.ns.cloudflare.com`、`kami.ns.cloudflare.com`。
完整值见同目录 `deploy/dns-records.csv` 和 `deploy/dns-records.json`，包含 Cloudflare DKIM 公钥全文。TTL 为 Auto（API 值 1）。

| 类型 | 名称 | 内容 | 优先级 / 代理 |
| --- | --- | --- | --- |
| A | @ | 47.85.106.42 | 已代理 |
| CNAME | www | chriszelvora.com | 已代理 |
| MX | @ | route3.mx.cloudflare.net | 5 / 仅 DNS |
| MX | @ | route1.mx.cloudflare.net | 21 / 仅 DNS |
| MX | @ | route2.mx.cloudflare.net | 99 / 仅 DNS |
| TXT | @ | `v=spf1 include:_spf.mx.cloudflare.net ~all` | 仅 DNS |
| TXT | @ | `brevo-code:845fbbcb1ed9c213fd3535493365cd95` | 仅 DNS |
| CNAME | brevo1._domainkey | b1.chriszelvora-com.dkim.brevo.com | 仅 DNS |
| CNAME | brevo2._domainkey | b2.chriszelvora-com.dkim.brevo.com | 仅 DNS |
| TXT | _dmarc | `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` | 仅 DNS |
| TXT | cf2024-1._domainkey | Cloudflare Email Routing 生成的 DKIM 公钥，见完整清单 | 仅 DNS |

没有旧 MX 冲突；SPF 仅一条。当前 Brevo 返回的域名认证要求是所有权 TXT、两个 DKIM CNAME、DMARC，没有另加根域 SPF 的要求。共享发信基础设施使用 Brevo 的 envelope sender/SPF，域名认证依赖 DKIM 对齐。不要另建第二条 SPF 或把 Gmail 的 MX 添加进来。DMARC 当前为监测策略 `p=none`，不是拒收策略。参见 [Brevo 域名认证说明](https://help.brevo.com/hc/en-us/articles/35852083084178-Domain-setup-for-better-email-deliverability)。

## 收发信

收信路由仅一条：

```
support@chriszelvora.com → Cloudflare Email Routing → randy.dalzell01@gmail.com
```

Gmail 目标邮箱已验证；Email Routing 状态 `ready`，Support 规则启用。Catch-all 未启用，不设置其他前缀。

Brevo 域名状态：`verified=true`、`authenticated=true`；两个 DKIM、所有权记录、DMARC 均为通过。发信身份 `CHRIS ZELVORA Support <support@chriszelvora.com>` 已创建并为 active。

### Gmail 设置（由你完成）

1. 登录 `randy.dalzell01@gmail.com`，打开设置 → 查看所有设置 → 账号和导入 → 以其他地址发送 → 添加其他电子邮件地址。
2. 名称填写 `CHRIS ZELVORA Support`；邮箱填写 `support@chriszelvora.com`。作为你自己的客服邮箱使用，可勾选“视为别名”。
3. 输入以下 SMTP 参数：

| 字段 | 值 |
| --- | --- |
| SMTP 服务器 | `smtp-relay.brevo.com` |
| 端口 | **465** |
| 加密 | **SSL**（隐式 TLS，已验证 TLS 1.3 握手与证书） |
| 用户名 | `bac6fd001@smtp-brevo.com` |
| 密码 | 在 Brevo 的 **SMTP & API → SMTP → Generate a new SMTP key** 获取的 SMTP Key |

4. SMTP 密码不是 Gmail 密码，也不是本次用于配置的 Brevo API Key。不要把 SMTP Key 放进网站源码或浏览器存储。
5. Gmail 会向 support 发送验证邮件，Cloudflare 将其转入上述 Gmail，按邮件确认。
6. 在“以其他地址发送”中按需要把 support 设为默认，并选择回复时使用收到邮件的地址。发送邮件时检查 From 为 support。
7. 从另一邮箱向 support 发一封邮件检查收信；再用 Gmail 的 support 别名回复，检查收件方“显示原始邮件”中的 DKIM/DMARC 和 SPF 结果。若从同一目标 Gmail 给自己转寄，可能受 Gmail 重复邮件处理影响，应使用另一个邮箱测试。

[Brevo SMTP 官方说明](https://help.brevo.com/hc/en-us/articles/7924908994450-Send-transactional-emails-using-Brevo-SMTP)。本轮未代填 Gmail、未获取 SMTP Key、未发送真实测试邮件，因此未宣称收件箱到达率或邮件评分已通过。DNS 认证有效不等于保证进入收件箱。

## 爬虫

Cloudflare `fight_mode=false`，AI/content/crawler protection 均 disabled，AI training/search/user 限制 disabled；关闭托管 robots 和 Bot Preference Sync，并把 `cf_robots_variant` 设为 off。没有额外自定义 WAF 拦截规则。

线上 `robots.txt` 为 `User-agent: * / Allow: /`，引用正式域名 sitemap。Googlebot、GPTBot、ClaudeBot 请求均得到 HTTP 200 和允许抓取的内容。登录页设置 noindex，公开商品页允许抓取；允许抓取不保证搜索引擎收录。

## 验证记录

- `npm run build` 成功，95 个静态页面生成，72 个商品路由全部导出。
- 自动测试 8/8 通过。
- ESLint：0 errors，2 个原有 ProductGallery 原生 img 性能提示。
- 浏览器本地与正式域名：注册、刷新后登录状态、本地密码校验、退出、删除账号、购物车、结账预览和支付标识均已检查。
- 390px 手机宽度下已检查登录和结账，无横向溢出。
- 83 个线上地址（含全部商品页）均 HTTP 200。
- 1.1.1.1 和 8.8.8.8 均解析到 MX、SPF、DKIM、DMARC 和 Brevo 验证记录。
- 静态发布文件扫描 576 个文本文件，未发现 API Key、私钥或公司联系方式占位符。
- 线上页面浏览器未报告 JS 错误；HTTPS 主域、www 重定向、HTTP 重定向已检查。
- 证书续期演练成功：`certbot renew --cert-name chriszelvora.com --dry-run --no-random-sleep-on-renew`。

本地截图与检查数据位于 `output/`；Cloudflare 修改前后备份在用户目录 `.codex/private-backups/chriszelvora-20260923/`。未将账号 API 凭证写入交接文件。
