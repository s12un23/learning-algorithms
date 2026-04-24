import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="fft">
      <h1>快速傅立叶变换 (FFT)</h1>

      <p>
        信号处理、图像压缩、数论大整数乘法的&ldquo;万能钥匙&rdquo;。
        核心是离散傅立叶变换 (DFT)：朴素 <M>{"O(n^2)"}</M>，分治版 (FFT) <M>{"O(n\\log n)"}</M>。
        这是 20 世纪十大算法之一（Cooley-Tukey 1965）。
      </p>

      <h2>1. 多项式乘法 → DFT</h2>
      <p>
        多项式 <M>{"A(x) = \\sum_{i=0}^{n-1} a_i x^i"}</M>。两个 n 次多项式相乘结果为 <M>2n-1</M> 个系数，朴素法 <M>{"O(n^2)"}</M>。
        利用点值表示：任何 <M>n</M> 次多项式可由其在 <M>n</M> 个不同点的值唯一确定。
      </p>
      <MB>{"\\text{系数表示} \\;\\xrightarrow{\\text{DFT}}\\; \\text{点值表示} \\;\\xrightarrow{\\text{对应位相乘}}\\; \\xrightarrow{\\text{IDFT}}\\; \\text{结果系数}"}</MB>
      <p>
        若 DFT 可 <M>{"O(n\\log n)"}</M>，多项式乘法就也能 <M>{"O(n\\log n)"}</M>。
      </p>

      <h2>2. 单位根 (Roots of Unity)</h2>
      <p>
        DFT 的&ldquo;采样点&rdquo;选在<strong>复平面的 n 次单位根</strong>：
      </p>
      <MB>{"\\omega_n = e^{2\\pi i/n},\\quad \\omega_n^k, \\;k = 0,1,\\dots,n-1"}</MB>
      <ul>
        <li><strong>折半引理</strong>：<M>{"\\omega_n^{2k} = \\omega_{n/2}^k"}</M>；</li>
        <li><strong>消去引理</strong>：<M>{"\\omega_n^{k+n/2} = -\\omega_n^k"}</M>。</li>
      </ul>
      <Callout kind="insight">
        这两个引理让我们把长度 <M>n</M> 的 DFT 拆成两个长度 <M>n/2</M> 的 DFT：把 a 按下标奇偶分成 <M>a^{"(0)"}, a^{"(1)"}</M>，
        <MB>{"A(\\omega_n^k) = A^{(0)}(\\omega_{n/2}^k) + \\omega_n^k\\,A^{(1)}(\\omega_{n/2}^k)"}</MB>
        <MB>{"A(\\omega_n^{k+n/2}) = A^{(0)}(\\omega_{n/2}^k) - \\omega_n^k\\,A^{(1)}(\\omega_{n/2}^k)"}</MB>
      </Callout>

      <h2>3. 蝴蝶运算与递推</h2>
      <MB>{"T(n) = 2T(n/2) + O(n) = \\Theta(n\\log n)"}</MB>

      <h2>4. 递归 FFT 代码</h2>
      <DualCode
        title="Recursive FFT"
        python={`import cmath

def fft(a):
    n = len(a)
    if n == 1: return a[:]
    w_n = cmath.exp(2j * cmath.pi / n)
    A0 = fft(a[0::2])
    A1 = fft(a[1::2])
    y = [0] * n
    w = 1
    for k in range(n // 2):
        t = w * A1[k]
        y[k] = A0[k] + t
        y[k + n//2] = A0[k] - t
        w *= w_n
    return y

def ifft(y):
    n = len(y)
    a = fft([v.conjugate() for v in y])
    return [v.conjugate() / n for v in a]

# 多项式乘法：注意填 0 到 2^k
def multiply(P, Q):
    n = 1
    while n < len(P) + len(Q): n *= 2
    P = P + [0] * (n - len(P)); Q = Q + [0] * (n - len(Q))
    FP, FQ = fft(P), fft(Q)
    FR = [p * q for p, q in zip(FP, FQ)]
    R = ifft(FR)
    return [round(v.real) for v in R][:len(P) + len(Q) - 1]

print(multiply([1, 2, 3], [1, 2]))   # (1+2x+3x²)(1+2x)=1+4x+7x²+6x³
`}
        cpp={`#include <complex>
using cd = std::complex<double>;
const double PI = acos(-1.0);

void fft(vector<cd>& a, bool invert){
    int n = a.size();
    if (n == 1) return;
    vector<cd> A0(n/2), A1(n/2);
    for (int i=0; 2*i<n; ++i){ A0[i]=a[2*i]; A1[i]=a[2*i+1]; }
    fft(A0, invert); fft(A1, invert);
    double ang = 2 * PI / n * (invert ? -1 : 1);
    cd w(1), wn(cos(ang), sin(ang));
    for (int i=0; 2*i<n; ++i) {
        cd t = w * A1[i];
        a[i]       = A0[i] + t;
        a[i + n/2] = A0[i] - t;
        if (invert) { a[i] /= 2; a[i + n/2] /= 2; }
        w *= wn;
    }
}
`}
      />

      <h2>5. 迭代 FFT (Bit-Reversal)</h2>
      <p>
        递归版空间不友好、常数大；实际实现用<strong>蝶形图迭代</strong>：先按 bit-reversed 下标重排 a，然后从 2、4、8... 长度开始两两合并。
        这是 FFTW、numpy 的底层做法。
      </p>

      <h2>6. 数论 FFT (NTT)</h2>
      <Callout kind="idea">
        浮点 FFT 有精度问题。把单位根换成 <strong>模素数域</strong>中的原根（比如模 <M>{"p = 998244353 = 119 \\cdot 2^{23} + 1"}</M>），即得 NTT，
        保持 <M>{"O(n\\log n)"}</M> 但全程整数精确。这是 OI/密码学中大整数/多项式乘法的标准工具。
      </Callout>

      <h2>7. FFT 的应用地图</h2>
      <ul>
        <li>多项式乘法、大整数乘法（Schönhage-Strassen）；</li>
        <li>卷积：信号滤波、图像模糊、深度学习卷积层；</li>
        <li>字符串匹配（同构 / 带通配符的匹配）；</li>
        <li>组合计数：生成函数乘法。</li>
      </ul>

      <Callout kind="note">
        推荐 Stanford CS168 Lecture &ldquo;The Fast Fourier Transform&rdquo; 把 FFT 解释为<em>&ldquo;从采样点回推系数&rdquo;</em>的线性代数，
        比纯代数推导更直观。
      </Callout>
    </ChapterLayout>
  );
}
