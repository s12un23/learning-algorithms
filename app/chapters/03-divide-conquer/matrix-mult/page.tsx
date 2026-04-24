import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="matrix-mult">
      <h1>矩阵乘法 · Strassen 算法</h1>
      <p>
        1969 年 <strong>Strassen</strong> 的发现震惊了当时的数学界：矩阵乘法这件事居然可以比 <M>{"n^3"}</M> 更快。
        他的做法与 Karatsuba 同源 —— <em>用代数恒等式换掉一次乘法</em>。
      </p>

      <h2>1. 朴素算法与分块</h2>
      <p>
        标准算法 <M>{"C = AB"}</M>，每个 <M>{"c_{ij} = \\sum_k a_{ik}b_{kj}"}</M>，共 <M>{"n^3"}</M> 次乘法。
        分块：设 n 为偶数，把 <M>A, B, C</M> 切成 <M>{"2\\times 2"}</M> 块（每块 <M>n/2 \times n/2</M>）：
      </p>
      <MB>{"\\begin{pmatrix}C_{11} & C_{12}\\\\ C_{21} & C_{22}\\end{pmatrix} = \\begin{pmatrix}A_{11} & A_{12}\\\\ A_{21} & A_{22}\\end{pmatrix}\\begin{pmatrix}B_{11} & B_{12}\\\\ B_{21} & B_{22}\\end{pmatrix}"}</MB>
      <MB>{"\\begin{aligned}C_{11}&=A_{11}B_{11}+A_{12}B_{21}\\\\C_{12}&=A_{11}B_{12}+A_{12}B_{22}\\\\C_{21}&=A_{21}B_{11}+A_{22}B_{21}\\\\C_{22}&=A_{21}B_{12}+A_{22}B_{22}\\end{aligned}"}</MB>
      <p>8 次子矩阵乘法 + O(n²) 加法，<M>{"T(n)=8T(n/2)+O(n^2) = \\Theta(n^3)"}</M>，没改进。</p>

      <h2>2. Strassen 的 7 次乘法</h2>
      <Callout kind="insight" title="核心恒等式">
        <MB>{"\\begin{aligned}M_1&=A_{11}(B_{12}-B_{22})\\\\M_2&=(A_{11}+A_{12})B_{22}\\\\M_3&=(A_{21}+A_{22})B_{11}\\\\M_4&=A_{22}(B_{21}-B_{11})\\\\M_5&=(A_{11}+A_{22})(B_{11}+B_{22})\\\\M_6&=(A_{12}-A_{22})(B_{21}+B_{22})\\\\M_7&=(A_{11}-A_{21})(B_{11}+B_{12})\\end{aligned}"}</MB>
        <MB>{"\\begin{aligned}C_{11}&=M_5+M_4-M_2+M_6\\\\C_{12}&=M_1+M_2\\\\C_{21}&=M_3+M_4\\\\C_{22}&=M_5+M_1-M_3-M_7\\end{aligned}"}</MB>
      </Callout>
      <MB>{"T(n) = 7 T(n/2) + \\Theta(n^2) \\;\\Rightarrow\\; T(n) = \\Theta(n^{\\log_2 7})\\approx \\Theta(n^{2.807})"}</MB>

      <h2>3. 代码（Python 演示用）</h2>
      <DualCode
        python={`import numpy as np

def strassen(A, B):
    n = A.shape[0]
    if n <= 64:                 # 经验门槛：小矩阵直接 numpy
        return A @ B
    m = n // 2
    A11, A12 = A[:m,:m], A[:m,m:]
    A21, A22 = A[m:,:m], A[m:,m:]
    B11, B12 = B[:m,:m], B[:m,m:]
    B21, B22 = B[m:,:m], B[m:,m:]
    M1 = strassen(A11, B12 - B22)
    M2 = strassen(A11 + A12, B22)
    M3 = strassen(A21 + A22, B11)
    M4 = strassen(A22, B21 - B11)
    M5 = strassen(A11 + A22, B11 + B22)
    M6 = strassen(A12 - A22, B21 + B22)
    M7 = strassen(A11 - A21, B11 + B12)
    C = np.empty_like(A)
    C[:m,:m] = M5 + M4 - M2 + M6
    C[:m,m:] = M1 + M2
    C[m:,:m] = M3 + M4
    C[m:,m:] = M5 + M1 - M3 - M7
    return C
`}
        cpp={`// 伪码：维护二维数组与分块
void strassen(Mat& C, const Mat& A, const Mat& B){
    int n = A.size();
    if (n <= 64) { naive(C, A, B); return; }
    int m = n / 2;
    // 切分 A,B 为四块；对下面 7 组子问题递归求解，再按公式合并 C。
    // ...
}
`}
      />

      <h2>4. 为什么能减少？（几何视角）</h2>
      <Callout kind="idea">
        <M>{"2\\times 2"}</M> 矩阵乘法可看作 <em>双线性</em> 运算：<M>{"C = A \\otimes B"}</M>。
        张量 rank 下界告诉我们 2×2 的矩阵乘法 rank <M>{"\\le 7"}</M>（Strassen 达到），<M>{"\\ge 7"}</M>（Landsberg 2006 证明）。
        所以 7 是 2×2 分块的最优值。更大分块会不会更好？目前最佳指数约 <M>{"\\omega < 2.372"}</M>（Alman-Williams 2021）。
      </Callout>

      <h2>5. 实际工程问题</h2>
      <ul>
        <li><strong>数值稳定性</strong>差：Strassen 用了很多减法，浮点误差累积较大；</li>
        <li>常数大：小矩阵反而慢；典型门槛 n &gt; 500 才有收益；</li>
        <li>缓存局部性差；现代 BLAS 用分块 + SIMD + 多线程通常不引入 Strassen；</li>
        <li>但在<strong>大整数矩阵、深度学习张量乘</strong>等场景（Nvidia 的 cuBLAS 内部研究过 Strassen 变体）有应用空间。</li>
      </ul>

      <h2>6. 历史记录</h2>
      <table>
        <thead><tr><th>年份</th><th>作者</th><th>最佳指数 ω</th></tr></thead>
        <tbody>
          <tr><td>1969</td><td>Strassen</td><td>2.807</td></tr>
          <tr><td>1981</td><td>Schönhage</td><td>2.522</td></tr>
          <tr><td>1990</td><td>Coppersmith-Winograd</td><td>2.376</td></tr>
          <tr><td>2014</td><td>Le Gall</td><td>2.3728639</td></tr>
          <tr><td>2021</td><td>Alman-Williams</td><td>2.37286</td></tr>
          <tr><td>2024</td><td>Duan-Wu-Zhou</td><td>2.371552</td></tr>
        </tbody>
      </table>
      <Callout kind="note">
        &ldquo;ω 是否能降到 2&rdquo; 是理论计算机科学最古老的开放问题之一。Strassen 的 1969 论文开启了这一领域。
      </Callout>
    </ChapterLayout>
  );
}
