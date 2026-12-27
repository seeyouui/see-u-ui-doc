import type { DefaultTheme } from "vitepress";
import { apiSidebar, commonSidebar } from "./sidebar";

// Navigation order and paths come from the Chinese sidebar. Add only labels
// that cannot be read from a component title or an API path here.
const labels: Record<string, string> = {
  "介绍": "Introduction",
  "安装": "Installation",
  "配置": "Configuration",
  "国际化": "Internationalization",
  "定制主题": "Custom Theme",
  "快速上手": "Quick Start",
  "注意事项": "Precautions",
  "更新日志": "Changelog",
  "AI 总览": "AI Overview",
  "MCP 接入": "MCP Integration",
  "Agent 规则": "Agent Rules",
  "IDE 补全": "IDE Completion",
  "基础组件": "Basic Components",
  "Code 验证码输入框": "Code Input",
  "表单组件": "Form Components",
  "布局组件": "Layout Components",
  "数据组件": "Data Components",
  "反馈组件": "Feedback Components",
  "导航组件": "Navigation Components",
  "内容解析": "Rich Text Components",
  "业务组件": "Business Components",
  "组件": "Components"
};

function translate(item: DefaultTheme.SidebarItem): DefaultTheme.SidebarItem {
  const { text = "", link, items } = item;
  let title = labels[text];
  if (!title && link?.startsWith("/components/")) title = text.split(" ")[0];
  if (!title && link?.startsWith("/api/")) title = link.slice(link.lastIndexOf("/") + 1);
  if (!title && /[\u3400-\u9fff]/.test(text)) {
    throw new Error("Missing English sidebar label for " + text);
  }
  const translated = { ...item, text: title || text };
  if (link) translated.link = "/en" + link;
  if (items) translated.items = items.map(translate);
  return translated;
}

export const commonSidebarEn = commonSidebar.map(translate);
export const apiSidebarEn = apiSidebar.map(translate);
