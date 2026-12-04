# thedecoder — 통합 개발 기록 / Integrated development history / 統合開発記録

## ko
### E01 출발과 분석 경로
2026-02-12 최초 커밋 이후 C++ 기반 분석 도구가 발전했다. 기준 소스의 CMake는 C++17 콘솔 프로그램과 선택적인 Qt5 Widgets IDE를 구성한다. CLI는 objdump 출력으로 어셈블리 텍스트를 만든다. 자체 명령어 디코더의 구현을 입증하는 것은 아니다.
### E02 시각화와 UX
2026-02-12 시각화 엔진 및 IDE 맵 탭 추가 커밋에는 visualizer 소스가 포함된다. 현재 구현은 함수 이름과 호출 및 점프 대상 사이의 관계를 Mermaid 텍스트로 표현한다. 같은 함수 내부 분기는 제외하므로 완전한 기본 블록 CFG와 구별해야 한다. 동기 스크롤 및 가독성 개선은 후속 이력과 Qt 소스에서 확인할 수 있다. 화면 재현은 하지 않았다.
### E03 디자인과 유지보수
Qt 소스의 어두운 배경 #1a1a1b 및 강조색 #8ab4f8, 밝은 모드 #202124 계열을 문서 색상에 반영했다. README의 v6.0 표기와 후속 커밋의 v7.0 표기는 서로 다른 기록이며 현재 실행 버전을 확정하지 않는다. 2026-11-03 커밋은 Actions 워크플로 파일을 텍스트로 보존한다.
### E04 직접 검증과 한계
고정 원본의 visualizer.cpp 및 visualizer.h를 부분 미러로 복원하고 Git blob 해시를 일치시켰다. 직접 만든 덧셈 예제를 컴파일하고 objdump를 실행했다. 호출 관계는 확인됐으나 함수 내부 분기 기대 검사는 실패했고 잘못된 텍스트는 오류가 아닌 빈 그래프 헤더를 반환했다. 전체 checkout, IDE 실행 및 전체 역사 diff는 미완료다. 제3자 바이너리나 보호 기능은 시험하지 않았다.

## en
### E01 Origin and analysis path
Development of the C++ analysis tool followed its initial commit on 2026-02-12. At the source cutoff, CMake configures a C++17 console program and an optional Qt5 Widgets IDE. The CLI produces assembly text from objdump output. This does not establish an independently implemented instruction decoder.
### E02 Visualization and UX
The 2026-02-12 commit adding the visualization engine and IDE map tab includes the visualizer sources. The current implementation expresses relationships between function names and call or jump targets as Mermaid text. It excludes intra-function branches, so it must be distinguished from a complete basic-block CFG. Later history and Qt source show synchronized scrolling and readability work. Screens were not reproduced.
### E03 Design and maintenance
The documentation palette adapts the Qt source's dark background #1a1a1b and accent #8ab4f8, with the light-mode #202124 family. The README's v6.0 and the later commit's v7.0 are distinct records, not confirmation of a current running version. The 2026-11-03 commit preserves the Actions workflow as text.
### E04 Direct verification and limitations
The fixed source's visualizer.cpp and visualizer.h were restored into a partial mirror with matching Git blob hashes. A self-authored addition example was compiled and objdump was run. The call relationship was observed, but the intra-function branch expectation failed; malformed text returned an empty graph header instead of an error. Full checkout, IDE execution and exhaustive historical diffs remain incomplete. Third-party binaries and protective mechanisms were not tested.

## ja
### E01 出発点と解析経路
2026-02-12 の初回コミット以降、C++ による解析ツールが発展した。基準ソースの CMake は C++17 のコンソールプログラムと任意の Qt5 Widgets IDE を構成する。CLI は objdump の出力からアセンブリテキストを生成する。独自の命令デコーダの実装を証明するものではない。
### E02 可視化と UX
2026-02-12 の可視化エンジンと IDE マップタブ追加コミットには visualizer のソースが含まれる。現行実装は関数名と呼び出し・ジャンプ先の関係を Mermaid テキストで表現する。関数内分岐を除外するため、完全な基本ブロック CFG とは区別が必要である。後続の履歴と Qt ソースにはスクロール同期と可読性改善が見られる。画面の再現は行っていない。
### E03 デザインと保守
Qt ソースの暗い背景 #1a1a1b とアクセント #8ab4f8、ライトモードの #202124 系を文書の配色に反映した。README の v6.0 と後続コミットの v7.0 は別々の記録であり、現在の実行版を確定するものではない。2026-11-03 のコミットは Actions ワークフローをテキストとして保存している。
### E04 実測と限界
固定ソースの visualizer.cpp と visualizer.h を部分ミラーに復元し、Git blob ハッシュの一致を確認した。自作の加算例をコンパイルし、objdump を実行した。呼び出し関係は確認できたが、関数内分岐の期待値検査は失敗し、不正なテキストはエラーではなく空のグラフヘッダーを返した。完全な checkout、IDE 実行、全履歴の差分調査は未完了である。第三者のバイナリや保護機構は試験していない。

## evidence
[E01 initial commit](https://github.com/hslcrb/thedecoder/commit/9c34fa98d68b16961ee84c21a21ea0359689688f)
[E01 CMake](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/CMakeLists.txt)
[E01 CLI](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/src/thedecoder.cpp)
[E02 visualization change](https://github.com/hslcrb/thedecoder/commit/89ee8635d46999a2ec485eb63a7d8b1c289ca498)
[E02 visualizer](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/src/visualizer.cpp)
[E02 scroll UX change](https://github.com/hslcrb/thedecoder/commit/c94c5eb9f2683a4244f82ad9ab6167476de9445e)
[E03 Qt source](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/src/ide/mainwindow.cpp)
[E03 README](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/README.md)
[E03 version record](https://github.com/hslcrb/thedecoder/commit/177462e7c5e39cba332794ed4a4cde01282afc6b)
[E03 workflow preservation](https://github.com/hslcrb/thedecoder/commit/53355959059ff11a4b8ac1b8d0f224ebb427539b)
[E04 original header](https://github.com/hslcrb/thedecoder/blob/53355959059ff11a4b8ac1b8d0f224ebb427539b/src/visualizer.h)
