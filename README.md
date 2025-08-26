# Express.js 專案說明

這是一個完整的 Express.js 網站專案，包含使用者註冊、登入功能。

## 專案結構

```
express/
├── controllers/          # 控制器 - 處理業務邏輯
│   └── userController.js # 使用者相關控制器
├── models/              # 資料模型
│   ├── User.js          # 使用者模型 (Zod 驗證)
│   └── index.js         # Prisma 客戶端
├── routes/              # 路由
│   ├── index.js         # 頁面路由
│   └── userRoutes.js    # 使用者 API 路由
├── views/               # EJS 樣板檔案
│   ├── index.ejs        # 首頁
│   ├── about.ejs        # 關於頁面
│   ├── register.ejs     # 註冊頁面
│   └── login.ejs        # 登入頁面
├── config/              # 設定檔 (空資料夾)
├── middleware/          # 中介軟體 (空資料夾)
├── .env                 # 環境變數
├── .env.example         # 環境變數範例
├── app.js              # 主應用程式
└── package.json        # 專案依賴
```

## 安裝的套件

### 生產環境依賴 (dependencies)
- **@prisma/client**: ^6.14.0 - Prisma ORM 客戶端
- **bcrypt**: ^6.0.0 - 密碼加密套件
- **dotenv**: ^17.2.1 - 環境變數管理
- **ejs**: ^3.1.10 - 模板引擎
- **express**: ^5.1.0 - Node.js 網路框架
- **jsonwebtoken**: ^9.0.2 - JWT 認證套件
- **prisma**: ^6.14.0 - Prisma ORM CLI 工具
- **zod**: ^4.1.3 - 資料驗證套件

### 開發環境依賴 (devDependencies)  
- **nodemon**: ^3.1.10 - 開發時自動重啟服務器

## 啟動專案

1. 安裝依賴套件：
```bash
npm install
```

2. 設定環境變數：
複製 `.env.example` 為 `.env` 並填入正確資訊：
```bash
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://username:password@localhost:5432/mydb"
JWT_SECRET=your_jwt_secret_key_here
BCRYPT_ROUNDS=10
```

3. 啟動伺服器：

**開發模式（推薦）：**
```bash
npm run dev
```
使用 nodemon 自動重啟，適合開發時使用。

**生產模式：**
```bash
npm start
```
或
```bash
node app.js
```

伺服器會在 http://localhost:3000 啟動。

## 頁面路由

