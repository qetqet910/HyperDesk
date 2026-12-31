<div align="center">
  <img src="src/assets/logo.png" width="80" height="80" alt="HyperDesk 로고" />
  <h1>HyperDesk</h1>
  <p>Hyper-V 콘솔, 원격 데스크톱, Horizon 데스크톱을 창 하나에서.<br /><code>Alt+1</code>~<code>4</code>로 바로 전환합니다.</p>

  [![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-설치하기-0078D6?style=flat-square)](https://apps.microsoft.com/detail/9NPVXL622ZQQ)
  [![Release](https://img.shields.io/github/v/release/qetqet910/HyperDesk?style=flat-square)](https://github.com/qetqet910/HyperDesk/releases)
  [![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

  [English](README.md) · **한국어**

https://github.com/user-attachments/assets/d6d40144-e953-4745-80d1-d9f6fb0d7b3f
</div>

HyperDesk는 원격 세션을 최대 4개까지 띄워 두고 한 번에 하나씩 큰 화면으로 보여 주는 Windows
앱입니다. 전환할 때 다시 연결하거나 불러오지 않고, 나머지 세션은 뒤에서 계속 돌아갑니다.

세션은 프로토콜을 새로 구현한 것이 아니라 실제 클라이언트 창(`mstsc.exe`, `vmconnect.exe`,
Omnissa Horizon Client)을 HyperDesk에 붙인 것입니다. 클립보드 공유와 Windows에 저장된 자격 증명도
평소처럼 쓸 수 있습니다.

## 설치

**[Microsoft Store에서 설치](https://apps.microsoft.com/detail/9NPVXL622ZQQ)**

- Windows 10 또는 11, [WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)
  (Windows 11에는 기본 포함)
- VM 관리: Hyper-V 기능이 켜져 있고, 계정이 로컬 **Hyper-V Administrators** 그룹에 있어야 함
- Horizon 세션: Omnissa Horizon Client

HyperDesk 자체는 관리자 권한 없이 실행됩니다. 일부 [릴리즈](https://github.com/qetqet910/HyperDesk/releases)에는
수동 설치용으로 Store가 서명한 `.msixbundle`도 있습니다.

## 기능

- **VM 제어:** 시작·중지·저장·일시정지, 메모리·CPU 수 변경, 새 VM 만들기
- **스냅샷:** 만들기, 되돌리기, 삭제
- **원격 자산:** RDP 접속 기록과 Horizon 서버를 자동으로 찾고, 호스트·메모·태그를 직접 추가
- **모니터링:** VM과 호스트 자원 사용량, 호스트 응답 여부, 가상 스위치, Hyper-V 이벤트 로그
- **커맨드 팔레트:** 검색, 이동, 주소를 입력해 바로 연결
- **`rdp://` 링크:** 슬롯에서 바로 열기
- **전체화면:** 세션이 화면 전체를 사용
- **화면 설정:** 다크·라이트·Windows 9x 테마, 한국어·영어

<div align="center">
  <img width="960" alt="HyperDesk 둘러보기: 대시보드, 가상 머신, 원격 자산, 스냅샷, 커맨드 팔레트" src="docs/demo-ko.gif" />
</div>

## 단축키

| 키 | 동작 |
|---|---|
| `Alt+1` ~ `Alt+4` | 세션 전환 (세션에 포커스가 있어도 동작) |
| `Ctrl+K` | 커맨드 팔레트 |
| `Ctrl+B` | 사이드바 접기/펴기 |
| `F11` | 전체화면 (멀티 뷰) |
| `Esc` | 전체화면 해제 |

## 개인정보

사용 통계도, 계정도, 인터넷 접속도 없고 비밀번호를 저장하지 않습니다. 폐쇄망에서도 그대로 쓸 수
있습니다. 무엇을 읽고, 저장하고, 어디와 통신하는지는 [PRIVACY.md](PRIVACY.md)에 있습니다.

## 문제 해결

<details>
<summary>VM이 안 보이거나 시작·중지가 권한 오류로 실패</summary>

계정이 로컬 **Hyper-V Administrators** 그룹에 있어야 합니다. 대시보드에 나오는 명령을 복사해 관리자
권한으로 연 PowerShell에서 한 번 실행한 뒤 PC를 다시 시작하세요. 화면 잠금이나 앱 재시작으로는
적용되지 않습니다.
</details>

<details>
<summary>Hyper-V 슬롯에 콘솔이 관리자 권한으로 열려 있다는 안내가 뜸</summary>

Hyper-V 관리자에서 연 콘솔은 관리자 권한이라 HyperDesk로 가져올 수 없습니다. 그 콘솔 창을 닫고 다시
연결하세요.
</details>

<details>
<summary><code>Alt+1</code>~<code>4</code>가 안 먹음</summary>

작업 관리자에 예전에 실행한 `hyperdesk.exe`가 남아 있는지 확인하세요. 남은 인스턴스가 단축키를 쥐고
있으니 종료하고 HyperDesk를 다시 실행하세요.
</details>

<details>
<summary><code>rdp://</code> 링크를 열면 "localhost에 연결할 수 없음" 화면이 뜸</summary>

링크가 개발용 빌드에 연결돼 있습니다. 그 빌드의 설정에서 `rdp://` 링크 등록을 해제한 뒤, 링크를 다시
열어 설치된 HyperDesk를 고르세요.
</details>

<details>
<summary>RDP 화면이 흐림</summary>

원격 데스크톱 클라이언트는 연결 중에 해상도를 바꾸지 못해서 창 크기에 맞춰 화면을 줄입니다.
전체화면에서는 세션 해상도 그대로 보여 줍니다.
</details>

<details>
<summary>슬롯이 검은 화면으로 남음</summary>

슬롯의 X 버튼으로 연결을 끊고 다시 연결하세요. 계속 반복되면
[이슈](https://github.com/qetqet910/HyperDesk/issues)로 알려 주세요.
</details>

## 개발

[Tauri v2](https://tauri.app/), Rust, React 19, TypeScript로 만들었습니다.

```bash
npm install
npm run tauri dev
```

준비물, 테스트, 기여 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)(영어)에 있습니다. 이슈와 PR은 한국어로 써도 됩니다.

## 라이선스

[MIT](LICENSE). 사용한 오픈소스 구성요소는 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)에 있습니다.

HyperDesk는 Microsoft, Omnissa와 제휴 관계가 없습니다. 각 제품명은 해당 소유자의 상표입니다.
