## 1. 架构设计
```mermaid
graph TD
    A["Frontend (React + Vite)"] --> B["Game Engine (React Hooks)"]
    B --> C["State Management (Local State)"]
    C --> D["Storage (localStorage for High Score)"]
```

## 2. 技术说明
- **前端框架**: React@18 + tailwindcss@3 + vite
- **状态管理**: React Hooks (`useState`, `useEffect`, `useRef`, `useCallback`)
- **样式方案**: Tailwind CSS + 自定义 CSS (用于霓虹发光效果 `box-shadow` 和 `text-shadow`)
- **渲染引擎**: React DOM 渲染（通过 CSS Grid 构建游戏面板），由于是像素级别的小网格游戏，DOM 渲染结合 CSS 滤镜能更方便地实现霓虹光效，且性能足够。

## 3. 路由定义
| 路由 | 目的 |
|-------|---------|
| / | 游戏主页面，承载所有逻辑和视图 |

## 4. 数据模型
- `snake`: 坐标数组 `[{x, y}, ...]`，记录蛇的每一节身体的位置
- `food`: 坐标 `{x, y}`，记录当前食物的位置
- `direction`: 当前移动方向 `{x, y}`
- `status`: 游戏状态 `'idle' | 'playing' | 'gameover'`
- `score`: 当前分数 `number`
- `highScore`: 最高分 `number`，保存在 localStorage 中
