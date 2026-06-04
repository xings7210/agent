# 微商城项目启动说明

## 项目架构

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   前台 (my-shop) │      │   后台 (shop-system) │      │   后端服务      │
│   localhost:3000 │      │   localhost:3001     │      │   localhost:3002│
└────────┬────────┘      └────────┬────────┘      └────────┬────────┘
         │                        │                        │
         └────────────────────────┼────────────────────────┘
                                  ▼
                         ┌─────────────────┐
                         │   MySQL数据库    │
                         │   localhost:3306 │
                         └─────────────────┘
```

---

## 一、数据库准备

### 1.1 安装 MySQL

确保本地已安装 MySQL 数据库（建议版本 5.7 或 8.0）

### 1.2 创建数据库和表

```bash
# 登录 MySQL
mysql -u root -p

# 执行初始化脚本
source e:/vue/chapter08/backend/init.sql
```

或在 MySQL Workbench/Navicat 中执行 `e:/vue/chapter08/backend/init.sql` 文件

### 1.3 修改数据库配置

根据您的 MySQL 配置，修改 `e:/vue/chapter08/backend/.env` 文件：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password  # 修改为您的密码
DB_NAME=shop_db
```

---

## 二、启动后端服务

### 2.1 安装后端依赖

```bash
cd e:/vue/chapter08/backend
npm install
```

### 2.2 启动后端服务

```bash
# 开发模式（支持热更新）
npm run dev

# 或生产模式
npm run build
npm start
```

后端服务启动成功后会显示：
```
🚀 后端服务运行在 http://localhost:3002
📚 API文档 http://localhost:3002
✅ 数据库连接成功
```

---

## 三、启动前台商城

```bash
cd e:/vue/chapter08/my-shop
npm install
npm run dev
```

前台启动成功：
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: http://192.168.x.x:3000/
```

---

## 四、启动后台管理系统

```bash
cd e:/vue/chapter08/shop-system
npm install
npm run dev
```

后台启动成功：
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3001/
➜  Network: http://192.168.x.x:3001/
```

---

## 五、访问地址汇总

| 应用 | 地址 | 说明 |
|------|------|------|
| 前台商城 | http://localhost:3000 | 用户端商城 |
| 后台管理 | http://localhost:3001 | 管理员端 |
| 后端API | http://localhost:3002 | API服务 |
| API文档 | http://localhost:3002/ | 查看所有接口 |

---

## 六、测试账号

| 账号 | 密码 | 角色 |
|------|------|------|
| admin | 123456 | 管理员 |
| user001 | 123456 | 普通用户（王女士） |
| test | 123456 | 测试用户 |

---

## 七、API 接口列表

### 商品接口
- `GET /api/products` - 获取商品列表
- `GET /api/products/:id` - 获取商品详情
- `POST /api/products` - 创建商品
- `PUT /api/products/:id` - 更新商品
- `DELETE /api/products/:id` - 删除商品

### 分类接口
- `GET /api/categories` - 获取分类列表
- `GET /api/categories/:id` - 获取分类详情
- `POST /api/categories` - 创建分类
- `PUT /api/categories/:id` - 更新分类
- `DELETE /api/categories/:id` - 删除分类

### 用户接口
- `POST /api/users/register` - 用户注册
- `POST /api/users/login` - 用户登录
- `GET /api/users/info` - 获取用户信息
- `GET /api/users/balance` - 获取用户余额
- `POST /api/users/recharge` - 用户充值

### 购物车接口
- `GET /api/cart` - 获取购物车列表
- `POST /api/cart` - 添加购物车
- `PUT /api/cart/:id` - 更新购物车商品
- `DELETE /api/cart/:id` - 删除购物车商品
- `DELETE /api/cart` - 清空购物车

### 订单接口
- `GET /api/orders` - 获取订单列表
- `GET /api/orders/:id` - 获取订单详情
- `POST /api/orders` - 创建订单
- `PUT /api/orders/:id` - 更新订单状态

---

## 八、注意事项

1. **启动顺序**：先启动 MySQL → 再启动后端服务 → 最后启动前后台
2. **数据库连接**：确保 MySQL 服务已启动，且密码配置正确
3. **端口占用**：确保 3000、3001、3002 端口未被占用
4. **热更新**：后端使用 `npm run dev` 启动时支持热更新
5. **数据持久化**：所有数据都会保存在 MySQL 数据库中

---

## 九、快速启动脚本（Windows）

创建 `start-all.bat` 文件：

```batch
@echo off
echo === 启动微商城项目 ===

echo.
echo [1/4] 启动后端服务 (端口 3002)...
start cmd /k "cd /d e:\vue\chapter08\backend && npm run dev"

timeout /t 5 /nobreak > nul

echo [2/4] 启动后台管理系统 (端口 3001)...
start cmd /k "cd /d e:\vue\chapter08\shop-system && npm run dev"

timeout /t 3 /nobreak > nul

echo [3/4] 启动前台商城 (端口 3000)...
start cmd /k "cd /d e:\vue\chapter08\my-shop && npm run dev"

echo.
echo === 启动完成 ===
echo 前台商城: http://localhost:3000
echo 后台管理: http://localhost:3001
echo 后端服务: http://localhost:3002
echo.
pause
```

---

## 十、常见问题

### Q1: 数据库连接失败
- 检查 MySQL 服务是否启动
- 检查 `.env` 文件中的数据库密码是否正确
- 检查数据库是否已创建 `shop_db`

### Q2: 端口被占用
- 使用 `netstat -ano | findstr :3000` 查看端口占用情况
- 修改 `vite.config.ts` 中的端口号

### Q3: 前台无法访问后端API
- 确保后端服务已启动在 3002 端口
- 检查 `vite.config.ts` 中的代理配置是否正确

### Q4: 登录失败
- 确保已执行 `init.sql` 初始化数据库
- 测试账号：`user001` / `123456`