- **GET /** - 首頁 (專案介紹、技術展示)
- **GET /about** - 關於頁面 (詳細技術架構說明)
- **GET /register** - 註冊頁面 (新用戶註冊表單)
- **GET /login** - 登入頁面 (用戶身份驗證表單)
- **GET /dashboard** - 會員頁面 (需要 JWT 驗證，顯示用戶資料)

## API 路由

### 使用者相關 API (`/api/users`)

- **POST /api/users/register** - 使用者註冊
  - 欄位：`username`, `email`, `password`
  - 功能：檢查重複帳號、密碼加密、建立使用者
  - 回傳：註冊成功訊息 (SweetAlert2 顯示)
  
- **POST /api/users/login** - 使用者登入
  - 欄位：`email`, `password`
  - 功能：驗證帳密、產生 JWT Token
  - 回傳：JWT token 和使用者資訊 (SweetAlert2 顯示)

- **GET /api/users/profile** - 取得使用者資料 (需驗證)
  - 標頭：`Authorization: Bearer <JWT_TOKEN>`
  - 功能：取得登入用戶的個人資料
  - 回傳：使用者資訊 (不含密碼)

## API 用途說明

這些 API 是用來處理表單提交的：

1. **註冊 API** - 當使用者在註冊頁面填寫表單並提交時，資料會送到這個 API 進行處理
2. **登入 API** - 當使用者在登入頁面填寫表單並提交時，資料會送到這個 API 驗證並產生 JWT token

## 資料庫設定 (MySQL)

### 資料庫連線設定
確保你的 `.env` 檔案包含正確的 MySQL 連線資訊：
```env
DATABASE_URL="mysql://root:password@127.0.0.1:3306/express"
```

### Prisma 初始化指令

1. **生成 Prisma 客戶端：**
```bash
npx prisma generate
```
根據 `schema.prisma` 自動產生 JavaScript/TypeScript 程式碼，讓你可以在程式中操作資料庫。

2. **推送 schema 到資料庫：**
```bash
npx prisma db push
```
直接把 schema 同步到資料庫，適合開發階段（不保留變更歷史記錄）。

3. **查看資料庫 (可選)：**
```bash
npx prisma studio
```
開啟網頁版資料庫管理介面，可以直接查看和編輯資料。

### 資料庫結構
專案會自動建立 `users` 表格包含以下欄位：
- `id` - 主鍵 (自動遞增)
- `username` - 使用者名稱 (唯一)
- `email` - 電子郵件 (唯一)
- `password` - 加密密碼
- `createdAt` - 建立時間
- `updatedAt` - 更新時間

## 功能特色

### 🔐 完整的使用者認證系統
- ✅ 使用者註冊/登入頁面
- ✅ 密碼 bcrypt 加密 (可設定加密輪數)
- ✅ JWT Token 驗證機制 (24小時有效期)
- ✅ 中介軟體路由保護
- ✅ 自動 Token 驗證和刷新

### 🎨 現代化使用者介面
- ✅ SweetAlert2 美觀彈窗通知
- ✅ 響應式設計 (適配手機/桌面)
- ✅ 統一的視覺風格和導航列
- ✅ 漸變背景和動畫效果
- ✅ 直觀的用戶體驗流程

### 💾 強大的資料庫整合
- ✅ MySQL 資料庫連接
- ✅ Prisma ORM 完整整合
- ✅ 自動資料驗證 (Zod)
- ✅ 防止重複註冊檢查
- ✅ 安全的資料庫查詢

### 📱 頁面功能
- ✅ **首頁** - 專案介紹和快速導航
- ✅ **關於頁面** - 技術架構詳細說明
- ✅ **註冊頁面** - 新用戶註冊
- ✅ **登入頁面** - 用戶身份驗證
- ✅ **會員頁面** - 登入後專屬頁面 (受保護)

### ⚡ 技術架構
- ✅ Express.js 5.x + Node.js
- ✅ EJS 樣板引擎
- ✅ 環境變數管理 (dotenv)
- ✅ 完整的錯誤處理

## 使用者體驗流程

1. **首頁瀏覽** → 用戶了解專案功能和技術
2. **註冊帳號** → SweetAlert2 美觀提示 → 自動跳轉登入頁面
3. **登入驗證** → JWT Token 儲存 → 歡迎訊息 → 進入會員頁面
4. **會員專區** → 查看個人資料 → 安全登出功能

## 開發進度

### ✅ 已完成功能
1. ~~設定資料庫連線和 Prisma Schema~~ ✅ 已完成
2. ~~實作 JWT 中介軟體進行路由保護~~ ✅ 已完成
3. ~~新增使用者個人資料頁面~~ ✅ 已完成
4. ~~新增 SweetAlert2 處理表單提交和錯誤顯示~~ ✅ 已完成
5. ~~統一所有頁面的視覺風格~~ ✅ 已完成

### 🔄 可繼續開發的功能
1. 實作密碼重設功能
2. 新增用戶頭像上傳
3. 實作記住我功能 (延長 Token 期限)
4. 新增用戶資料修改功能
5. 實作管理員權限系統
6. 新增日誌記錄系統
7. 實作電子郵件驗證

## 常用指令

### 啟動應用程式
```bash
# 開發模式啟動 (使用 nodemon 自動重啟)
npm run dev

# 生產模式啟動
npm start
```

### Prisma 資料庫指令
```bash
# 生成客戶端程式碼
npx prisma generate

# 開發階段：直接同步 schema (不保留歷史)
npx prisma db push

# 正式環境：建立遷移檔案 (保留變更歷史)
npx prisma migrate dev

# 開啟資料庫管理介面
npx prisma studio
```

### 開發流程
1. 修改 `prisma/schema.prisma`
2. 執行 `npx prisma db push` 同步到資料庫
3. 執行 `npx prisma generate` 更新客戶端
4. 執行 `npm run dev` 啟動開發伺服器