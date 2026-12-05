# Development log · integrated history checkpoint

2026-12-04 · original main 53355959059ff11a4b8ac1b8d0f224ebb427539b · partial, not a release.

The product is native C++/Qt, not React. Keep its existing runtime unchanged. The isolated docs/history pipeline uses a restricted Markdown format, generated TSX, a small static JSX renderer, and the system TypeScript compiler (tested environment 5.8.3; runtime Node 22.16.0). Run `node docs/history/build.mjs` with those versions available. Output pages are build/ko.html, en.html and ja.html relative to docs/history. No package download, external hosting or Actions is required. Generated TSX is a derived file; edit history.md instead. The colors are adapted from existing Qt theme values; visual accessibility and browser checks are pending.

## Evidence and results

Original clone failed: `git clone https://github.com/hslcrb/thedecoder.git source`, exit 128, fatal: unable to access 'https://github.com/hslcrb/thedecoder.git/': Could not resolve host: github.com. The visualizer source and header were manually mirrored and matched Git blobs 7294bbe718782c967c2484663f8588b902c64484 and f601202d63f60df387d32c50a84903f03f8ebf18. Full native build was not attempted against an incomplete checkout.

In a temporary directory, compile the supplied harmless arithmetic fixture with `cc -O0 -fno-inline fixture.c -o fixture`, run it, and generate `objdump -d fixture > fixture.asm`. Compile the probe with `g++ -std=c++17 -Wall -Wextra -I /path/to/source/src probe.cpp /path/to/source/src/visualizer.cpp -o probe`, then run it beside fixture.asm. The locally executed probe had the same test logic; the committed version adds a missing-fixture guard. The actual fixture and objdump exited 0; g++ compiled with warning [-Wparentheses] at visualizer.cpp:31. Output: call_edge=1 intra_function_edge=0 malformed_has_no_edge=1; malformed input yielded the graph TD header with comment. Probe exited 1 because the intra-function branch expectation was not satisfied. Function-level visualization is not a full CFG; error signaling is incomplete. No product behavior changed.

24 main commits were listed across 20+4 entries, with root identified, 15 release/tag names discovered; no PRs or issues returned at the checked cutoff. Selected source/diff metadata was inspected, not all parent diffs or large test assets. Evidence coverage, exact visual fidelity, native end-to-end verification, and document build/readback are not yet complete. This is a draft checkpoint, not a PASS for the project.

## Subsequent documentation build verification

The first documentation build succeeded on a manually transferred, Git-blob-matched source subset (history.md 77eded83cf6b618330bde64de4778d3eaad71c61, generate.mjs 5966bb7f75f6cd49f23d49f01f4c5de1d4b50477, render.ts 3b07e11e5f5e231143c473b3926d6205e1d4365e, initial build.mjs 7e997e7f6b51d83b0878ef46c6ce47683b43ce6a, publish.cjs e3a95289de82eb95915a4c92bc4ec6978d58fc3d). This supersedes the documentation-build-pending line above, but not the native limitations.

Adjusted build cleanup so invalid source removes stale TSX/HTML and tsc uses --noEmitOnError. Final local build.mjs blob ca786950f47876e60ad651e6d3f25bf1ad953063, test.mjs blob 9f14055e88374fe8935cc76f71a78948cfff6ca6. Run from docs/history: `node test.mjs` then `node build.mjs`. Node 22.16.0, TypeScript 5.8.3.

```
missing_locale: rejected
duplicate_id: rejected
raw_html: rejected
unsafe_link: rejected
missing_evidence: rejected
build, mutation, unchanged languages, failed-build cleanup, restore: passed
tests_exit=0
build_exit=0
```

SHA-256 outputs:
- history.generated.tsx: 934970dbbbed95e62733329eb7c344fd2ed0759bb0376cdcc1d3f5217236c781
- build/en.html: 0ceb6443b4331d8bc0900cb260024eb75c4662d0a0a6019f26adaaa544abd8fd
- build/ja.html: 8aec197fc1a2be7d80dc89bb9fc077ef51467032a07d69f844d91bc1814fd5d8
- build/ko.html: 95979ce998559d699b21d04df0d9863df817e7c11ac755eb1d678936100f7604

Actual Chromium file navigation was blocked: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at file:///tmp/p15-check/mirror/docs/history/build/ko.html. Independently loaded the generated HTML as an offline set_content fixture; 12/12 combinations (3 languages × light/dark × 360/1280 px) satisfied html lang, single main/h1, 4 sections, 11 evidence links, no horizontal overflow, first Tab focus on link, and language href inspection. No navigation, production, Qt UI, screen-reader, or full visual comparison validated. No real URL or policy change was attempted.

### Exact committed native probe re-test

Re-read GitHub probe.cpp blob 66fcd334a11c1d42bf081c210784ed89c494e6e1 and fixture.c blob 3439a7994fac6ef6a17a31e14dae553dbc7626ed; both match local git hash-object. Compiled the exact committed probe with `g++ -std=c++17 -Wall -Wextra -I mirror/src mirror/docs/history/probes/probe.cpp mirror/src/visualizer.cpp -o probe2`. Compile exit 0 with the same -Wparentheses warning. `./probe2` produced call_edge=1 intra_function_edge=0 malformed_has_no_edge=1 and exit 1. Running the probe without fixture.asm produced "fixture.asm missing", exit 2; this is the new probe's input guard, not a product CLI error test. The original native CFG and GUI gates are still incomplete.
