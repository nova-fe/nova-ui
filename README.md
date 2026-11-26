# Nova UI

> 轻量、可定制、面向 **uni-app x 蒸汽模式（Vapor Mode）** 原生构建的跨 6 端移动端组件库（参考 Vant 4 设计规范，全量覆盖 **81 大类 / 101 个组件**）

[![npm](https://img.shields.io/npm/v/nova-ui-x.svg?color=1989fa)](https://www.npmjs.com/package/nova-ui-x)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![uni-app x](https://img.shields.io/badge/uni--app%20x-Vapor%20Mode-42b883.svg)](https://doc.dcloud.net.cn/uni-app-x/)
[![Components](https://img.shields.io/badge/Components-81%20categories%20%2F%20101%20uvue-1989fa.svg)](#组件清单)

📖 **在线文档**：[https://nova-fe.github.io/nova-ui-docs/](https://nova-fe.github.io/nova-ui-docs/) ｜ **文档仓库**：[`nova-fe/nova-ui-docs`](https://github.com/nova-fe/nova-ui-docs) ｜ **npm 包**：[`nova-ui-x`](https://www.npmjs.com/package/nova-ui-x)

---

## 特性

- **全 6 端一致**：一套 `.uvue` + TypeScript 源码，零报错通过 **Android（Vapor）**、**iOS（Vapor）**、**H5 / Web**、**微信小程序（`mp-weixin`）**、**支付宝小程序（`mp-alipay`）** 编译与运行。
- **严守蒸汽模式与 UCSS 规范**：默认 `<script setup lang="ts">`，适配 `styleIsolationVersion: "2"`；全库扁平单类选择器，无 `::before` / `::after` 伪元素、无外部 SVG 或字体依赖。
- **全量 Vant 4 覆盖**：内置 **81 类共 101 个** `nv-*` 组件，含基础、表单（支持农历/节气日历、手写签名、密码显隐切换）、反馈、展示、导航、业务组件。
- **Easycom 零注册按需编译**：符合 DCloud `uni_modules` 标准，放入 `uni_modules/nova-ui/` 后直接在页面使用 `<nv-button>` 等组件，无需手动 `import`。
- **完整亮暗主题系统**：内置 Design Tokens 与 `<nv-config-provider>`，支持一键暗黑模式与品牌主色动态覆写。
- **自研纯 View 几何图标**：内置跨端像素级清晰几何图标（房屋、放大镜、双人/单人轮廓、睁闭眼、齿轮、购物车、定位针等），自动跟随亮暗主题与任意 `size`/`color`。

---

## 快速上手

### 1. 安装 / 引入

#### 方式一：通过 npm 安装（推荐）

```bash
npm install nova-ui-x
# 或 pnpm add nova-ui-x
```

在项目根目录 `pages.json` 中配置 `easycom` 映射规则，即可自动按需编译全部 `<nv-*>` 组件：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^nv-(.*)": "nova-ui-x/components/nv-$1/nv-$1.uvue"
    }
  }
}
```

#### 方式二：通过 `uni_modules` 目录引入（HBuilderX 零配置）

将本仓库中的 `uni_modules/nova-ui` 目录复制到你的 **uni-app x（蒸汽模式）** 工程根目录的 `uni_modules/` 下（无需配置 `pages.json`）：

```text
your-uniappx-project/
├── uni_modules/
│   └── nova-ui/
│       ├── components/        # 101 个 nv-* Easycom 组件
│       ├── common/            # 主题、工具、组合式函数、农历算法、指令式门户
│       ├── theme.scss         # 全局主题变量与内置工具类
│       ├── index.ts           # API 与类型统一出口
│       └── package.json
├── pages/
├── App.uvue
└── manifest.json
```

确保工程 `manifest.json` 已开启蒸汽模式与样式隔离 2.0：

```json
{
  "uni-app-x": {
    "vapor": true,
    "styleIsolationVersion": "2"
  }
}
```

### 2. 引入全局样式（可选）

在 `App.uvue` 或全局样式文件中引入主题变量与内置工具类（如 `nv-ellipsis`、`nv-hairline--surround`）：

```scss
// npm 安装方式
@import 'nova-ui-x/theme.scss';

// 或 uni_modules 引入方式
// @import '@/uni_modules/nova-ui/theme.scss';
```

### 3. 直接在页面中使用组件（Easycom 自动按需引入）

无需在 `<script setup>` 中手动注册组件，直接在 `.uvue` 模板里编写 `nv-*` 标签即可：

```html
<template>
  <nv-config-provider :theme="theme">
    <view class="demo">
      <nv-button type="primary" round @click="onTap">主要按钮</nv-button>

      <nv-cell-group inset title="表单示例">
        <nv-field
          v-model="password"
          label="密码"
          type="password"
          placeholder="请输入密码"
          show-password-toggle
          clearable
        />
      </nv-cell-group>

      <!-- 指令式反馈门户（Toast / Dialog / Notify / ImagePreview） -->
      <nv-portal />
    </view>
  </nv-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { showToast, showDialog, type NvThemeMode } from 'nova-ui-x'
// 如使用 uni_modules 方式引入：
// import { showToast, showDialog, type NvThemeMode } from '@/uni_modules/nova-ui/index'

const theme = ref<NvThemeMode>('light')
const password = ref('')

const onTap = () => {
  showToast('欢迎使用 Nova UI')
}
</script>
```

---

## 指令式调用（Toast / Dialog / Notify / ImagePreview）

在页面根容器内放置一次 `<nv-portal />` 后，即可在任意逻辑中函数式唤起：

```ts
import {
  showToast,
  showSuccessToast,
  showFailToast,
  showLoadingToast,
  closeToast,
  showDialog,
  showConfirmDialog,
  showNotify,
  showImagePreview
} from '@/uni_modules/nova-ui/index'

// 轻提示
showSuccessToast('保存成功')

// 确认弹窗
await showConfirmDialog({
  title: '提示',
  message: '确认提交当前表单吗？'
})

// 消息通知
showNotify({ type: 'primary', message: '有一条新通知' })

// 图片预览
showImagePreview(['/static/logo.png'])
```

---

## 主题定制与暗黑模式

使用 `<nv-config-provider>` 即可对整页或局部区域切换亮暗模式及自定义 Design Tokens：

```html
<nv-config-provider
  :theme="isDark ? 'dark' : 'light'"
  :theme-vars="{ primaryColor: '#7232dd', buttonPrimaryBackground: '#7232dd' }"
>
  <nv-button type="primary">品牌紫按钮</nv-button>
</nv-config-provider>
```

---

## 组件清单（81 类 / 101 组件）

| 分类 | 数量 | 包含组件 |
| --- | :---: | --- |
| **基础组件** | 10 | Button、Cell / CellGroup、ConfigProvider、Icon、Image、Layout (Row / Col)、Popup、Space、Style 内置样式、Toast |
| **表单组件** | 19 | Calendar（支持农历/传统节日/二十四节气）、Cascader、Checkbox / CheckboxGroup、DatePicker、Field（支持密码显隐切换）、Form、NumberKeyboard、PasswordInput、Picker、PickerGroup、Radio / RadioGroup、Rate、Search、Signature（跨端 2D Canvas 手写签名）、Slider、Stepper、Switch、TimePicker、Uploader |
| **反馈组件** | 12 | ActionSheet、Barrage、Dialog、DropdownMenu / DropdownItem、FloatingPanel、FloatingBubble、Loading、Notify、Overlay、PullRefresh、ShareSheet、SwipeCell |
| **展示组件** | 21 | Badge、Circle、Collapse / CollapseItem、CountDown、Divider、Empty、Highlight、ImagePreview、Lazyload、List、NoticeBar、Popover、Progress、RollingText、Skeleton（含 Avatar / Image / Paragraph / Title）、Steps / Step、Sticky、Swipe / SwipeItem、Tag、TextEllipsis、Watermark |
| **导航组件** | 10 | ActionBar（含 Icon / Button）、BackTop、Grid / GridItem、IndexBar / IndexAnchor、NavBar、Pagination、Sidebar / SidebarItem、Tabs / Tab、Tabbar / TabbarItem、TreeSelect |
| **业务组件** | 9 | AddressEdit、AddressList、Area、Card、ContactCard、ContactEdit、ContactList、Coupon（CouponCell / CouponList）、SubmitBar |

---

## 本地开发与同步

本仓库自带同步脚本与组件脚手架，方便在 HBuilderX 蒸汽模式工程中实时联调：

```bash
# 1. 一次性同步 uni_modules/nova-ui 与 7 个示例页到 HBuilderX 测试工程
npm run sync

# 2. 开发期监听文件变更自动同步
npm run watch

# 3. 按蒸汽模式 + UCSS 规范快速生成新组件骨架
npm run new -- my-widget
```

> 可通过环境变量 `NOVA_TEMPLATE_DIR=/path/to/your/uniappx-project npm run sync` 指定目标 HBuilderX 工程目录。

---

## 发布到 npm（`nova-ui-x`）

本仓库支持 **本地命令发布** 与 **GitHub Actions Tag 自动发布** 两种方式：

### 方式一：本地发布

```bash
# 1. 登录 npm 官方源（首次发布执行一次即可）
npm login --registry=https://registry.npmjs.org

# 2. 预演打包内容（不实际发布）
npm run pack:npm

# 3. 正式发布到 npmjs.org
npm run publish:npm
```

### 方式二：GitHub Actions 自动发布（推荐）

1. 在 [npmjs.com](https://www.npmjs.com/) 生成一个 **Granular Access Token**（具备 `nova-ui-x` 的 Read and write 权限，勾选 Bypass 2FA for automation）。
2. 在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 新增 Secret：`NPM_TOKEN`。
3. 更新 `uni_modules/nova-ui/package.json` 版本号并推送对应的 Tag，即可自动校验打包并附带 `--provenance` 发布：

```bash
git tag v0.1.0
git push origin v0.1.0
```

---

## 目录结构

```text
nova/
├── uni_modules/nova-ui/      # 核心组件库（可直接复制到任意 uni-app x 工程）
├── playground/pages/nova-demo/  # 全量 81 类组件交互演示页面
├── scripts/
│   ├── sync-template.mjs     # 同步至 HBuilderX 工程并自动注册路由
│   └── new-component.mjs     # 组件脚手架生成器
├── LICENSE
└── README.md
```

---

## 开源协议

本项目基于 [MIT](./LICENSE) 协议开源。
