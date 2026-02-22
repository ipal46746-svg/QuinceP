---
name: markdown-to-wechat
description: 将 Markdown 内容转换成可直接粘贴到微信公众号编辑器的富文本 HTML，支持一键复制。适用于将技术文档、文章草稿等 Markdown 文件转换为微信公众号排版格式。
---

# Markdown 转微信公众号 Skill

将用户提供的 Markdown 内容转换为适合微信公众号编辑器的 HTML（带内联样式），输出可直接复制粘贴的完整富文本代码。

## 工作流程

1. 接收用户提供的 Markdown 内容（可以是文件路径或直接粘贴的文本）
2. 解析 Markdown 结构（标题、段落、代码块、列表、引用、加粗/斜体、分割线等）
3. 转换为带内联样式的 HTML
4. 输出最终结果

## 转换规则

### 整体样式要求
- 所有样式必须内联（微信公众号不支持外部 CSS 和 `<style>` 标签）
- 不使用任何 JavaScript
- 字体使用微信兼容字体：`-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- 整体容器：`max-width: 677px; margin: 0 auto; padding: 0 16px; color: #333; font-size: 15px; line-height: 1.8;`

### 各元素样式

**标题**
- H1: `font-size: 22px; font-weight: bold; color: #1a1a1a; margin: 24px 0 12px; border-left: 4px solid #07C160; padding-left: 10px; line-height: 1.4;`
- H2: `font-size: 19px; font-weight: bold; color: #1a1a1a; margin: 20px 0 10px; border-left: 3px solid #07C160; padding-left: 8px; line-height: 1.4;`
- H3: `font-size: 17px; font-weight: bold; color: #333; margin: 16px 0 8px;`

**段落**
- `margin: 12px 0; line-height: 1.8; font-size: 15px; color: #333;`

**代码块（fenced code）**
```
<pre style="background:#f6f8fa; border-radius:6px; padding:16px; overflow-x:auto; margin:16px 0; border:1px solid #e1e4e8;">
  <code style="font-family:'Courier New',Consolas,monospace; font-size:13px; color:#24292e; display:block; white-space:pre;">
    代码内容（HTML转义）
  </code>
</pre>
```

**行内代码**
- `<code style="background:#f0f0f0; padding:2px 5px; border-radius:3px; font-family:'Courier New',Consolas,monospace; font-size:13px; color:#c7254e;">内容</code>`

**引用块**
- `<blockquote style="border-left:4px solid #07C160; background:#f9f9f9; margin:16px 0; padding:10px 16px; color:#555; font-style:italic;">内容</blockquote>`

**无序列表**
- `<ul style="padding-left:20px; margin:12px 0;">`
- `<li style="margin:6px 0; line-height:1.8; color:#333;">内容</li>`

**有序列表**
- `<ol style="padding-left:20px; margin:12px 0;">`
- `<li style="margin:6px 0; line-height:1.8; color:#333;">内容</li>`

**加粗**
- `<strong style="font-weight:bold; color:#1a1a1a;">内容</strong>`

**斜体**
- `<em style="font-style:italic; color:#555;">内容</em>`

**分割线**
- `<hr style="border:none; border-top:1px solid #e5e5e5; margin:24px 0;">`

**图片**
- `<img src="URL" alt="描述" style="max-width:100%; display:block; margin:16px auto; border-radius:4px;">`
- 注意：微信公众号需要将图片上传到公众号素材库，转换时保留原 src 并添加注释提示用户替换

**链接**
- 微信公众号不支持超链接跳转，将链接转换为：`<span style="color:#07C160;">链接文字</span>`（链接文字），并在后面添加脚注或直接在括号内保留 URL

**表格**
```
<table style="border-collapse:collapse; width:100%; margin:16px 0; font-size:14px;">
  <thead>
    <tr style="background:#f2f2f2;">
      <th style="border:1px solid #ddd; padding:8px 12px; text-align:left; font-weight:bold; color:#333;">表头</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border:1px solid #ddd; padding:8px 12px; color:#333;">内容</td>
    </tr>
  </tbody>
</table>
```

## 输出格式

转换完成后，按以下格式输出：

1. 首先输出一段说明文字，告知用户如何使用
2. 然后输出完整的 HTML 代码块，用 ```html 包裹
3. 最后提示用户：选中代码块内所有内容 → 在浏览器中打开预览 → 复制预览内容 → 粘贴到公众号编辑器

## 特殊处理

- HTML 特殊字符转义：`<` → `&lt;`，`>` → `&gt;`，`&` → `&amp;`（仅在代码块内）
- 图片 src 为相对路径时，提醒用户手动上传并替换
- 删除线语法（`~~text~~`）：`<del style="color:#999; text-decoration:line-through;">内容</del>`
- 任务列表（`- [ ]` / `- [x]`）：转换为 ☐ / ☑ + 文字

## 示例调用

用户输入：
```
/markdown-to-wechat

# 我的文章标题

这是一段**正文内容**，支持 `行内代码`。

## 二级标题

- 列表项一
- 列表项二

> 这是引用内容

```python
print("Hello World")
```
```

助手应输出完整的带内联样式的 HTML，可直接粘贴到微信公众号图文编辑器中使用。

## 注意事项

- 微信公众号编辑器支持直接粘贴 HTML 富文本（不是粘贴源码，而是在浏览器中渲染后复制富文本）
- 推荐工作流：将 HTML 代码保存为 `.html` 文件 → 浏览器打开 → Ctrl+A 全选 → Ctrl+C 复制 → 粘贴到公众号编辑器
- 或者使用在线工具如 [MD2WeChat](https://md.openwrite.cn/) 对照参考
