# 图书管理系统设计方案与开发计划

## 1. 需求分析与系统架构设计
### 核心模块
- **用户管理**: 包含普通读者（Patron）和管理员（Librarian/Admin）的角色权限划分。
- **图书管理**: 图书信息（书名、作者、ISBN、分类等）的录入、修改、下架及库存状态追踪。
- **借阅与归还**: 支持图书借阅、归还、续借，以及逾期检测与罚单生成。
- **查询与统计**: 多维度检索（按书名、作者、关键字分类等），并为管理员提供借阅统计看板。

### 技术栈建议
- **前端**: React (Next.js) + Tailwind CSS + 组件库 (如 Shadcn UI 或 Ant Design)
- **后端**: Node.js (Express / NestJS) 或 Python (FastAPI / Django)
- **数据库**: PostgreSQL 或 MySQL (保证借还书事务的强一致性)
- **ORM 工具**: Prisma (Node.js) 或 SQLAlchemy (Python)

## 2. 数据库设计草案 (Schema Draft)
- **`Users` 表**: `id`, `username`, `password_hash`, `role`, `email`, `created_at`
- **`Books` 表**: `id`, `isbn`, `title`, `author`, `category`, `total_copies`, `available_copies`
- **`BorrowRecords` 表**: `id`, `user_id`, `book_id`, `borrow_date`, `due_date`, `return_date`, `status` (借出/已还/逾期), `fine_amount`

## 3. 详细实施步骤 (Implementation Steps)

### 第一阶段：项目初始化与环境搭建
- [ ] 初始化前后端代码仓库目录结构。
- [ ] 搭建本地或远程 PostgreSQL 数据库并配置连接。
- [ ] 引入并配置代码规范工具（ESLint, Prettier），确保遵循通用编码规范。

### 第二阶段：数据库建模与核心 API 开发
- [ ] 使用 ORM 编写数据库模型（Users, Books, BorrowRecords 表结构）及迁移文件。
- [ ] 实现用户注册、登录 API 及基于 JWT 的鉴权与权限校验中间件。
- [ ] 开发图书的 CRUD (增删改查) 接口，以及图书多维度检索 API。

### 第三阶段：借阅业务逻辑与事务处理
- [ ] 实现借阅接口：校验库存 `available_copies > 0`，创建借阅记录，并扣减库存（使用数据库事务确保一致性）。
- [ ] 实现归还接口：更新借阅记录状态，恢复可用库存，并计算逾期费用。
- [ ] 编写核心业务逻辑（尤其是借阅/归还事务）的单元测试，覆盖边界条件和错误分支。

### 第四阶段：前端页面与管理后台开发
- [ ] 读者端页面：图书列表与检索页、图书详情页、个人借阅历史与状态查询页。
- [ ] 管理员端页面：图书录入与库存管理台、用户管理台、全站借阅数据统计台。
- [ ] 统一进行前后端接口对接与功能联调。

### 第五阶段：测试审查与系统部署
- [ ] 运行完整的自动化代码检查与测试套件（Lint / Test / Build）。
- [ ] 按照提交与 PR 规范整理代码变更。
- [ ] 补充项目 README 说明（包含环境依赖、启动命令等），并完成系统部署。
