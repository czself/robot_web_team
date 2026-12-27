# YZ Control · RoboMaster 战队官网与队员门户

同一套 Next.js 和 TypeScript 应用服务三类使用者。访客查看机器人、招新报名和留言，队员登录查阅内部资料，管理员处理报名、内容审核和账号权限。

- **从报名到通知。** [报名接口](app/api/recruit/route.ts)校验表单并保存记录，配置 SMTP 后可发送邮件通知。留言先进入[审核队列](lib/wall.ts)，通过后才公开展示。
- **把访问权限落实到服务端。** [认证逻辑](lib/auth.ts)区分队员与管理员。账号停用、重置密码或权限变化时，[会话存储](lib/session-store.ts)撤销原会话。
- **验证关键流程。** [Vitest 用例](__tests__/)覆盖认证、会话和存储行为，[持续集成](.github/workflows/ci.yml)执行代码检查、类型检查、测试和构建。

[公开官网](https://yz-control.top/) · [本地开发](#本地开发) · [业务流程与手动验收](#业务流程与手动验收)

## 技术栈

| 层级 | 技术 | 源码与用途 |
| --- | --- | --- |
| 页面与接口 | Next.js 16 App Router、React 19、TypeScript | [app/](app/)组织公开页和队员门户，[Route Handlers](app/api/)处理报名、留言及队内操作 |
| 界面 | Tailwind CSS 4、CSS Modules、Three.js | [components/](components/)提供导航、机器人切换、图片预览和报名表单，钥匙扣按需加载 3D 模型 |
| 账号与会话 | TypeScript、Vercel KV | [auth.ts](lib/auth.ts)处理认证规则，[session-store.ts](lib/session-store.ts)管理会话，[kv.ts](lib/kv.ts)封装存储 |
| 报名通知 | Nodemailer、SMTP | [报名接口](app/api/recruit/route.ts)接入报名处理与邮件通知 |
| 验证 | Vitest、ESLint、TypeScript | [测试目录](__tests__/)覆盖账号认证、会话、CSRF 检查与 KV 行为 |

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:3000。本地开发在未配置远程 KV 时会使用进程内存储；重启开发服务器后，这些临时数据会清空。

## 环境变量

生产环境必须配置持久化 KV：

```bash
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

只有同时显式配置以下变量时，系统才会在首次登录请求中初始化管理员。用户名必须是 6–20 位数字学号，密码必须为 6–72 位并同时包含字母和数字；首次登录后必须修改密码：

```bash
TEAM_ADMIN_USERNAME=20260001
TEAM_ADMIN_PASSWORD=replace-with-a-strong-bootstrap-password
```

报名邮件通知：

```bash
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
SMTP_TO=
```

本地可将所需变量填入 `.env.local`。部署后可通过 [`/api/health`](app/api/health/route.ts) 检查 KV 与邮件通知配置状态。生产环境缺少 KV 时，依赖数据的接口会返回 `503`。

## 队徽钥匙扣

给纪念钥匙扣写入一条 URL / URI 记录 `https://yz-control.top/key`。这是独立的公开展示页，支持拖动旋转、翻面和切换机器人视角，访客无需登录，也不会产生考勤记录。打卡牌使用下方的独立链接。

[钥匙扣模型](app/key/model.ts)使用 REV 02 队徽板的轮廓、丝印与天线坐标，橙色沿线亮光是网页动画。更新模型时，同步更新 `public/key/front.webp` 和 `back.webp` 两张正反面预览，以便不支持 WebGL 的浏览器也能翻面。

## 队员牌名片

每位队员对应一个公开网址，如 `https://yz-control.top/card/shi-zhen`。向 NFC 标签写入单条 URL / URI 记录。翻面显示本人链接的二维码，存入通讯录会下载包含姓名、学校、战队、方向和本人网址的 vCard。名片页不调用登录或打卡接口。

[队员牌数据](data/member-roster.mjs)仅使用牌面姓名、拼音和方向，编号和各参赛阶段的职位不公开。拼音由网址中的 `slug` 显示为大写，写卡后请保持网址不变。共用图形来自 REV 02 队员牌的铜层与丝印，`public/cards/names/<slug>.svg` 是各自的姓名丝印，坐标系为 `0 0 58 85`。新增名片需要同时提供对应的姓名图形。任何拿到名片链接的人都可以查看并保存联系人。

运行 `npm run dev` 或 `npm run build` 时，[分享预览脚本](scripts/card-previews.mjs)会在启动前用姓名丝印生成各自的 1200 × 630 图片。更改名单或丝印后可执行 `npm run prebuild` 刷新 `public/cards/previews/`，生成结果由部署流程提供。

## NFC 打卡

在服务端配置 `NFC_CHECKIN_CODE`，使用随机的字母数字串，更新后重新部署。用 NFC Tools 给共用的 NTAG213 写一条 URL / URI 记录，格式为 `https://yz-control.top/nfc#<识别码>`，将尖括号和其中的文字替换为实际值。切勿将实际值提交到仓库。更换识别码后需要重写打卡牌。

队员用已登录的手机打开卡片网址就能打卡。未登录时在原页面登录，首次改密后用新密码重新登录，页面会接着打卡。首页和普通的 `/nfc` 地址不产生记录。识别码属于静态链接，复制链接也能打卡，无法用来证明本人到场。

队员空间展示自己的当日状态。管理员可在[打卡记录](/app/portal/admin/attendance/page.tsx)选择日期，查看队员姓名、学号、组别与首次打卡时间。记录按服务器北京时间划分日期，重复提交保留首次时间。后台新建账号默认选队员，已有权限不变。

## 重要约束

- 队内资料不要放在 `public/`，否则知道路径的人都能访问。
- `/portal/*` 需要队员登录。
- 普通队员可查看队内资料，但不能访问账号、资料、报名和留言管理接口。
- `/portal/admin/*` 及对应管理接口只允许管理员访问。
- 管理员创建的新账号必须在首次登录后修改初始密码；重置密码、停用账号或变更权限会撤销该账号的现有会话。
- 不开放游客自助注册，也不提供固定默认账号或默认密码。

## 业务流程与手动验收

首页与队徽专页使用[同一份机器人数据](data/robots.ts)。修改照片或参数后，在手机上横滑首页实车，点机型名称查看对应详情。证书清单来自[赛季战绩](data/awards.ts)。[技术方向](data/members.ts)与[培养路线](data/tech-star.ts)按方向标识对应，检查从两个方向进入报名表时的默认选项。

[2027 赛季新车](data/season.ts)单独维护，独立介绍页为 `/robots/infantry-2027` 和 `/robots/heavy-2027`。两个 SVG 只用于说明研发方向。更新实拍时保留原有网址，并核对页面的赛季标签。

| 场景 | 流程与观察点 |
| --- | --- |
| 招新报名 | 公开表单提交后由服务端校验字段并保存记录。配置 SMTP 后会发送报名通知，可在管理后台查看记录。[报名模块](lib/recruit.ts) |
| 留言审核 | 新留言以待审核状态保存，公开列表只展示已审核内容。后台通过后，在游客会话刷新留言墙检查可见性。[留言模块](lib/wall.ts) |
| 队员登录 | 登录后建立服务端会话。可分别用队员和管理员账号核对队内资料与管理页面的访问范围，再检查管理员停用账号后的会话状态。[会话存储](lib/session-store.ts) |

本地试跑可提交测试报名和留言，再用配置好的管理员账号检查记录与审核流程。验证部署持久化时，可在配置远程 KV 的环境重启应用后检查测试记录。

## 验证

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

同样的四项检查会在 GitHub Actions 中自动运行。
