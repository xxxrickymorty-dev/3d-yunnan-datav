<div align="center">
  <h1>3D 云南数据可视化大屏</h1>
  <p>基于 Three.js + React 19 + ECharts 的 3D 地图可视化大屏项目</p>
  <p>云南省卫星纹理地形渲染 · 多图表联动 · 数据大屏</p>

<p>
    <a href="https://react.dev/">
      <img src="https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react" alt="React">
    </a>
    <a href="https://threejs.org/">
      <img src="https://img.shields.io/badge/Three.js-0.183-black?style=flat-square&logo=three.js" alt="Three.js">
    </a>
    <a href="https://www.typescriptlang.org/">
      <img src="https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript" alt="TypeScript">
    </a>
    <a href="https://vite.dev/">
      <img src="https://img.shields.io/badge/Vite-8.0-purple?style=flat-square&logo=vite" alt="Vite">
    </a>
    <a href="https://echarts.apache.org/">
      <img src="https://img.shields.io/badge/ECharts-6.0-orange?style=flat-square&logo=apacheecharts" alt="ECharts">
    </a>
</p>
</div>

## 简介

本项目是基于 [sc-datav](https://github.com/knight-L/sc-datav) 进行二次开发的 **云南省 3D 数据可视化大屏**，将原始四川省地理数据替换为云南省，并使用高分辨率卫星纹理（2048×2048）实现真实地形渲染。项目包含 3D 地图、卫星贴图、法线贴图、置换贴图、轮廓飞线、侧边扫光、多图表联动等功能。

## 预览

| Demo0 | Demo1 |
| ----- | ----- |
| ![demo0](./public/demo_0.jpg) | ![demo1](./public/demo_1.jpg) |

| Demo2 |
| ----- |
| ![demo2](./public/demo_2.jpg) |

## 地图轮廓贴图下载工具

[https://github.com/knight-L/sat-hunter](https://github.com/knight-L/sat-hunter)

## 功能特性

- **3D 地图可视化**：基于 Three.js 的云南省 3D 地形渲染，高分辨率卫星纹理覆盖
- **法线/置换贴图**：真实地形起伏效果，支持 3x / 5x 法线强度
- **省级地图展示**：云南省 16 个地级行政区精确呈现
- **多图表联动**：柱状图、折线图等多种数据可视化形式
- **响应式设计**：支持大屏自适应布局（autofit.js）
- **实时调试面板**：使用 Leva 实现参数实时调整

## 技术栈

| 分类 | 技术 | 版本 |
| --- | --- | --- |
| 核心框架 | React | 19 |
| 语言 | TypeScript | 5.9 |
| 构建工具 | Vite | 8.0 |
| 3D 可视化 | Three.js + @react-three/fiber + @react-three/drei | 0.183 / 9.4 / 10.7 |
| 后处理 | @react-three/postprocessing | 3.0 |
| 数据图表 | ECharts | 6.0 |
| 地理投影 | D3-geo (Mercator) | 3.1 |
| 状态管理 | Zustand | 5.0 |
| 动画 | GSAP | 3.13 |
| 样式 | Styled-components | 6.1 |
| 大屏适配 | autofit.js | 3.2 |
| 路由 | react-router | 7.9 |
| 调试工具 | Leva | 0.10 |

## 目录结构

```
src/
├── assets/                       # 静态资源
│   ├── sc.json                   # 云南省地理数据（GeoJSON）
│   ├── sc_outline.json           # 云南省轮廓数据
│   ├── sc_map.png                # 卫星纹理贴图（2048×2048）
│   ├── sc_normal_map.png         # 法线贴图（3x 强度）
│   ├── sc_normal_map1.png        # 法线贴图（5x 强度）
│   └── sc_displacement_map.png   # 置换贴图
├── components/                   # 通用组件
├── hooks/                        # 自定义 Hooks
├── pages/                        # 页面
│   ├── Index/                    # 首页（轮播导航）
│   ├── Demo0/                    # 基础地图 Demo
│   ├── Demo1/                    # 完整数据大屏 Demo
│   └── Demo2/                    # 进阶地图 Demo
└── App.tsx                       # 应用根组件
```

## 开发指南

### 环境要求

- Node.js >= 18
- pnpm >= 8

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
pnpm preview
```

## 致谢

本项目基于 [sc-datav](https://github.com/knight-L/sc-datav) 进行二次开发，感谢原作者 [knight-L](https://github.com/knight-L) 提供的高质量开源项目。

主要改动：

- 将地理数据从四川省替换为云南省（16 个地级行政区）
- 使用高分辨率卫星纹理（2048×2048）替代原始贴图
- 重新生成法线贴图和置换贴图以匹配云南省地形
- 应用省份边界遮罩，确保纹理边缘干净无缺口
- 移除 3D 模型展示页面（Demo3）
- 更新城市数据和首页轮播导航

## License

[MIT](./LICENSE)
