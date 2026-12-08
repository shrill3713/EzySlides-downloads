# Загрузки EzySlides

[English](README.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)


EzySlides поддерживает плейлисты .ezyslides. Распакуйте Portable в папку с правом записи.

EzySlides — приложение для управления слайд-шоу на Mac и Windows без подключения к интернету, с отдельными окнами оператора и зрителей. Загрузка бесплатна, регистрация и оплата не нужны. Этот репозиторий содержит только дистрибутивы и публичную документацию. Исходный код приложения закрыт.

## Загрузки · 0.3.1

| Платформа | Пакет | Загрузка |
| --- | --- | --- |
| Mac Apple Silicon · macOS 13+ | DMG — рекомендуется | [EzySlides-0.3.1-macOS-ARM64.dmg](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.dmg) |
| Mac Apple Silicon · macOS 13+ | ZIP — альтернатива | [EzySlides-0.3.1-macOS-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.zip) |
| Windows x64 · Intel/AMD | Стандартный — рекомендуется | [EzySlides-0.3.1-Windows-x64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64.zip) |
| Windows ARM64 · Windows on Arm | Стандартный — рекомендуется | [EzySlides-0.3.1-Windows-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64.zip) |
| Windows x64 · Intel/AMD | Портативный | [EzySlides-0.3.1-Windows-x64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64-PortableData.zip) |
| Windows ARM64 · Windows on Arm | Портативный | [EzySlides-0.3.1-Windows-ARM64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64-PortableData.zip) |
| Mac | Контрольные суммы SHA-256 | [SHA256SUMS-macOS.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-macOS.txt) |
| Windows | Контрольные суммы SHA-256 | [SHA256SUMS-Windows.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-Windows.txt) |

## Системные требования

Mac: Apple Silicon и macOS 13 или новее; эти пакеты не поддерживают Intel Mac. Windows: Windows 11 25H2 (сборка 26200) или новее, x64 либо ARM64. Пакеты Windows включают среды выполнения .NET и Windows App SDK.

## Установка на Mac

1. Загрузите и откройте DMG, затем перетащите **EzySlides** слева на **Applications (Программы)** справа. Видны только эти два элемента. Извлеките образ диска и откройте EzySlides из папки «Программы».
2. Если используете ZIP, распакуйте его и переместите EzySlides.app в «Программы».
3. Приложение и DMG подписаны Developer ID, но **не нотарифицированы Apple**. Если macOS блокирует приложение или DMG, попробуйте открыть этот элемент один раз, закройте предупреждение и перейдите в **Системные настройки → Конфиденциальность и безопасность → Безопасность → Всё равно открыть**, затем подтвердите действие и пройдите аутентификацию. Повторите для установленного приложения, если оно блокируется отдельно. На управляемых Mac это может быть запрещено. Делайте это только для доверенной загрузки из этого репозитория; не обходите предупреждения о вредоносном ПО или повреждении приложения.

## Установка на Windows

1. Для Intel/AMD выберите **x64**, для Windows on Arm — **ARM64**. Большинству пользователей рекомендуется стандартный вариант.
2. Распакуйте **весь ZIP** в папку с правом записи и запустите **EzySlides.exe**. Папка **App** должна оставаться рядом. Установщик и права администратора не требуются.
3. Исполняемые файлы приложения **не подписаны**. Windows или политики организации могут выдавать предупреждения либо блокировать запуск. Не отключайте системную защиту.

**Стандартный** вариант хранит плейлисты, импортированные медиа и настройки в `%LOCALAPPDATA%\EzySlides`. **Портативный** хранит их в `EzySlidesData` рядом с EzySlides.exe. Держите `EzySlides.exe`, `App`, `EzySlidesData` и `ezyslides-portable.flag` вместе; папка должна быть доступна для записи.

## Ручное обновление и резервные копии

Перед обновлением завершите EzySlides и сохраните важные плейлисты через **Поделиться плейлистом**.

- **Mac:** замените приложение в «Программах»; библиотека в прежнем контейнере приложения сохранится.
- **Windows, стандартный:** распакуйте новый пакет в новую папку и запустите; пользовательская библиотека сохранится.
- **Windows, портативный:** скопируйте прежнюю папку `EzySlidesData` в только что распакованную папку портативной версии **до первого запуска**. Для переноса копируйте всю папку. Удаление этой папки удаляет и её библиотеку.

Обновления выполняются вручную; автоматического обновления нет. Данные версии для разработки и установленных пакетов хранятся отдельно; используйте экспорт/импорт плейлистов для переноса между профилями.

## Проверка загрузки

Загрузите файл контрольных сумм для своей платформы. Вычислите хеш пакета в Терминале или PowerShell и сравните с записью в файле: значения должны полностью совпадать.

Mac:

```sh
shasum -a 256 "EzySlides-0.3.1-macOS-ARM64.dmg"
```

Windows PowerShell:

```powershell
Get-FileHash .\EzySlides-0.3.1-Windows-x64.zip -Algorithm SHA256
```

## Помощь и уведомления

Руководства и инструкции по установке доступны на сайте. Для поддержки пишите на **ezyslides.19dy2@aleeas.com**, указав ОС, версию приложения и шаги воспроизведения. Не отправляйте личные медиа или плейлисты без необходимости и предварительного согласования. GitHub Issues отключены.

[Руководства на сайте](https://ezyslides.epgem.workers.dev/ru/support/) · [Примечания к выпуску](RELEASE-NOTES-0.3.1.ru.md) · [Инструкция Apple по открытию приложений](https://support.apple.com/en-us/102445) · [Уведомления сторонних компонентов](THIRD_PARTY_NOTICES.txt)
