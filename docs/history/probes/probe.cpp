#include "visualizer.h"
#include <fstream>
#include <iostream>
#include <iterator>
int main() {
    std::ifstream f("fixture.asm");
    if (!f) { std::cerr << "fixture.asm missing\n"; return 2; }
    std::string a((std::istreambuf_iterator<char>(f)), {});
    const auto g = Visualizer::generateMermaidCFG(a);
    bool call = g.find("main -- calls --> add_one") != std::string::npos;
    auto s = Visualizer::generateMermaidCFG("0000000000001000 <main>:\n 1000: 75 00 jne 1002 <main+0x2>\n");
    bool local = s.find("jumps to") != std::string::npos;
    auto e = Visualizer::generateMermaidCFG("not assembly\n");
    bool empty = e.find("-->") == std::string::npos;
    std::cout << "call_edge=" << call << " intra_function_edge=" << local << " malformed_has_no_edge=" << empty << "\n";
    std::cout << "Malformed text returns header rather than an error:\n" << e;
    return call && empty && local ? 0 : 1;
}
