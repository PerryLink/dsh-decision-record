# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness(DSH 0.3/0.4.x)**용 결정론적 아키텍처 결정 기록(ADR) 추출 플러그인입니다. 모델 호출과 런타임 의존성 없이 중·영 단서어를 바탕으로 현재 세션이나 내보낸 JSONL/텍스트에서 결정 사항, 맥락, 대안, 결과 및 원문 메시지 근거를 추출해 `nygard` 또는 `madr` 템플릿으로 생성합니다.

## 설치

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **호환성**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`(`0.4.1-alpha.1` 기본 PTC 모드 호환), Node.js `^24.22.3 || >=26.13.1`.
- **생태계 연동**: 엔지니어가 편집할 수 있는 ADR 초안을 생성하며, 구조 검증은 `dsh-adr-check`와 함께 사용할 수 있습니다.

## 도구 및 CLI

독립 Web UI 없이 1개 런타임 도구와 1개 CLI를 제공합니다.

| 구성 요소 | 진입점 | 용도 |
| --- | --- | --- |
| 런타임 도구 | `decision_record` | 현재 세션 메시지에서 ADR 초안 추출(`format`, `maxDecisions`, `template` 지원). |
| CLI 세션 모드 | `dsh-decision-record session <file.jsonl>` | 내보낸 JSONL 세션을 파싱해 ADR 초안 생성. |
| CLI 텍스트 모드 | `dsh-decision-record text <notes.md> --json` | 일반 노트 텍스트에서 결정을 추출해 JSON 또는 Markdown 출력. |

## 주요 사용 흐름

1. **세션 내 ADR 추출**: `decision_record`를 `"template": "madr"`로 호출해 원문 근거가 포함된 MADR 초안을 만듭니다.
2. **오프라인 CLI 분석**: `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"`을 실행합니다.
3. **인간 검토 및 확정**: 첨부된 원문 메시지 근거를 확인한 뒤 팀 ADR 저장소에 반영합니다.

## 설정

`cordis.patch.yml`로 마운트되며 별도의 플러그인 설정 키가 필요하지 않습니다. 자세한 옵션과 단서어 목록은 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 보안 및 개인정보

- **네트워크 및 LLM 호출 없음**: `decision_record`는 현재 세션 메모리 메시지만 읽으며 로컬 파일 접근이나 외부 통신을 수행하지 않습니다.
- **명시적 CLI 쓰기**: CLI는 `--out`을 명시 지정한 경우에만 파일에 기록합니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md) · 영어 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 설정 안내: [docs/configuration.md](docs/configuration.md) · 호환성: [docs/compatibility.md](docs/compatibility.md)
- 스크린샷 계획: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: Apache-2.0 ([LICENSE](LICENSE) 참조)
