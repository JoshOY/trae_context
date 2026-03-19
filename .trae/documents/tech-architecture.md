# 1. 架构设计
前端主导架构，使用本地存储或模拟数据来管理状态与学习记录。
```mermaid
graph TD
    A["用户界面 (React Components)"] --> B["状态管理 (Zustand)"]
    B --> C["本地持久化 (localStorage)"]
    A --> D["路由与导航 (React Router)"]
    A --> E["动画引擎 (Framer Motion)"]
    D --> B
```

# 2. 技术栈说明
- **前端核心**：React@18 + Vite
- **样式与设计**：Tailwind CSS@3 + Lucide-React (图标)
- **状态管理**：Zustand (轻量级，支持持久化)
- **动画库**：Framer Motion (用于卡片切换、进度动画、徽章获取动效)
- **初始化工具**：vite-init / create-vite
- **持久化方案**：localStorage / IndexedDB (暂代后端数据存储)

# 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| `/` | 落地页与注册/登录入口 |
| `/dashboard` | 学习仪表盘（学习进度追踪与路径推荐） |
| `/course` | 分级课程体系（学习路线图） |
| `/practice/:type` | 互动练习模块（单词记忆、语法练习、口语跟读、听力训练） |
| `/community` | 社区交流与排行榜 |
| `/profile` | 个人中心与成就徽章展示 |

# 4. 模拟 API 定义 (若后续接入后端)
```typescript
// 用户资料定义
interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  currentLanguage: 'en' | 'ja' | 'ko';
  level: string; // 初级、中级、高级
  xp: number; // 经验值
  streak: number; // 连续学习天数
  achievements: string[]; // 获得的徽章 ID 列表
}

// 课程节点定义
interface CourseNode {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  status: 'locked' | 'available' | 'completed';
  score: number;
}

// 交互式练习题定义
interface Question {
  id: string;
  type: 'flashcard' | 'multiple-choice' | 'audio' | 'voice';
  prompt: string; // 问题内容
  options?: string[]; // 选项（如果是选择题）
  correctAnswer: string | number;
  audioUrl?: string; // 听力或发音参考
}
```

# 5. 数据流示意图 (前端模拟)
```mermaid
graph LR
    A["UI 组件 (交互)"] -->|分发动作| B["Zustand Store"]
    B -->|调用业务逻辑| C["更新进度/增加 XP"]
    C -->|保存| D["localStorage"]
    D -->|状态映射| B
    B -->|触发重渲染| A
```

# 6. 数据模型 (本地持久化结构)
### 6.1 数据模型定义
```mermaid
erDiagram
    USER ||--o{ PROGRESS : tracks
    USER ||--o{ ACHIEVEMENT : earns
    COURSE ||--o{ LESSON : contains
    LESSON ||--o{ QUESTION : includes
    PROGRESS }|--|| LESSON : updates
```

### 6.2 状态结构设计
```typescript
// 示例 Zustand Store 结构
type AppState = {
  user: UserProfile | null;
  courses: CourseNode[];
  progress: Record<string, number>; // lessonId -> score
  login: (user: UserProfile) => void;
  completeLesson: (lessonId: string, score: number) => void;
  unlockAchievement: (achievementId: string) => void;
}
```
