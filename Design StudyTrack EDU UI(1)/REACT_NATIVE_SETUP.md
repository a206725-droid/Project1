# StudyTrack EDU - React Native 版本

## 安装步骤

### 1. 系统要求
- Node.js (推荐 v18 或更高版本)
- Android Studio
- Java JDK 17
- Android SDK

### 2. 安装依赖

```bash
# 进入项目目录
cd studytrack-edu

# 安装依赖
npm install
# 或使用 yarn
yarn install
```

### 3. 在Android上运行

#### 方法1：使用Android模拟器
```bash
# 启动Android模拟器（在Android Studio中）
# 然后运行
npm run android
# 或
yarn android
```

#### 方法2：使用真实设备
1. 在手机上启用开发者选项和USB调试
2. 用USB连接手机到电脑
3. 运行 `npm run android`

### 4. 在iOS上运行（仅Mac）
```bash
cd ios
pod install
cd ..
npm run ios
```

## 项目结构

```
studytrack-edu/
├── android/              # Android原生代码
├── ios/                  # iOS原生代码
├── src/                  # React Native源代码
│   ├── components/       # 组件
│   │   ├── SplashScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── HomeDashboard.tsx
│   │   ├── AddTaskScreen.tsx
│   │   ├── TaskDetailScreen.tsx
│   │   ├── ProgressScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── types/           # TypeScript类型定义
│   └── App.tsx          # 主应用组件
├── package.json
└── tsconfig.json
```

## 登录信息
- 账号：A206725
- 密码：00000

## 故障排除

### 如果遇到错误：
1. 清理缓存：`npm start -- --reset-cache`
2. 重新安装依赖：删除 `node_modules` 和 `package-lock.json`，然后重新运行 `npm install`
3. 清理Android构建：`cd android && ./gradlew clean`
