import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="big-integer">
      <h1>大整数乘法 · Karatsuba</h1>

      <p>
        计算机里单次 <code>a * b</code>（<M>64</M> 位）常数时间；但密码学 / 科学计算里的大整数动辄上千位，
        小学竖式算法是 <M>{"O(n^2)"}</M>，慢得难以接受。1960 年 <strong>Karatsuba</strong> 仅用一个代数恒等式，
        就把复杂度降到 <M>{"O(n^{\\log_2 3}) \\approx O(n^{1.585})"}</M> —— 历史上第一次分治&ldquo;突破&rdquo;了自然的 <M>{"n^2"}</M> 下界。
      </p>

      <h2>1. 朴素分治：不改进</h2>
      <p>将两个 <M>n</M> 位整数 <M>X, Y</M> 分成高低两半：</p>
      <MB>{"X = A\\cdot 2^{n/2} + B,\\quad Y = C\\cdot 2^{n/2} + D"}</MB>
      <MB>{"XY = AC\\cdot 2^n + (AD + BC)\\cdot 2^{n/2} + BD"}</MB>
      <p>
        直接算需要 4 次 <M>{"n/2"}</M>-位乘法 + 几次加法，递推：
      </p>
      <MB>{"T(n) = 4T(n/2) + O(n) \\;\\Rightarrow\\; T(n) = \\Theta(n^2)"}</MB>
      <p>一点也没改善。</p>

      <h2>2. Karatsuba 的&ldquo;魔法&rdquo;</h2>
      <Callout kind="insight" title="关键代数恒等式">
        注意到
        <MB>{"AD + BC = (A+B)(C+D) - AC - BD"}</MB>
        所以只要算 <strong>3 次</strong> 乘法 <M>{"AC, BD, (A+B)(C+D)"}</M>，即可得 <M>{"AD+BC"}</M>。
      </Callout>
      <MB>{"XY = AC\\cdot 2^n + \\bigl[(A+B)(C+D) - AC - BD\\bigr]\\cdot 2^{n/2} + BD"}</MB>
      <MB>{"T(n) = 3T(n/2) + O(n) \\;\\Rightarrow\\; T(n) = \\Theta(n^{\\log_2 3}) \\approx n^{1.585}"}</MB>

      <h2>3. 代码（带进位处理）</h2>
      <DualCode
        title="Karatsuba"
        python={`def karatsuba(x: int, y: int) -> int:
    if x < 10 or y < 10:
        return x * y
    n = max(x.bit_length(), y.bit_length())
    m = (n + 1) // 2
    high_x, low_x = divmod(x, 1 << m)
    high_y, low_y = divmod(y, 1 << m)

    ac = karatsuba(high_x, high_y)
    bd = karatsuba(low_x, low_y)
    ad_bc = karatsuba(high_x + low_x, high_y + low_y) - ac - bd

    return (ac << (2 * m)) + (ad_bc << m) + bd

# 验证
assert karatsuba(1234567890, 9876543210) == 1234567890 * 9876543210
`}
        cpp={`// 简化版：假设数以字符串 (low→high) 存储；生产级建议用 __int128 或 GMP
typedef long long ll;
ll karatsuba(ll x, ll y){
    if (x < 10 || y < 10) return x * y;
    int n = std::max((int)log10(x), (int)log10(y)) + 1;
    int m = (n + 1) / 2;
    ll p = 1; for (int i = 0; i < m; ++i) p *= 10;
    ll hx = x / p, lx = x % p;
    ll hy = y / p, ly = y % p;
    ll ac = karatsuba(hx, hy);
    ll bd = karatsuba(lx, ly);
    ll ad_bc = karatsuba(hx + lx, hy + ly) - ac - bd;
    return ac * p * p + ad_bc * p + bd;
}
`}
      />

      <h2>4. 正确性</h2>
      <Callout kind="proof">
        由代数恒等式 <M>{"(A+B)(C+D) = AC + AD + BC + BD"}</M>，移项得 <M>{"AD+BC = (A+B)(C+D)-AC-BD"}</M>。
        数学归纳法：基础情形（一位数相乘）正确；递归情形按代数式重组正确。
      </Callout>

      <h2>5. 经验与延伸</h2>
      <ul>
        <li>实际门槛：n 小于 <strong>~32-64</strong> 时切回朴素 <M>{"n^2"}</M> 乘法；大数时转 Karatsuba；更大时（n &gt; 10,000 位左右）用 FFT-based 算法；</li>
        <li>Python 3.11+ 的 <code>int</code> 大数乘法实现就是 Karatsuba；GMP 库还用了 Toom-Cook-3（<M>{"n^{\\log_3 5}"}</M>）和 Schönhage-Strassen；</li>
        <li>2019 年 Harvey & van der Hoeven 证明理论最优 <M>{"O(n\\log n)"}</M> 可达；</li>
        <li>同一恒等式思想用到矩阵 → <strong>Strassen 算法</strong>；用到多项式 → <strong>FFT</strong>。</li>
      </ul>

      <h2>6. Toom-Cook 展望</h2>
      <Callout kind="idea">
        Karatsuba 把数分 2 段，得 3 次子乘法；若分 <M>k</M> 段，再借助多项式插值，能把乘法次数压到 <M>{"2k-1"}</M>，
        递推得 <M>{"T(n) = (2k-1) T(n/k) + O(n) = \\Theta(n^{\\log_k (2k-1)})"}</M>。
        当 <M>k \to \infty</M>，指数 → 1 —— 这就是走向 FFT 的思路起点。
      </Callout>
    </ChapterLayout>
  );
}
