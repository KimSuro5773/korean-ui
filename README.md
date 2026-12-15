# korean-ui - Claude Code 한국어 번역 플러그인

Claude Code의 명령어 설명과 `/config` 설정 항목을 한국어로 표시하는 플러그인입니다.

![version](https://img.shields.io/badge/version-0.2.4-blue) ![Claude Code](https://img.shields.io/badge/Claude_Code-%E2%89%A52.1.326-orange) ![license](https://img.shields.io/badge/license-MIT-green)

<p align="center">
  <img src="assets/menu-before.png" width="720" alt="번역 전: 명령어 설명이 영어로 표시된 / 메뉴"><br>
  <sub>번역 전</sub>
</p>

<p align="center">
  <img src="assets/menu-after.png" width="720" alt="번역 후: 명령어 설명이 한국어로 표시된 / 메뉴"><br>
  <sub>번역 후</sub>
</p>

## 빠른 시작

> [!IMPORTANT]
> Claude Code 2.1.326 이상이 필요합니다. 터미널에서 `claude --version`으로 버전을 확인할 수 있습니다.

Claude Code를 실행한 뒤 다음 두 줄을 입력합니다.

```
/plugin marketplace add KimSuro5773/korean-ui
/plugin install korean-ui@korean-ui
```

설치하면 Claude Code 기본 명령어와 설정 항목이 바로 한국어로 표시됩니다. 실행 중인 세션에 반영되지 않으면 `/reload-plugins`를 실행하거나 세션을 새로 시작합니다.

> [!NOTE]
> 이 플러그인은 Claude Code의 화면과 동작을 바꾸는 플러그인(mod)이며, 사용자의 권한으로 실행됩니다. 설치하기 전에 이 플러그인이 하는 일을 확인하려면, 저장소를 내려받은 뒤 `claude plugin validate ./plugins/korean-ui`를 실행합니다. 이 플러그인이 처리하는 이벤트와 호출하는 API 목록이 표시됩니다.

## 바뀌는 화면

### `/` 메뉴와 `/help`

Claude Code 기본 명령어의 설명이 한국어로 표시됩니다.

```
/help      도움말과 사용 가능한 명령어를 표시합니다
/clear     빈 컨텍스트로 새 세션을 시작합니다. 루프는 그대로 이어지고, 이전 세션은 /resume에 남습니다
/compact   지금까지의 대화를 요약하여 컨텍스트를 확보합니다
/config    설정을 엽니다
```

<p align="center">
  <img src="assets/menu-demo.gif" width="720" alt="/를 입력하면 한국어 설명이 표시되는 메뉴">
</p>

### `/config`

기본 설정 항목의 이름이 한국어로 표시되고, 이 플러그인의 설정 항목 세 개가 추가됩니다.

<p align="center">
  <img src="assets/config.png" width="620" alt="설정 항목 이름이 한국어로 표시된 /config 화면">
</p>

## 설정

`/config`에서 다음 항목을 켜고 끌 수 있습니다.

| 항목 | 기본값 | 설명 |
|---|---|---|
| 기본 항목 번역 | `true` | Claude Code 기본 명령어와 /config 기본 항목을 한국어로 표시합니다. |
| 다른 플러그인과 스킬 번역 | `false` | 다른 플러그인의 명령어와 스킬, 직접 만든 스킬, MCP 명령어, 다른 플러그인의 설정 항목을 한국어로 표시합니다. /korean-ui-translate를 실행해야 번역됩니다. |
| 미번역 알림 | `true` | 번역하도록 켜 둔 항목에 번역되지 않은 문구가 새로 생기면 알림을 표시합니다. |

두 번역 항목을 모두 끄면 모든 문구가 영어 원문으로 표시됩니다.

## 다른 플러그인의 스킬도 번역하기

Claude Code 기본 항목은 설치하자마자 한국어로 표시됩니다. 다른 플러그인의 명령어와 스킬, 업데이트로 새로 생긴 명령어는 `/korean-ui-translate`를 실행하면 Haiku가 번역합니다.

1. `/config`에서 '다른 플러그인과 스킬 번역'을 켭니다. Claude Code 기본 항목만 번역하려면 이 단계는 건너뜁니다.
2. `/korean-ui-translate`를 실행합니다.

- 번역 결과는 이 컴퓨터에만 저장됩니다.
- 번역에 실패한 문구가 있으면 결과 끝에 그 문구와 실패 이유를 보여 주고, 다음에 실행할 때 다시 번역합니다. 같은 문구가 3번 실패하면 다음부터 건너뛰고, korean-ui가 업데이트되면 다음에 번역할 때 다시 시도합니다.
- 영어 원문이 바뀐 항목은 번역되지 않은 상태로 돌아갑니다. 이전 원문의 번역이 잘못 표시되지 않게 하기 위해서입니다.
- Haiku가 번역한 문구를 모두 지우려면 `/korean-ui-reset`을 실행합니다. 확인 대화상자에서 지운 뒤 바로 다시 번역할 수도 있으며, 기본 번역표의 번역은 지워지지 않습니다.

### 번역 고치기, 일부만 지우기, 현황 보기

| 하고 싶은 일 | 명령어 |
|---|---|
| 번역 하나를 고치거나 한 플러그인만 번역하기 | `/korean-ui-translate <요청>` |
| 한 플러그인의 번역만 지우기 | `/korean-ui-reset <플러그인>` |
| 번역 현황 보기 | `/korean-ui-status` |

- `/korean-ui-translate /help 설명을 더 짧게 고쳐 줘`처럼 원하는 것을 문장으로 쓰면, Haiku가 요청에 해당하는 문구만 골라서 번역합니다. 이미 번역된 문구를 바꿀 때는 대상을 보여 주고 확인을 받습니다.
- 요청으로 고친 번역은 기본 번역표의 번역보다 먼저 표시되므로, Claude Code 기본 명령어의 번역도 고칠 수 있습니다.
- `/korean-ui-reset <플러그인>`에 쓰는 이름은 `/korean-ui-status`에 표시되는 이름입니다. 기본 항목은 `claude-code`, 직접 만든 스킬은 `user`입니다.

명령어별 자세한 사용법은 [명령어 목록과 사용법](plugins/korean-ui/COMMANDS.md)에 있습니다.

> [!TIP]
> "번역되지 않은 문구가 N개 있습니다"라는 알림이 보이면 `/korean-ui-translate`를 한 번 실행합니다. 이 알림은 주로 Claude Code가 업데이트된 뒤에 나타나며, '다른 플러그인과 스킬 번역'을 켰다면 새 플러그인을 설치한 뒤에도 나타납니다.

> [!WARNING]
> `/korean-ui-translate`는 사용자 계정으로 Haiku 모델을 호출하므로 사용량이 소모됩니다.

## 업데이트

이 마켓플레이스는 자동 업데이트가 기본으로 꺼져 있습니다. 새 버전을 받으려면 터미널에서 다음 명령어를 실행합니다.

```
claude plugin update korean-ui@korean-ui
```

새 버전은 다음 세션부터 적용됩니다. 실행 중인 세션에 바로 적용하려면 `/reload-plugins`를 실행합니다.

자동 업데이트를 켜려면 `/plugin`을 실행하고 **Marketplaces** 탭에서 `korean-ui`를 선택한 뒤 **Turn on auto-update**를 선택합니다. 자동 업데이트를 켜면 세션에서 첫 메시지를 보낸 뒤 백그라운드에서 새 버전을 받아 둡니다. 받은 버전이 적용되는 시점은 위와 같습니다.

버전별 변경 사항은 [CHANGELOG.md](CHANGELOG.md)에서 확인할 수 있습니다.

## 저장 위치

이 플러그인의 파일과 설정은 다음 위치에 저장됩니다. `~`는 사용자 홈 폴더를 뜻하며, Windows에서는 `C:\Users\<사용자 이름>`입니다.

| 저장하는 내용 | 위치 |
|---|---|
| 플러그인 파일 | `~/.claude/plugins/cache/korean-ui/korean-ui/<버전>/` |
| 마켓플레이스 사본 | `~/.claude/plugins/marketplaces/korean-ui/` |
| `/korean-ui-translate`로 번역한 문구, 요청으로 고친 문구, 미번역 알림을 이미 표시한 문구 목록, 번역에 실패한 횟수 | `~/.claude/plugins/store/` 폴더에서 이름이 `korean-ui_korean-ui-`로 시작하는 JSON 파일 |
| `/config`에서 정한 설정 값 | `~/.claude/settings.json`의 `pluginConfigs` 항목 |

번역한 문구를 담은 JSON 파일은 30일 동안 어떤 세션에서도 사용하지 않으면 **Claude Code가 자동으로 삭제합니다.** 이 기간은 Claude Code의 `cleanupPeriodDays` 설정을 따릅니다.

## 삭제하기

Claude Code에서 다음 두 줄을 입력합니다.

```
/plugin uninstall korean-ui@korean-ui
/plugin marketplace remove korean-ui
```

터미널에서는 `/plugin` 대신 `claude plugin`으로 같은 명령어를 실행할 수 있습니다.

> [!NOTE]
> 번역한 문구를 담은 JSON 파일은 플러그인을 삭제한 뒤에도 남아 있을 수 있습니다. 이 파일은 30일 뒤에 자동으로 삭제되며, 바로 지우려면 `~/.claude/plugins/store/` 폴더에서 이름이 `korean-ui_korean-ui-`로 시작하는 파일을 직접 삭제합니다. 설치된 플러그인이 하나도 남지 않으면 플러그인 파일이 자동으로 삭제되지 않으므로, 이때는 위 표의 플러그인 파일 폴더도 직접 삭제합니다.

> [!TIP]
> 잠시 사용하지 않으려면 삭제하는 대신 `/plugin disable korean-ui@korean-ui`로 플러그인을 끕니다. 다시 켤 때는 `/plugin enable korean-ui@korean-ui`를 실행합니다. 설정 값은 유지되고, 번역한 문구도 30일 안에 다시 켜면 남아 있습니다.

## 지원 환경

| 환경 | 번역 표시 |
|---|---|
| 터미널의 Claude Code | 확인함 (Windows 터미널, Claude Code 2.1.346) |
| Desktop 앱의 Code 탭 | 확인하지 않음 |
| VS Code 확장 | 확인하지 않음 |

## 자주 묻는 질문

**Q. 번역이 표시되지 않아요.**

다음 항목을 차례로 확인합니다.

- **Claude Code 버전**: `claude --version`으로 확인합니다. 2.1.326보다 이전 버전에서는 플러그인이 꺼지거나 동작하지 않습니다.
- **mod를 끄는 설정**: `disableAllHooks` 설정을 켰거나 `--safe-mode`, `--bare`로 실행하면 이 플러그인이 동작하지 않습니다.
- **플러그인의 새 버전**: Claude Code가 업데이트되어 mod의 기능이 바뀌면 번역이 표시되지 않을 수 있습니다. [업데이트](#업데이트)의 명령어로 새 버전을 받습니다.

**Q. 번역 하나가 마음에 들지 않아요.**

`/korean-ui-translate /명령어 설명을 더 자연스럽게 고쳐 줘`처럼 요청하면 그 문구만 다시 번역합니다. 플러그인에 들어 있는 기본 번역표의 번역도 이 방법으로 고칠 수 있습니다. 고친 번역을 지워서 원래대로 돌리려면 `/korean-ui-reset <플러그인>`을 실행하는데, 이때 그 플러그인의 다른 Haiku 번역도 함께 지워집니다. 자세한 사용법은 [명령어 목록과 사용법](plugins/korean-ui/COMMANDS.md)에 있습니다.

**Q. `/config`의 선택지 값이나 명령어 뒤의 `[key=value ...]`는 왜 영어인가요?**

선택지 값(예: `dark`, `light`)은 mod가 바꿀 수 없어서 영어로 표시됩니다. 인자 힌트는 입력 형식을 나타내는 부분이라 번역하지 않습니다.

**Q. 기본 설정 항목에는 설명이 없어요.**

Claude Code 자체의 설정 항목에는 도움말이 없어서 이름만 번역됩니다. Claude Code에 들어 있는 플러그인(easel, agents-md)의 항목은 도움말도 번역됩니다.

**Q. 번역한 명령어가 영어 단어로 검색되지 않아요.**

번역한 명령어는 영어 설명에 있는 단어로는 검색되지 않습니다. 명령어 이름으로 검색합니다.

**Q. Claude Code를 업데이트했더니 일부 설명이 영어로 보여요.**

업데이트로 원문이 바뀌었거나 새로 생긴 항목입니다. 플러그인을 업데이트하거나 `/korean-ui-translate`를 실행하면 한국어로 표시됩니다.

**Q. `claude-api`처럼 번역되지 않는 스킬 설명이 있어요.**

이런 스킬은 원래 설명이 여러 줄이고, Claude가 스킬을 고를 때 쓰는 지시문이라 번역하지 않습니다. `/claude-api`의 경우 메뉴에는 Claude Code가 따로 둔 짧은 영어 설명이 표시됩니다.

**Q. 모델 이름이나 상태가 들어간 설명이 영어로 보여요.**

모델 이름, 버전, `/sandbox` 상태처럼 바뀌는 값이 들어간 기본 명령어 설명과 설정 항목은 바뀌는 값만 그대로 두고 나머지를 번역하는 규칙(패턴)으로 번역합니다. 패턴에 없는 새 문구가 영어로 보이면 플러그인을 업데이트하거나 `/korean-ui-translate`를 실행합니다.

## 라이선스

[MIT](LICENSE)
