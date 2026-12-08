# EzySlides 다운로드

[English](README.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)


EzySlides는 .ezyslides 재생목록 파일을 지원합니다. 포터블 버전은 쓰기 가능한 폴더에 압축을 풀어 주세요.

EzySlides는 조작자 창과 관객 창이 분리된 Mac 및 Windows용 오프라인 슬라이드쇼 제어 앱입니다. 무료로 다운로드할 수 있으며 계정이나 결제가 필요하지 않습니다. 이 저장소는 배포 파일과 공개 문서만 제공합니다. 앱 소스 코드는 비공개입니다.

## 다운로드 · 0.3.1

| 플랫폼 | 패키지 | 다운로드 |
| --- | --- | --- |
| Mac Apple Silicon · macOS 13+ | DMG — 권장 | [EzySlides-0.3.1-macOS-ARM64.dmg](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.dmg) |
| Mac Apple Silicon · macOS 13+ | ZIP — 대안 | [EzySlides-0.3.1-macOS-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.zip) |
| Windows x64 · Intel/AMD | 표준 — 권장 | [EzySlides-0.3.1-Windows-x64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64.zip) |
| Windows ARM64 · Windows on Arm | 표준 — 권장 | [EzySlides-0.3.1-Windows-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64.zip) |
| Windows x64 · Intel/AMD | 포터블 | [EzySlides-0.3.1-Windows-x64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64-PortableData.zip) |
| Windows ARM64 · Windows on Arm | 포터블 | [EzySlides-0.3.1-Windows-ARM64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64-PortableData.zip) |
| Mac | SHA-256 체크섬 | [SHA256SUMS-macOS.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-macOS.txt) |
| Windows | SHA-256 체크섬 | [SHA256SUMS-Windows.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-Windows.txt) |

## 시스템 요구 사항

Mac: Apple Silicon 및 macOS 13 이상. 이 패키지는 Intel Mac을 지원하지 않습니다. Windows: Windows 11 25H2(빌드 26200) 이상, x64 또는 ARM64. Windows 패키지에는 .NET 및 Windows App SDK 런타임이 포함됩니다.

## Mac에 설치

1. DMG를 다운로드해 열고 왼쪽의 **EzySlides**를 오른쪽의 **Applications(응용 프로그램)**로 드래그합니다. 이 두 항목만 표시됩니다. 디스크 이미지를 추출한 뒤 응용 프로그램 폴더에서 EzySlides를 실행합니다.
2. 대체 ZIP은 압축을 풀고 EzySlides.app을 응용 프로그램 폴더로 옮깁니다.
3. 앱과 DMG는 Developer ID로 서명되었지만 **Apple의 공증을 받지 않았습니다**. macOS가 차단하면 해당 항목을 한 번 열어 본 뒤 경고를 닫고, **시스템 설정 → 개인정보 보호 및 보안 → 보안 → 확인 없이 열기**를 선택한 후 인증하고 열기를 확인합니다. 설치한 앱이 별도로 차단되면 반복합니다. 관리되는 Mac에서는 허용되지 않을 수 있습니다. 이 저장소에서 받은 신뢰할 수 있는 파일에만 적용하고, 악성코드 또는 손상 경고를 우회하지 마세요.

## Windows에 설치

1. Intel/AMD PC는 **x64**, Windows on Arm PC는 **ARM64**를 선택합니다. 대부분의 사용자에게 표준 버전을 권장합니다.
2. **ZIP 전체**를 쓰기 가능한 폴더에 풀고 **EzySlides.exe**를 실행합니다. **App** 폴더를 같은 위치에 두세요. 설치 프로그램이나 관리자 권한은 필요하지 않습니다.
3. 앱 실행 파일은 **서명되지 않았습니다**. Windows나 조직의 보안 정책이 경고하거나 실행을 차단할 수 있습니다. 시스템 보안 보호를 끄지 마세요.

**표준**은 재생목록, 가져온 미디어, 설정을 `%LOCALAPPDATA%\EzySlides`에 저장합니다. **포터블**은 EzySlides.exe 옆의 `EzySlidesData`에 저장합니다. `EzySlides.exe`, `App`, `EzySlidesData`, `ezyslides-portable.flag`를 함께 유지하고 폴더에 쓰기 권한을 확보하세요.

## 수동 업데이트 및 백업

업데이트하기 전에 EzySlides를 종료하고 **재생목록 공유**로 중요한 재생목록을 백업하세요.

- **Mac:** 응용 프로그램 폴더의 앱을 교체합니다. 기존 앱 컨테이너의 라이브러리는 유지됩니다.
- **Windows 표준:** 새 폴더에 압축을 풀고 실행합니다. 사용자별 라이브러리는 유지됩니다.
- **Windows 포터블:****실행하기 전에** 기존 `EzySlidesData` 폴더를 새로 압축을 푼 포터블 폴더로 복사합니다. 이동할 때는 전체 폴더를 복사하세요. 폴더를 삭제하면 라이브러리도 삭제됩니다.

업데이트는 수동이며 자동 업데이트 기능은 없습니다. 개발용 및 설치 패키지의 데이터 프로필은 별개입니다. 프로필 간 이동에는 재생목록 내보내기/가져오기를 사용하세요.

## 다운로드 검증

해당 플랫폼의 체크섬 파일을 다운로드하세요. 터미널 또는 PowerShell에서 패키지 해시를 계산하여 파일의 값과 비교합니다. 정확히 일치해야 합니다.

Mac:

```sh
shasum -a 256 "EzySlides-0.3.1-macOS-ARM64.dmg"
```

Windows PowerShell:

```powershell
Get-FileHash .\EzySlides-0.3.1-Windows-x64.zip -Algorithm SHA256
```

## 도움말 및 고지

튜토리얼과 설치 안내는 웹사이트를 참고하세요. 지원이 필요하면 **ezyslides.19dy2@aleeas.com**으로 OS, 앱 버전, 재현 단계를 보내 주세요. 필요성과 동의를 확인하기 전에는 비공개 미디어나 재생목록을 보내지 마세요. GitHub Issues는 비활성화되어 있습니다.

[웹사이트 튜토리얼](https://ezyslides.epgem.workers.dev/ko/support/) · [릴리스 노트](RELEASE-NOTES-0.3.1.ko.md) · [Apple의 앱 열기 안내](https://support.apple.com/en-us/102445) · [타사 고지](THIRD_PARTY_NOTICES.txt)
