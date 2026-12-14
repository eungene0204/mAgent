# mAgent

서비스 URL 등록부터 마케팅 실험을 반복하는 Next.js 작업실이다. Python 3.11과 curl은 AllRanks 공개 자료를 읽는 데 사용한다.

`npm run dev`로 실행한 뒤 [작업실](http://127.0.0.1:8765)을 연다.

- URL 등록 → 서비스 분석 → 홍보 기회 → 전략 수립 → 모의 실행 → 성과 분석 → 다음 실험
- AllRanks를 선택하면 공개 피드와 초기 가설을 제공한다. 다른 서비스는 운영자가 서비스 가치, 고객, 수요 근거를 입력한다.
- 실행 기록과 수동 입력 성과는 현재 브라우저에 저장한다. 캠페인 실행은 로컬 리허설이다.
- [AllRanks 콘텐츠 공유](http://127.0.0.1:8765/share)에서 기존 공유 문구로 X 작성창을 열 수 있다.

자동 테스트는 `python3 -m unittest`로 실행한다.

[기획서](docs/PRODUCT_PLAN.md) · [계획서](docs/IMPLEMENTATION_PLAN.md)
