<details lang="en" name="readme-languages" open>
<summary>English</summary>

<img src="assets/mac-0.4.0/app-icon.png" alt="EzySlides" width="96" height="96">

# EzySlides

A simple, compact slideshow controller for Mac and Windows. Keep your controls hidden and your audience output clear.

## Get started

EzySlides uses your existing files directly. It does not duplicate or store slides or media inside the app.

1. Organize your images and videos in a folder.
2. Add them to EzySlides.
3. Arrange slides, trim videos, and play your slideshow.

Your session lasts until you close the app. Slide order and edits are not saved. Your original files stay unchanged.

## Add and edit

- **Add slides:** Add files or a folder, or drag them into the controller. Folder contents load in filename order. Use prefixes such as `01`, `02`, `03` for your preferred order, then rearrange slides as needed.
- **Trim videos:** Select a video, right-click → **Edit**, adjust the trim handles or Start/End times, then **Apply**. The source video is never altered.

## Present your way

- **Output:** Place the audience window on any connected display, windowed or fullscreen.
- **Standby:** Show a custom message or a black screen between slides.
- **Frameless:** Hide the audience window's title bar and frame. Resize from its edges or corners; press and drag inside to move it.
- **Local Monitor:** See the live audience output on your own screen when the main display is difficult to see or viewed at an angle.
- **Playback:** Play individual slides, use **Play All** in slide order, or **Shuffle** for random order.

Output and monitor options are available from the controller's gear button.

## Downloads and help

