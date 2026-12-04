# Development log — integrated history checkpoint

2026-12-04 · original main 53355959059ff11a4b8ac1b8d0f224ebb427539b · partial, not a release.

The product is native C++/Qt, not React. Keep its existing runtime unchanged. The isolated docs/history pipeline uses a restricted Markdown format, generated TSX, a small static JSX renderer, and the system TypeScript compiler (tested environment 5.8.3; runtime Node 22.16.0). Run `node docs/history/build.mjs` with those versions available. Output pages are build/ko.html, en.html and ja.html relative to docs/history. No package download, external hosting or Actions is required. Generated TSX is a derived file; edit history.md instead. The colors are adapted from existing Qt theme values; visual accessibility and browser checks are pending.

## Evidence and results

Original clone failed: `git clone https://github.com/hslcrb/thedecoder.git source`, exit 128, fatal: unable to access 'https://github.com/hslcrb/thedecoder.git/': Could not resolve host: github.com. The visualizer source and header were manually mirrored and matched Git blobs 7294bbe718782c967c2484663f8588b902c64484 and f601202d63f60df387d32c50a84903f03f8ebf18. Full native build was not attempted against an incomplete checkout.

In a temporary directory, compile the supplied harmless arithmetic fixture with `cc -O0 -fno-inline fixture.c -o fixture`, run it, and generate `objdump -d fixture > fixture.asm`. Compile the probe with `g++ -std=c++17 -Wall -Wextra -I /path/to/source/src probe.cpp /path/to/source/src/visualizer.cpp -o probe`, then run it beside fixture.asm. The locally executed probe had the same test logic; the committed version adds a missing-fixture guard. The actual fixture and objdump exited 0; g++ compiled with warning [-Wparentheses] at visualizer.cpp:31. Output: call_edge=1 intra_function_edge=0 malformed_has_no_edge=1; malformed input yielded the graph TD header with comment. Probe exited 1 because the intra-function branch expectation was not satisfied. Function-level visualization is not a full CFG; error signaling is incomplete. No product behavior changed.

24 main commits were listed across 20+4 entries, with root identified, 15 release/tag names discovered; no PRs or issues returned at the checked cutoff. Selected source/diff metadata was inspected, not all parent diffs or large test assets. Evidence coverage, exact visual fidelity, native end-to-end verification, and document build/readback are not yet complete. This is a draft checkpoint, not a PASS for the project.
