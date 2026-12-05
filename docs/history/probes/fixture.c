__attribute__((noinline)) int add_one(int n) { return n + 1; }
int main(void) { int n = add_one(2); if(n == 3) return 0; return 1; }