[Latest release](https://github.com/shrill3713/EzySlides-downloads/releases/latest) · [All releases](https://github.com/shrill3713/EzySlides-downloads/releases)

See each release for supported systems, installation instructions, and build details. This overview describes the current session-based app; older Mac and Windows releases may behave differently.

### Install EzySlides

Download the package and its checksum file from the same GitHub release. In the commands below, replace the example filename with the name of the file you downloaded and run the command from your download folder. Continue only if the SHA-256 value matches the line for that filename in the checksum file.

- **Mac (Apple Silicon).** Download the DMG and `SHA256SUMS-macOS.txt`. In Terminal, run `shasum -a 256 "downloaded-file.dmg"`. Once the checksum matches, open the DMG, drag EzySlides to **Applications**, and open the app from there. If macOS blocks the first launch, open **System Settings → Privacy & Security**, choose **Open Anyway** if offered, and confirm.
- **Windows.** Download the ZIP for your PC (x64 or ARM64) and `SHA256SUMS-Windows.txt`. In PowerShell, run `Get-FileHash -Algorithm SHA256 -LiteralPath '.\downloaded-file.zip'`. Once the checksum matches, extract the entire ZIP and open `EzySlides.exe` from the extracted folder. If SmartScreen shows **Windows protected your PC**, choose **More info → Run anyway** if offered.

### Windows help

#### Zoom audio over HDMI

If you use an HDMI TV as the audience display, open **Zoom → Settings → Audio → Speaker** and select the PC’s built-in speakers or a separate wired or Bluetooth speaker instead of the TV speakers. Then share the EzySlides audience window with **Share Sound** enabled. On Windows, selecting the HDMI TV as Zoom’s speaker can make local volume changes affect what attendees hear.

#### Keep the audience display steady with taskbar previews

If hovering over a taskbar preview temporarily hides the audience window:

1. Press **Win + R**, enter `SystemPropertiesPerformance.exe`, and press **Enter**.
2. On the **Visual Effects** tab, clear **Enable Peek**.
3. Click **Apply**, then **OK**.

The thumbnails still appear when you hover. The audience display stays in place until you click a preview.

Support: **ezyslides.19dy2@aleeas.com** · [Third-party notices](THIRD_PARTY_NOTICES.txt)

</details>

<details lang="zh-Hans" name="readme-languages">
<summary>简体中文</summary>

<img src="assets/mac-0.4.0/app-icon.png" alt="EzySlides" width="96" height="96">

# EzySlides

适用于 Mac 和 Windows 的简洁、小巧的幻灯片播放控制器。隐藏操作界面，让观众只看到清晰的演示内容。

## 开始使用

EzySlides 直接使用您现有的文件，不会在应用内复制或存储幻灯片或媒体。

1. 将图片和视频整理到一个文件夹中。
2. 将它们添加到 EzySlides。
3. 排列幻灯片、裁剪视频，然后播放幻灯片。

当前会话仅保留到您关闭应用为止。幻灯片顺序和编辑不会保存，原始文件保持不变。

## 添加与编辑

- **添加幻灯片：** 添加文件或文件夹，也可将其拖入控制器。文件夹中的文件按文件名顺序加载。建议使用 `01`、`02`、`03` 等前缀指定顺序，添加后也可重新排列。
- **裁剪视频：** 选中视频，右键点击 → **Edit**，调整裁剪手柄或 Start/End 时间，然后点击 **Apply**。原始视频不会被修改。

## 自由演示

- **输出：** 将观众窗口放在任意连接的显示器上，以窗口或全屏方式显示。
- **待机：** 在幻灯片之间显示自定义消息或黑屏。
- **无边框：** 隐藏观众窗口的标题栏和边框。从边缘或角落调整大小；在窗口内部按住并拖动即可移动。
- **本地监视器：** 当主显示器不易看清或观看角度不佳时，在自己的屏幕上查看观众正在看到的内容。
- **播放：** 单独播放幻灯片，使用 **Play All** 按顺序播放，或使用 **Shuffle** 随机播放。

输出和监视器选项位于控制器的齿轮按钮中。

## 下载与帮助

[最新版本](https://github.com/shrill3713/EzySlides-downloads/releases/latest) · [所有版本](https://github.com/shrill3713/EzySlides-downloads/releases)

支持的系统、安装步骤和构建详情请参阅各版本的发行说明。本概述介绍当前的临时会话版应用；较早的 Mac 和 Windows 版本可能有所不同。

### 安装 EzySlides

从同一个 GitHub 发行版本下载安装包和校验文件。将下面命令中的示例文件名替换为实际下载的文件名，然后在下载目录中运行命令。只有当 SHA-256 值与校验文件中对应文件名的值一致时，才继续安装。

- **Mac（Apple 芯片）。** 下载 DMG 和 `SHA256SUMS-macOS.txt`。在终端中运行 `shasum -a 256 "downloaded-file.dmg"`。校验通过后，打开 DMG，将 EzySlides 拖到**应用程序**文件夹，再从该文件夹打开应用。如果 macOS 阻止首次启动，请打开**系统设置 → 隐私与安全性**。如果显示**仍要打开**（Open Anyway），请点击并确认。
- **Windows。** 下载适合电脑的 ZIP（x64 或 ARM64）和 `SHA256SUMS-Windows.txt`。在 PowerShell 中运行 `Get-FileHash -Algorithm SHA256 -LiteralPath '.\downloaded-file.zip'`。校验通过后，解压整个 ZIP，再从解压后的文件夹运行 `EzySlides.exe`。如果 SmartScreen 显示 **Windows 已保护你的电脑**，且提供继续选项，请选择**更多信息 → 仍要运行**（More info → Run anyway）。

### Windows 使用帮助

#### 通过 HDMI 连接电视时的 Zoom 音频

如果通过 HDMI 连接电视向观众显示画面，请打开 **Zoom → 设置 → 音频 → 扬声器**，选择电脑的内置扬声器或其他有线或蓝牙扬声器，避免使用电视扬声器。然后共享 EzySlides 观众窗口，并启用**共享声音**（Share Sound）。在 Windows 上，如果将 HDMI 电视选为 Zoom 的扬声器，调节本机音量可能会改变与会者听到的声音大小。

#### 预览任务栏窗口时保持观众画面不变

如果将鼠标悬停在任务栏缩略图上会暂时隐藏观众窗口，请按以下步骤操作：

1. 按 **Win + R**，输入 `SystemPropertiesPerformance.exe`，然后按 **Enter**。
2. 在**视觉效果**（Visual Effects）选项卡中，取消勾选**启用速览**（Enable Peek）。
3. 点击**应用**，再点击**确定**。

将鼠标悬停在任务栏图标上时仍会显示缩略图；点击预览之前，观众画面会保持不变。

支持：**ezyslides.19dy2@aleeas.com** · [第三方声明](THIRD_PARTY_NOTICES.txt)

</details>

<details lang="ja" name="readme-languages">
<summary>日本語</summary>

<img src="assets/mac-0.4.0/app-icon.png" alt="EzySlides" width="96" height="96">

# EzySlides

Mac と Windows 用のシンプルでコンパクトなスライドショーコントローラ。操作画面を隠し、観客にはすっきりした映像だけを表示できます。

## 使い始める

EzySlides は既存のファイルを直接使用します。スライドやメディアをアプリ内に複製したり保存したりしません。

1. 画像と動画をフォルダにまとめます。
2. EzySlides に追加します。
3. スライドを並べ、動画をトリミングして、スライドショーを再生します。

セッションはアプリを閉じるまで保持されます。スライドの順序や編集内容は保存されません。元のファイルは変更されません。

## 追加と編集

- **スライドを追加：** ファイルやフォルダを追加するか、コントローラにドラッグします。フォルダ内のファイルはファイル名順で読み込まれます。`01`、`02`、`03` などの接頭辞で順序を指定でき、追加後も並べ替えられます。
- **動画をトリミング：** 動画を選択し、右クリック → **Edit**。トリムハンドルまたは Start/End の時刻を調整し、**Apply** をクリックします。元の動画は変更されません。

## 自由な表示と再生

- **出力：** 接続された任意のディスプレイに、観客用ウィンドウを通常表示または全画面表示できます。
- **待機画面：** スライドの合間に独自のメッセージや黒い画面を表示します。
- **フレームレス：** 観客用ウィンドウのタイトルバーと枠を隠します。端や角でサイズを変更し、内部を押したままドラッグして移動できます。
- **ローカルモニター：** メインディスプレイが見えにくい位置や角度にあるとき、自分の画面で観客向けの映像を確認できます。
- **再生：** スライドを個別に再生するほか、**Play All** で順番に、**Shuffle** でランダムに再生できます。

出力とモニターの設定は、コントローラの歯車ボタンから開けます。

## ダウンロードとサポート

[最新リリース](https://github.com/shrill3713/EzySlides-downloads/releases/latest) · [すべてのリリース](https://github.com/shrill3713/EzySlides-downloads/releases)

対応システム、インストール手順、ビルドの詳細は各リリースをご覧ください。この概要は現在のセッション形式のアプリを説明しています。以前の Mac 版や Windows 版では動作が異なる場合があります。

### EzySlides をインストールする

同じ GitHub リリースからパッケージとチェックサムファイルをダウンロードします。以下のコマンドのファイル名を実際にダウンロードしたファイル名に置き換え、ダウンロード先のフォルダで実行します。SHA-256 の値がチェックサムファイルの該当する行と一致したら、先に進みます。

- **Mac（Apple シリコン）。** DMG と `SHA256SUMS-macOS.txt` をダウンロードします。ターミナルで `shasum -a 256 "downloaded-file.dmg"` を実行します。一致したら DMG を開き、EzySlides を**アプリケーション**フォルダにドラッグして、そこから開きます。初回起動がブロックされた場合は、**システム設定 → プライバシーとセキュリティ**で**このまま開く**（Open Anyway）が表示されたら選択し、確認します。
- **Windows。** PC に合った ZIP（x64 または ARM64）と `SHA256SUMS-Windows.txt` をダウンロードします。PowerShell で `Get-FileHash -Algorithm SHA256 -LiteralPath '.\downloaded-file.zip'` を実行します。一致したら ZIP 全体を展開し、展開先から `EzySlides.exe` を開きます。SmartScreen に **Windows によって PC が保護されました**と表示されたら、選択肢がある場合は**詳細情報 → 実行**（More info → Run anyway）を選びます。

### Windows のヘルプ

#### HDMI 接続時の Zoom 音声

HDMI で接続したテレビを観客用ディスプレイとして使う場合は、**Zoom → 設定 → オーディオ → スピーカー**で、テレビのスピーカーの代わりに PC 内蔵のスピーカーか、別の有線または Bluetooth スピーカーを選びます。その後、**サウンドを共有**（Share Sound）を有効にして、EzySlides の観客用ウィンドウを共有してください。Windows では、HDMI 接続のテレビを Zoom のスピーカーとして選ぶと、PC 側で音量を変えた際に参加者に届く音量も変わることがあります。

#### タスクバーのプレビューで観客用ウィンドウが隠れる場合

タスクバーのプレビューにマウスを合わせると観客用ウィンドウが一時的に隠れる場合は、次の手順を行ってください。

1. **Win + R** キーを押し、`SystemPropertiesPerformance.exe` と入力して **Enter** キーを押します。
2. **視覚効果**（Visual Effects）タブで、**プレビューを有効にする**（Enable Peek）のチェックを外します。
3. **適用**、**OK** の順にクリックします。

マウスを合わせると引き続きサムネイルが表示されます。プレビューをクリックするまで、観客用ウィンドウの表示は変わりません。

サポート：**ezyslides.19dy2@aleeas.com** · [サードパーティのライセンス情報](THIRD_PARTY_NOTICES.txt)

</details>

<details lang="ko" name="readme-languages">
<summary>한국어</summary>

<img src="assets/mac-0.4.0/app-icon.png" alt="EzySlides" width="96" height="96">

# EzySlides

Mac과 Windows를 위한 간단하고 작은 슬라이드쇼 컨트롤러입니다. 조작 화면은 숨기고 관객에게는 깔끔한 화면만 보여 주세요.

## 시작하기

EzySlides는 기존 파일을 직접 사용합니다. 슬라이드나 미디어를 앱 내부에 복제하거나 저장하지 않습니다.

1. 이미지와 동영상을 폴더에 정리합니다.
2. EzySlides에 추가합니다.
3. 슬라이드를 정렬하고 동영상을 자른 다음 슬라이드쇼를 재생합니다.

세션은 앱을 닫을 때까지만 유지됩니다. 슬라이드 순서와 편집 내용은 저장되지 않습니다. 원본 파일은 변경되지 않습니다.

## 추가 및 편집

- **슬라이드 추가:** 파일이나 폴더를 추가하거나 컨트롤러로 끌어다 놓으세요. 폴더 안의 파일은 파일 이름순으로 불러옵니다. `01`, `02`, `03` 같은 접두어로 순서를 지정하고, 추가한 뒤에도 순서를 바꿀 수 있습니다.
- **동영상 자르기:** 동영상을 선택하고 마우스 오른쪽 버튼 → **Edit**를 누르세요. 자르기 핸들이나 Start/End 시간을 조정한 뒤 **Apply**를 누르세요. 원본 동영상은 변경되지 않습니다.

## 원하는 방식으로 발표

- **출력:** 연결된 어떤 디스플레이에서든 관객 창을 창 모드 또는 전체 화면으로 표시하세요.
- **대기 화면:** 슬라이드 사이에 원하는 메시지나 검은 화면을 표시하세요.
- **테두리 없는 모드:** 관객 창의 제목 표시줄과 테두리를 숨깁니다. 가장자리나 모서리에서 크기를 조절하고, 창 안을 누른 채 드래그하여 이동하세요.
- **로컬 모니터:** 주 디스플레이가 잘 보이지 않거나 비스듬한 각도에 있을 때 내 화면에서 관객 출력을 확인하세요.
- **재생:** 슬라이드를 개별 재생하거나, **Play All**로 순서대로, **Shuffle**로 무작위 재생하세요.

출력 및 모니터 옵션은 컨트롤러의 톱니바퀴 버튼에서 사용할 수 있습니다.

## 다운로드 및 도움말

[최신 릴리스](https://github.com/shrill3713/EzySlides-downloads/releases/latest) · [모든 릴리스](https://github.com/shrill3713/EzySlides-downloads/releases)

지원 시스템, 설치 방법, 빌드 정보는 각 릴리스를 확인하세요. 이 개요는 현재의 세션 기반 앱을 설명합니다. 이전 Mac 및 Windows 버전은 동작이 다를 수 있습니다.

### EzySlides 설치

같은 GitHub 릴리스에서 패키지와 체크섬 파일을 다운로드하세요. 아래 명령의 예시 파일 이름을 실제로 다운로드한 파일 이름으로 바꾸고 다운로드한 폴더에서 실행하세요. SHA-256 값이 체크섬 파일의 해당 파일 이름 옆에 있는 값과 일치할 때만 계속하세요.

- **Mac(Apple Silicon).** DMG와 `SHA256SUMS-macOS.txt`를 다운로드하세요. 터미널에서 `shasum -a 256 "downloaded-file.dmg"`를 실행하세요. 체크섬이 일치하면 DMG를 열고 EzySlides를 **응용 프로그램** 폴더로 끌어다 놓은 뒤 그 폴더에서 실행하세요. macOS에서 첫 실행을 차단하면 **시스템 설정 → 개인정보 보호 및 보안**에서 **확인 없이 열기**(Open Anyway)가 표시되는 경우 선택하고 확인하세요.
- **Windows.** PC에 맞는 ZIP(x64 또는 ARM64)과 `SHA256SUMS-Windows.txt`를 다운로드하세요. PowerShell에서 `Get-FileHash -Algorithm SHA256 -LiteralPath '.\downloaded-file.zip'`를 실행하세요. 체크섬이 일치하면 ZIP 전체의 압축을 풀고 해당 폴더에서 `EzySlides.exe`를 실행하세요. SmartScreen에 **Windows의 PC 보호** 화면이 표시되면 계속할 수 있는 경우 **추가 정보 → 실행**(More info → Run anyway)을 선택하세요.

### Windows 도움말

#### HDMI 연결 시 Zoom 오디오

HDMI로 연결한 TV를 관객용 디스플레이로 사용하는 경우, **Zoom → 설정 → 오디오 → 스피커**에서 TV 스피커 대신 PC 내장 스피커나 별도의 유선 또는 Bluetooth 스피커를 선택하세요. 그런 다음 **소리 공유**(Share Sound)를 켠 상태에서 EzySlides 관객용 창을 공유하세요. Windows에서는 HDMI TV를 Zoom 스피커로 선택하면 PC의 볼륨을 조절할 때 참가자가 듣는 소리 크기도 달라질 수 있습니다.

#### 작업 표시줄 미리 보기에서 관객용 화면 유지하기

작업 표시줄 미리 보기에 마우스 포인터를 올렸을 때 관객용 창이 잠시 가려지면 다음과 같이 설정하세요.

1. **Win + R**을 누르고 `SystemPropertiesPerformance.exe`를 입력한 뒤 **Enter**를 누르세요.
2. **시각 효과**(Visual Effects) 탭에서 **미리 보기 사용**(Enable Peek)의 체크를 해제하세요.
3. **적용**, **확인** 순서로 클릭하세요.

마우스 포인터를 올리면 미리 보기 썸네일은 계속 표시됩니다. 미리 보기를 클릭할 때까지 관객용 화면은 그대로 유지됩니다.

지원: **ezyslides.19dy2@aleeas.com** · [타사 고지](THIRD_PARTY_NOTICES.txt)

</details>

<details lang="ru" name="readme-languages">
<summary>Русский</summary>

<img src="assets/mac-0.4.0/app-icon.png" alt="EzySlides" width="96" height="96">

# EzySlides

Простой и компактный контроллер слайд-шоу для Mac и Windows. Скрывайте элементы управления и показывайте зрителям только нужный контент.

## Начало работы

EzySlides использует ваши существующие файлы напрямую. Приложение не дублирует и не хранит внутри себя слайды или медиафайлы.

1. Соберите изображения и видео в папку.
2. Добавьте их в EzySlides.
3. Упорядочьте слайды, обрежьте видео и запустите слайд-шоу.

Сеанс длится до закрытия приложения. Порядок слайдов и правки не сохраняются. Исходные файлы остаются без изменений.

## Добавление и редактирование

- **Добавление слайдов:** Добавьте файлы или папку либо перетащите их в контроллер. Файлы из папки загружаются по имени. Используйте префиксы `01`, `02`, `03` для нужного порядка; после добавления слайды можно переставлять.
- **Обрезка видео:** Выберите видео, нажмите правую кнопку мыши → **Edit**, настройте границы обрезки или время Start/End и нажмите **Apply**. Исходное видео не изменяется.

## Настройка показа

- **Вывод:** Разместите окно для зрителей на любом подключённом дисплее, в оконном или полноэкранном режиме.
- **Ожидание:** Показывайте своё сообщение или чёрный экран между слайдами.
- **Режим без рамки:** Скройте заголовок и рамку окна для зрителей. Меняйте размер за края или углы; для перемещения нажмите внутри окна и перетащите его.
- **Локальный монитор:** Следите за изображением для зрителей на своём экране, когда основной дисплей плохо виден или находится под углом.
- **Воспроизведение:** Запускайте отдельные слайды, **Play All** для показа по порядку или **Shuffle** для случайного порядка.

Настройки вывода и монитора доступны через кнопку с шестерёнкой в контроллере.

## Загрузки и помощь

[Последний выпуск](https://github.com/shrill3713/EzySlides-downloads/releases/latest) · [Все выпуски](https://github.com/shrill3713/EzySlides-downloads/releases)

Поддерживаемые системы, инструкции по установке и сведения о сборке указаны в каждом выпуске. Этот обзор описывает текущее приложение с временными сеансами; предыдущие версии для Mac и Windows могут работать иначе.

### Установка EzySlides

Скачайте пакет и файл контрольных сумм из одного и того же выпуска на GitHub. Замените имя файла в примере на имя скачанного файла и выполните команду в папке загрузок. Продолжайте, только если значение SHA-256 совпадает со значением для этого файла в списке контрольных сумм.

- **Mac с чипом Apple.** Скачайте DMG и `SHA256SUMS-macOS.txt`. В Терминале выполните `shasum -a 256 "downloaded-file.dmg"`. Если контрольная сумма совпала, откройте DMG, перетащите EzySlides в папку **Программы** и запустите приложение из этой папки. Если macOS блокирует первый запуск, откройте **Системные настройки → Конфиденциальность и безопасность**, нажмите **Всё равно открыть** (Open Anyway), если эта кнопка доступна, и подтвердите действие.
- **Windows.** Скачайте ZIP для вашего компьютера (x64 или ARM64) и `SHA256SUMS-Windows.txt`. В PowerShell выполните `Get-FileHash -Algorithm SHA256 -LiteralPath '.\downloaded-file.zip'`. Если контрольная сумма совпала, распакуйте весь ZIP и запустите `EzySlides.exe` из распакованной папки. Если SmartScreen показывает сообщение **Система Windows защитила ваш компьютер**, выберите **Подробнее → Выполнить в любом случае** (More info → Run anyway), если этот вариант доступен.

### Помощь для Windows

#### Звук Zoom при подключении телевизора по HDMI

Если вы используете телевизор, подключённый по HDMI, как экран для зрителей, откройте **Zoom → Настройки → Звук → Динамик**. Вместо динамиков телевизора выберите встроенные динамики компьютера либо отдельную проводную или Bluetooth-колонку. Затем включите **Совместное использование звука** (Share Sound) и начните демонстрацию окна EzySlides для зрителей. В Windows при выборе телевизора в качестве динамика Zoom изменение громкости на компьютере может повлиять и на громкость звука у участников встречи.

#### Как сохранить окно для зрителей при просмотре миниатюр на панели задач

Если при наведении указателя на миниатюру на панели задач окно для зрителей скрывается на время, выполните следующие действия.

1. Нажмите **Win + R**, введите `SystemPropertiesPerformance.exe` и нажмите **Enter**.
2. На вкладке **Визуальные эффекты** (Visual Effects) снимите флажок **Включить Peek** (Enable Peek).
3. Нажмите **Применить**, затем **ОК**.

При наведении указателя миниатюры по-прежнему отображаются. Окно для зрителей остаётся на месте, пока вы не нажмёте на миниатюру.

Поддержка: **ezyslides.19dy2@aleeas.com** · [Уведомления о сторонних компонентах](THIRD_PARTY_NOTICES.txt)

</details>

## Documentation and release notes

[Browse documentation and release notes](documentation/README.md), including notes for previous versions.
