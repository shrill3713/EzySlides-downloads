# EzySlidesのダウンロード

[English](README.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)


EzySlidesは.ezyslides形式のプレイリストに対応しています。ポータブル版は書き込み可能なフォルダに展開してください。

EzySlidesは、操作用と観客用の独立したウインドウを備えたMac・Windows向けのオフラインスライドショー操作アプリです。ダウンロードは無料で、アカウントや支払いは不要です。このリポジトリには配布物と公開ドキュメントのみを置いています。アプリのソースコードは非公開です。

## ダウンロード · 0.3.1

| プラットフォーム | パッケージ | ダウンロード |
| --- | --- | --- |
| Mac Apple Silicon · macOS 13+ | DMG — 推奨 | [EzySlides-0.3.1-macOS-ARM64.dmg](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.dmg) |
| Mac Apple Silicon · macOS 13+ | ZIP — 代替 | [EzySlides-0.3.1-macOS-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.zip) |
| Windows x64 · Intel/AMD | 標準版 — 推奨 | [EzySlides-0.3.1-Windows-x64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64.zip) |
| Windows ARM64 · Windows on Arm | 標準版 — 推奨 | [EzySlides-0.3.1-Windows-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64.zip) |
| Windows x64 · Intel/AMD | ポータブル版 | [EzySlides-0.3.1-Windows-x64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64-PortableData.zip) |
| Windows ARM64 · Windows on Arm | ポータブル版 | [EzySlides-0.3.1-Windows-ARM64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64-PortableData.zip) |
| Mac | SHA-256チェックサム | [SHA256SUMS-macOS.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-macOS.txt) |
| Windows | SHA-256チェックサム | [SHA256SUMS-Windows.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-Windows.txt) |

## 動作環境

Mac：Apple Silicon搭載、macOS 13以降。これらのパッケージはIntel Macに対応していません。Windows：Windows 11 25H2（ビルド26200）以降、x64またはARM64。Windowsパッケージには.NETとWindows App SDKのランタイムを同梱しています。

## Macへのインストール

1. DMGをダウンロードして開き、左側の **EzySlides** を右側の **Applications（アプリケーション）** にドラッグします。表示される項目はこの2つだけです。ディスクイメージを取り出してから、アプリケーションフォルダのEzySlidesを開きます。
2. 代替のZIPを使う場合は、展開してEzySlides.appをアプリケーションフォルダに移動します。
3. アプリとDMGはDeveloper IDで署名されていますが、**Appleによる公証は受けていません**。macOSにブロックされた場合は、その項目を一度開こうとして警告を閉じ、**システム設定 → プライバシーとセキュリティ → セキュリティ → このまま開く**を選び、認証して開きます。インストール後のアプリも個別にブロックされた場合は繰り返します。管理対象のMacでは許可されない場合があります。このリポジトリから入手した信頼できるファイルに限って行い、マルウェアや破損の警告は回避しないでください。

## Windowsへのインストール

1. Intel/AMD搭載PCでは **x64**、Windows on Armでは **ARM64** を選びます。通常は標準版を推奨します。
2. **ZIP全体**を書き込み可能なフォルダに展開し、**EzySlides.exe** を実行します。**App** フォルダは同じ場所に置いてください。インストーラや管理者権限は不要です。
3. アプリの実行ファイルは**未署名**です。Windowsや組織のポリシーにより警告・ブロックされることがあります。システムのセキュリティ保護は無効にしないでください。

**標準版**はプレイリスト、取り込んだメディア、設定を `%LOCALAPPDATA%\EzySlides` に保存します。**ポータブル版**はEzySlides.exeの隣の `EzySlidesData` に保存します。`EzySlides.exe`、`App`、`EzySlidesData`、`ezyslides-portable.flag` を一緒に保ち、フォルダを書き込み可能にしてください。

## 手動更新とバックアップ

更新前にEzySlidesを終了し、**プレイリストを共有**で大切なプレイリストをバックアップしてください。

- **Mac：**アプリケーションフォルダのアプリを置き換えます。既存のアプリコンテナ内のライブラリは保持されます。
- **Windows標準版：**新しいフォルダに展開して起動します。ユーザーごとのライブラリは保持されます。
- **Windowsポータブル版：****起動する前に**、既存の `EzySlidesData` を新しく展開したポータブル版フォルダへコピーします。移動時はフォルダ全体をコピーしてください。そのフォルダを削除するとライブラリも削除されます。

更新は手動です。自動更新機能はありません。開発用とインストール済みパッケージのデータは別管理です。移行にはプレイリストの書き出し・読み込みを使ってください。

## ダウンロードの検証

対応するプラットフォームのチェックサムファイルをダウンロードします。ターミナルまたはPowerShellでパッケージのハッシュ値を計算し、ファイル内の値と完全に一致することを確認してください。

Mac:

```sh
shasum -a 256 "EzySlides-0.3.1-macOS-ARM64.dmg"
```

Windows PowerShell:

```powershell
Get-FileHash .\EzySlides-0.3.1-Windows-x64.zip -Algorithm SHA256
```

## サポートとライセンス情報

チュートリアルとインストールガイドはウェブサイトをご覧ください。お問い合わせは **ezyslides.19dy2@aleeas.com** へ、OS、アプリのバージョン、再現手順を添えてお送りください。必要性と同意を確認するまでは、非公開のメディアやプレイリストを送らないでください。GitHub Issuesは無効です。

[ウェブサイトのチュートリアル](https://ezyslides.epgem.workers.dev/ja/support/) · [リリースノート](RELEASE-NOTES-0.3.1.ja.md) · [Appleのアプリ起動ガイド](https://support.apple.com/en-us/102445) · [サードパーティのライセンス情報](THIRD_PARTY_NOTICES.txt)
