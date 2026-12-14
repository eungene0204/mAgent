## Gotchas

- 2026-12-13 | 실패 원인: 인라인 버튼에서 id가 요소 속성으로 해석돼 빈 소재 ID를 전송했고 입력 검사로 성급하게 원인을 추정함 → 재발 방지: 선택 상태에 selectedSlug처럼 명시적인 이름을 사용하고 승인 요청과 서버 검사 결과를 대조한 뒤 원인을 보고한다. 375px Chrome에서 승인·모의 발행·탐색률 50% 표시를 확인함.

- 2026-12-14 | 실패 원인: Git 저장소 여부를 가정하고 상태 확인에 파일 목록 조회를 연결해 첫 목록 조회가 건너뛰어짐 → 재발 방지: 프로젝트 경로에서 파일 목록을 독립적으로 조회하고 Git 메타데이터가 있는 경우에 상태를 확인한다. 경로와 실제 파일 목록을 확인함. 같은 날 원격 연결 전 저장소 확인 없이 상태와 원격 조회를 실행해 재발했다. 초기화 전에는 git rev-parse --is-inside-work-tree의 성공 여부로 상태 명령을 분기한다. 분기 후 main 초기화와 상태 조회를 확인함.

- 2026-12-14 | 실패 원인: Chrome 검증에서 기존 Playwright 캐시의 index.mjs만 확인해 누락된 index.js를 참조함 → 재발 방지: 후보의 index.js 존재와 Chrome 실행을 전체 검증 전에 확인한다. 정상 캐시에서 375px 승인·백그라운드 모의 발행·탐색률 50% 표시를 확인함.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

- 2026-12-14 | 실패 원인: 후보 조회 후 목록 갱신 안내가 없어 초안 생성과 차이가 보이지 않았고, UI 검증용 Next.js 서버를 기존 서버와 같은 디렉터리에서 다시 실행함 → 재발 방지: 목록 조회와 생성을 주어와 결과가 드러나는 버튼으로 표시하고, 검증 전 기존 서버의 준비 응답을 확인해 재사용한다. 375px Chrome에서 모의 API로 목록 갱신, 초안 생성, 기존 초안 열기의 요청 차이를 확인함.

- 2026-12-14 | 실패 원인: 목록 갱신과 소재 선택을 분리해 작업실의 첫 행동이 불분명했고, 미리보기와 편집란에 같은 문장이 표시되는 상황에서 전체 페이지 텍스트로 브라우저 테스트를 수행함 → 재발 방지: 소재 선택이 초안 열기로 곧바로 이어지게 하고, 중복 표시되는 텍스트는 미리보기 영역으로 검증 범위를 좁힌다. 375px에서 실제 AllRanks 소재 선택·모의 발행·탐색률 확인을 통과함.

- 2026-12-14 | 실패 원인: 서비스 홍보 전략을 X 게시물 작성과 공유 화면으로 좁혔고, 브라우저 검증에 최신 RSS에 없는 고정 순위를 사용하고 개발 모드의 목록 요청 횟수를 한 번으로 가정함 → 재발 방지: 홍보 기획은 서비스의 기존 자산과 발견 경로를 조사하고 경로별 도달·유효 방문·비용을 비교한다. 공유 기능은 원문 공유 링크의 문구와 URL을 우선 확인하고, 목록 검증은 현재 RSS에 수록된 순위와 칼럼으로 실행하고 조회 중복과 쓰기 요청 여부를 구분한다. 375px Chrome에서 원문 공유 문구와 X 링크 일치, 초안 생성 요청이 없음을 확인함.
