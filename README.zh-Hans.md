# EzySlides 下载

[English](README.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)


EzySlides 支持 .ezyslides 播放列表文件。请将便携版解压到可写入的文件夹。

EzySlides 是适用于 Mac 和 Windows 的离线幻灯片控制工具，提供独立的操作窗口和观众窗口。下载免费，无需账户或付款。本仓库仅提供下载与公开文档；应用源代码不公开。

## 下载 · 0.3.1

| 平台 | 软件包 | 下载 |
| --- | --- | --- |
| Mac Apple Silicon · macOS 13+ | DMG — 推荐 | [EzySlides-0.3.1-macOS-ARM64.dmg](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.dmg) |
| Mac Apple Silicon · macOS 13+ | ZIP — 备选 | [EzySlides-0.3.1-macOS-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.zip) |
| Windows x64 · Intel/AMD | 标准版 — 推荐 | [EzySlides-0.3.1-Windows-x64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64.zip) |
| Windows ARM64 · Windows on Arm | 标准版 — 推荐 | [EzySlides-0.3.1-Windows-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64.zip) |
| Windows x64 · Intel/AMD | 便携版 | [EzySlides-0.3.1-Windows-x64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64-PortableData.zip) |
| Windows ARM64 · Windows on Arm | 便携版 | [EzySlides-0.3.1-Windows-ARM64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64-PortableData.zip) |
| Mac | SHA-256 校验值 | [SHA256SUMS-macOS.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-macOS.txt) |
| Windows | SHA-256 校验值 | [SHA256SUMS-Windows.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-Windows.txt) |

## 系统要求

Mac：Apple Silicon 芯片，macOS 13 或更高版本；这些软件包不支持 Intel Mac。Windows：Windows 11 25H2（内部版本 26200）或更高版本，x64 或 ARM64 架构。Windows 软件包包含所需的 .NET 和 Windows App SDK 运行时。

## 在 Mac 上安装

1. 下载并打开 DMG，将左侧的 **EzySlides** 拖到右侧的 **Applications（应用程序）**。窗口中仅显示这两项。推出磁盘映像后，从应用程序文件夹打开 EzySlides。
2. 如使用备选 ZIP，请解压并将 EzySlides.app 移到应用程序文件夹。
3. 应用与 DMG 均使用 Developer ID 签名，但**未经 Apple 公证**。如果 macOS 阻止打开应用或 DMG，请先尝试打开一次并关闭提示，再前往**系统设置 → 隐私与安全性 → 安全性 → 仍要打开**，按要求认证并确认打开。如果安装后的应用单独被阻止，请重复此步骤。受管理的 Mac 可能不允许此操作。仅对您信任的本仓库下载执行此操作；不要绕过恶意软件或应用损坏警告。

## 在 Windows 上安装

1. Intel/AMD 电脑选择 **x64**；Windows on Arm 电脑选择 **ARM64**。大多数用户推荐标准版。
2. 将**整个 ZIP** 解压到可写文件夹，再运行 **EzySlides.exe**。请将 **App** 文件夹保留在同一目录。无需安装程序或管理员权限。
3. 应用可执行文件**未签名**，Windows 或组织策略可能警告或阻止运行。请勿关闭系统安全保护。

**标准版**将播放列表、导入的媒体和设置保存在 `%LOCALAPPDATA%\EzySlides`。**便携版**保存在 EzySlides.exe 旁的 `EzySlidesData` 文件夹。请将 `EzySlides.exe`、`App`、`EzySlidesData` 和 `ezyslides-portable.flag` 放在一起，并确保文件夹可写。

## 手动更新与备份

更新前退出 EzySlides，并使用**共享播放列表**备份重要播放列表。

- **Mac：**替换应用程序文件夹中的应用；原有应用容器中的资料库会保留。
- **Windows 标准版：**将新软件包解压到新文件夹并启动；用户资料库会保留。
- **Windows 便携版：**在**首次启动前**，将原有 `EzySlidesData` 文件夹复制到新解压的便携版文件夹。迁移时复制整个文件夹；删除该文件夹也会删除其中的资料库。

更新为手动操作，没有自动更新程序。开发版和已安装软件包的数据配置独立；请使用播放列表导出/导入在不同配置之间迁移。

## 验证下载

下载对应平台的校验文件。在终端或 PowerShell 中计算软件包的哈希值，并与文件中的值比较；必须完全一致。

Mac:

```sh
shasum -a 256 "EzySlides-0.3.1-macOS-ARM64.dmg"
```

Windows PowerShell:

```powershell
Get-FileHash .\EzySlides-0.3.1-Windows-x64.zip -Algorithm SHA256
```

## 帮助与声明

教程和安装指南见网站。如需帮助，请发送邮件至 **ezyslides.19dy2@aleeas.com**，提供操作系统、应用版本和复现步骤。除非确有必要且事先同意，请勿发送私人媒体或播放列表。GitHub Issues 已关闭。

[网站教程](https://ezyslides.epgem.workers.dev/zh-Hans/support/) · [发行说明](RELEASE-NOTES-0.3.1.zh-Hans.md) · [Apple 打开应用指南](https://support.apple.com/en-us/102445) · [第三方声明](THIRD_PARTY_NOTICES.txt)
