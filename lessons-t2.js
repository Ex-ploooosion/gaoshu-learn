/* 第二梯队 · 高频重点 · 5 课 */
window.LESSONS = (window.LESSONS || []).concat([
{
  id: 9, tier: 2, chapter: '第 3 章', title: '中值定理与证明题',
  hook: '证明题的套路：把要证的式子凑成“某个函数的导数 = 0”，再用罗尔。',
  minutes: 7,
  tags: ['罗尔', '拉格朗日', '辅助函数'],
  body: String.raw`
<p class="lead">中值定理本身不难，难的是<strong>构造辅助函数</strong>。好消息：期末能考的构造就那几种，背下来就能套。</p>

<div class="callout"><span class="co-label">一句话</span><p>看到“存在 $\xi$ 使某个含 $f(\xi),f'(\xi)$ 的式子成立”，先想办法把它写成 $F'(\xi)=0$，然后对 $F$ 用罗尔定理。</p></div>

<h3>弦与切线平行</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="拉格朗日中值定理：弦与切线平行">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="70" y1="275" x2="70" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M80,220 C180,90 400,60 520,80"></path>
  <line class="curve-b" x1="80" y1="220" x2="520" y2="80"></line>
  <line class="curve-c" x1="180" y1="138" x2="440" y2="55"></line>
  <line class="guide" x1="80" y1="220" x2="80" y2="250"></line>
  <line class="guide" x1="520" y1="80" x2="520" y2="250"></line>
  <line class="guide" x1="300" y1="100" x2="300" y2="250"></line>
  <circle class="dot" cx="300" cy="100" r="4.5"></circle>
  <text class="lbl-math" x="74" y="270">a</text>
  <text class="lbl-math" x="514" y="270">b</text>
  <text class="lbl-math" x="294" y="270">ξ</text>
  <text class="lbl-s" x="410" y="72">弦</text>
  <text class="lbl-s" x="330" y="96">切线</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="82" y="44">y</text>
</svg>
<figcaption>拉格朗日中值定理：至少存在一点 $\xi$，使该点切线平行于两端点的弦。</figcaption>
</figure>

<h3>三个定理，条件要写全</h3>
<div class="table-wrap"><table>
<tr><th>定理</th><th>条件</th><th>结论</th></tr>
<tr><td>罗尔</td><td>$[a,b]$ 连续，$(a,b)$ 可导，$f(a)=f(b)$</td><td>$\exists\xi,\ f'(\xi)=0$</td></tr>
<tr><td>拉格朗日</td><td>$[a,b]$ 连续，$(a,b)$ 可导</td><td>$f(b)-f(a)=f'(\xi)(b-a)$</td></tr>
<tr><td>柯西</td><td>两函数都满足拉格朗日条件，且 $g'(\xi)\neq0$</td><td>$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$</td></tr>
</table></div>
<p>做题时把三个条件逐条写成一句话，哪怕不详细验证，也能拿到步骤分。</p>

<h3>辅助函数速查</h3>
<div class="table-wrap"><table>
<tr><th>要证的式子</th><th>令 $F(x)$ 为</th></tr>
<tr><td>$f'(\xi)=0$</td><td>$f(x)$</td></tr>
<tr><td>$f'(\xi)+g(\xi)f(\xi)=0$</td><td>$f(x)e^{\int g(x)dx}$</td></tr>
<tr><td>$f'(\xi)=k$</td><td>$f(x)-kx$</td></tr>
<tr><td>$\xi f'(\xi)+f(\xi)=0$</td><td>$xf(x)$</td></tr>
<tr><td>$f'(\xi)+f(\xi)=0$</td><td>$e^x f(x)$</td></tr>
<tr><td>$f'(\xi)-f(\xi)=0$</td><td>$e^{-x}f(x)$</td></tr>
</table></div>
<p>记忆方法：把式子里的 $\xi$ 换成 $x$，想办法让它成为某个乘积的导数。$f'+gf$ 对应积分因子 $e^{\int g}$。</p>

<h3>跟着做一道</h3>
<p>设 $f$ 在 $[0,1]$ 连续、$(0,1)$ 可导，$f(0)=f(1)=0$。证明存在 $\xi\in(0,1)$，使 $f'(\xi)=f(\xi)$。</p>
<ol class="steps">
<li>要证 $f'-f=0$，属于 $f'+gf$ 型，$g=-1$。</li>
<li>构造 $F(x)=e^{-x}f(x)$。</li>
<li>$F(0)=e^0f(0)=0$，$F(1)=e^{-1}f(1)=0$，满足罗尔条件。</li>
<li>存在 $\xi$，使 $F'(\xi)=e^{-\xi}[f'(\xi)-f(\xi)]=0$。</li>
<li>因为 $e^{-\xi}\neq0$，所以 $f'(\xi)=f(\xi)$。</li>
</ol>

<h3>用中值定理证不等式</h3>
<p>例：证明 $|\arctan b-\arctan a|\le|b-a|$。</p>
<p>对 $f(x)=\arctan x$ 在 $a,b$ 之间用拉格朗日：$\arctan b-\arctan a=\frac{1}{1+\xi^2}(b-a)$。因为 $\frac{1}{1+\xi^2}\le1$，取绝对值即得。</p>

<h3>易错点</h3>
<ul>
<li>罗尔定理要求 $f(a)=f(b)$，没验证就用。</li>
<li>$\xi$ 在<strong>开区间</strong> $(a,b)$ 内，不是端点。</li>
<li>构造完辅助函数，一定要验证端点值相等，否则罗尔用不了。</li>
<li>柯西定理中分母 $g(b)-g(a)\neq0$、$g'(\xi)\neq0$ 要交代。</li>
<li>对 $f'$ 再用中值定理，需要 $f'$ 连续或可导，别默认成立。</li>
</ul>

<details class="qa"><summary>自测：要证 $f'(\xi)+\frac{1}{x}f(\xi)=0$，辅助函数怎么构造？</summary>
<div class="qa-body"><p>这是 $f'+gf=0$ 型，$g(x)=\frac{1}{x}$，积分因子 $e^{\int \frac{1}{x}dx}=e^{\ln x}=x$（在 $x>0$ 上）。</p>
<p>所以构造 $F(x)=xf(x)$，则 $F'=f+xf'$，与要证的式子正好差一个 $x$。</p></div></details>
`
},
{
  id: 10, tier: 2, chapter: '第 1 章', title: '连续与间断点',
  hook: '先看左右极限是否都存在且相等，再判断是哪类间断。',
  minutes: 5,
  tags: ['左右极限', '间断分类', '分段函数'],
  body: String.raw`
<p class="lead">连续题几乎都考同一个动作：<strong>在分界点分别算左极限和右极限</strong>。算完对照定义，答案就出来了。</p>

<div class="callout"><span class="co-label">一句话</span><p>$f$ 在 $x_0$ 连续，意思是 $\lim_{x\to x_0}f(x)=f(x_0)$。三件事缺一不可：$f(x_0)$ 有定义、极限存在、两者相等。</p></div>

<h3>四种间断，一眼认出</h3>
<figure class="fig">
<svg viewBox="0 0 600 290" role="img" aria-label="可去、跳跃、无穷、振荡四种间断点">
  <g transform="translate(8,0)">
    <line class="axis" x1="8" y1="150" x2="130" y2="150"></line>
    <line class="axis" x1="26" y1="225" x2="26" y2="30"></line>
    <path class="curve" d="M12,130 C45,85 65,78 83,78"></path>
    <path class="curve" d="M97,78 C112,78 122,100 130,125"></path>
    <circle class="dot-hollow" cx="90" cy="78" r="4"></circle>
    <text class="lbl-s" x="38" y="262">可去</text>
  </g>
  <g transform="translate(153,0)">
    <line class="axis" x1="8" y1="150" x2="130" y2="150"></line>
    <line class="axis" x1="26" y1="225" x2="26" y2="30"></line>
    <path class="curve" d="M12,110 C45,95 65,90 84,90"></path>
    <path class="curve" d="M98,140 C112,142 122,146 130,150"></path>
    <circle class="dot" cx="84" cy="90" r="3.5"></circle>
    <circle class="dot" cx="98" cy="140" r="3.5"></circle>
    <text class="lbl-s" x="38" y="262">跳跃</text>
  </g>
  <g transform="translate(298,0)">
    <line class="axis" x1="8" y1="150" x2="130" y2="150"></line>
    <line class="axis" x1="26" y1="225" x2="26" y2="30"></line>
    <line class="guide" x1="88" y1="225" x2="88" y2="30"></line>
    <path class="curve" d="M12,95 C45,100 70,120 82,165 C84,180 85,200 86,220"></path>
    <path class="curve" d="M90,40 C92,75 95,110 102,130 C112,155 122,165 130,170"></path>
    <text class="lbl-s" x="38" y="262">无穷</text>
  </g>
  <g transform="translate(443,0)">
    <line class="axis" x1="8" y1="150" x2="130" y2="150"></line>
    <line class="axis" x1="26" y1="225" x2="26" y2="30"></line>
    <line class="guide" x1="88" y1="225" x2="88" y2="30"></line>
    <path class="curve" d="M12,120 C35,60 50,190 62,100 C70,45 76,185 82,105 C84,80 86,140 87,120"></path>
    <path class="curve" d="M91,120 C92,100 94,160 97,110 C104,50 112,180 124,90"></path>
    <text class="lbl-s" x="38" y="262">振荡</text>
  </g>
</svg>
<figcaption>第一类：左右极限都存在（可去、跳跃）。第二类：至少一侧极限不存在（无穷、振荡）。</figcaption>
</figure>

<h3>间断点分类</h3>
<div class="table-wrap"><table>
<tr><th>类型</th><th>左右极限</th><th>典型例子</th></tr>
<tr><td>可去</td><td>都存在且相等，但不等于 $f(x_0)$ 或无定义</td><td>$\frac{\sin x}{x}$，$x=0$</td></tr>
<tr><td>跳跃</td><td>都存在但不相等</td><td>$\frac{|x|}{x}$，$x=0$</td></tr>
<tr><td>无穷</td><td>至少一侧为 $\infty$</td><td>$\frac{1}{x}$，$x=0$</td></tr>
<tr><td>振荡</td><td>至少一侧反复振荡，极限不存在</td><td>$\sin\frac{1}{x}$，$x=0$</td></tr>
</table></div>

<h3>分段函数求参数</h3>
<p>例：设</p>
<div class="formula-card">
$$f(x)=\begin{cases}
\frac{\sin ax}{x}, & x<0,\\
2, & x=0,\\
x+b, & x>0
\end{cases}$$
</div>
<p>在 $x=0$ 连续，求 $a,b$。</p>
<ol class="steps">
<li>左极限：$\lim_{x\to0^-}\frac{\sin ax}{x}=a$。</li>
<li>右极限：$\lim_{x\to0^+}(x+b)=b$。</li>
<li>连续要求左右极限都等于 $f(0)=2$，所以 $a=2,\ b=2$。</li>
</ol>

<h3>易错点</h3>
<ul>
<li>只看一侧极限就下结论；分界点必须左右都算。</li>
<li>把“极限存在”当成“连续”，忘了还要等于函数值。</li>
<li>可去间断点补上定义后可以变连续，跳跃和无穷不行。</li>
<li>振荡间断点的典型是 $\sin\frac{1}{x}$、$\cos\frac{1}{x}$，不要误判成无穷。</li>
</ul>

<details class="qa"><summary>自测：$f(x)=\frac{|x|}{x}$ 在 $x=0$ 是什么间断点？</summary>
<div class="qa-body"><p>左极限 $\lim_{x\to0^-}\frac{-x}{x}=-1$，右极限 $\lim_{x\to0^+}\frac{x}{x}=1$。</p>
<p>左右极限都存在但不相等，是<strong>跳跃间断点</strong>（第一类）。</p></div></details>
`
},
{
  id: 11, tier: 2, chapter: '第 1 章', title: '无穷小的比较',
  hook: '比较的是“趋零速度”；看两个无穷小比值的极限。',
  minutes: 5,
  tags: ['阶', '等价无穷小', '替换'],
  body: String.raw`
<p class="lead">“谁是高阶无穷小”这类题，本质就是算一个比值极限。定义背清楚，选择题基本送分。</p>

<div class="callout"><span class="co-label">一句话</span><p>设 $\alpha,\beta\to0$，看 $\lim\frac{\beta}{\alpha}$：等于 0 是<strong>高阶</strong>，等于 $\infty$ 是<strong>低阶</strong>，等于非零常数是<strong>同阶</strong>，等于 1 是<strong>等价</strong>。</p></div>

<h3>趋零速度的直观图</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="x、x 平方、x 立方在 0 附近趋零速度对比">
  <line class="axis" x1="70" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="80" y1="275" x2="80" y2="30" marker-end="url(#arrowHead)"></line>
  <line class="curve" x1="80" y1="250" x2="560" y2="50"></line>
  <path class="curve-b" d="M80,250 C250,245 400,190 500,110 C530,85 550,60 560,50"></path>
  <path class="curve-c" d="M80,250 C300,248 450,225 520,140 C540,115 555,70 560,50"></path>
  <text class="lbl-s" x="505" y="92">y=x</text>
  <text class="lbl-s" x="470" y="155">y=x²</text>
  <text class="lbl-s" x="505" y="200">y=x³</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="92" y="44">y</text>
</svg>
<figcaption>越靠近 0，$x^3$ 比 $x^2$ 更快贴近 0，$x^2$ 又比 $x$ 快。阶数越高，趋零越快。</figcaption>
</figure>

<h3>定义与记号</h3>
<div class="table-wrap"><table>
<tr><th>关系</th><th>极限条件</th><th>记号</th></tr>
<tr><td>$\beta$ 是 $\alpha$ 的高阶无穷小</td><td>$\lim\frac{\beta}{\alpha}=0$</td><td>$\beta=o(\alpha)$</td></tr>
<tr><td>$\beta$ 是 $\alpha$ 的低阶无穷小</td><td>$\lim\frac{\beta}{\alpha}=\infty$</td><td>—</td></tr>
<tr><td>同阶</td><td>$\lim\frac{\beta}{\alpha}=c\neq0$</td><td>$\beta=O(\alpha)$</td></tr>
<tr><td>等价</td><td>$\lim\frac{\beta}{\alpha}=1$</td><td>$\alpha\sim\beta$</td></tr>
<tr><td>$k$ 阶无穷小</td><td>$\lim\frac{\beta}{\alpha^k}=c\neq0$</td><td>与 $\alpha^k$ 同阶</td></tr>
</table></div>

<h3>常用等价（$x\to0$）</h3>
<div class="table-wrap"><table>
<tr><td>$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim x$</td><td>$1-\cos x\sim\frac{x^2}{2}$</td></tr>
<tr><td>$\ln(1+x)\sim e^x-1\sim x$</td><td>$(1+x)^\alpha-1\sim\alpha x$</td></tr>
<tr><td>$x-\sin x\sim\frac{x^3}{6}$</td><td>$\tan x-x\sim\frac{x^3}{3}$</td></tr>
</table></div>

<h3>替换原则</h3>
<p><strong>乘除可以换，加减要小心。</strong>例如 $\frac{\sin x}{x}$ 里 $\sin x$ 可以直接换成 $x$，得极限 1。</p>
<p>但 $\frac{\tan x-\sin x}{x^3}$ 中，如果分子两项各自换成 $x$，得到 0，就错了。正确做法是先提出公因子，把分子变成乘除结构再替换。</p>

<h3>跟着做一道</h3>
<p>求 $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\sin x}$。</p>
<ol class="steps">
<li>分母 $x\sin x\sim x\cdot x=x^2$。</li>
<li>分子 $1-\cos x\sim\frac{x^2}{2}$。</li>
<li>极限 $=\frac{x^2/2}{x^2}=\boxed{\frac{1}{2}}$。</li>
</ol>

<h3>判断阶数</h3>
<p>问“$x-\sin x$ 是 $x$ 的几阶无穷小”，就是求 $k$ 使 $\frac{x-\sin x}{x^k}\to c\neq0$。</p>
<p>用泰勒：$x-\sin x=\frac{x^3}{6}+o(x^3)$，所以是 $x$ 的 <strong>3 阶</strong>无穷小，系数 $\frac{1}{6}$。</p>

<h3>易错点</h3>
<ul>
<li>等价无穷小替换只保证乘除，加减中乱换会丢项。</li>
<li>等价关系依赖趋近点，$\sin x\sim x$ 只在 $x\to0$ 成立。</li>
<li>常数倍不影响阶，$3x^2$ 和 $x^2$ 同为 2 阶。</li>
<li>$o(x^n)$ 表示比 $x^n$ 更高阶，别和 $O(x^n)$ 混。</li>
</ul>

<details class="qa"><summary>自测：当 $x\to0$，$1-\cos x$ 是 $x$ 的几阶无穷小？</summary>
<div class="qa-body"><p>$1-\cos x\sim\frac{x^2}{2}$，与 $x^2$ 同阶，所以是 <strong>2 阶</strong>无穷小。</p></div></details>
`
},
{
  id: 12, tier: 2, chapter: '第 3 章', title: '泰勒公式',
  hook: String.raw`泰勒就是“用多项式模仿函数”，$x\to0$ 的极限题用它最稳。`,
  minutes: 7,
  tags: ['麦克劳林', '皮亚诺余项', '极限'],
  body: String.raw`
<p class="lead">泰勒公式是极限题的“万能钥匙”。不用判断类型，不用凑配，把函数展开到分母同阶，答案自然出现。</p>

<div class="callout"><span class="co-label">一句话</span><p>在 $x_0$ 附近，用多项式一层层逼近函数。项数越多，越贴近；离 $x_0$ 越远，误差越大。</p></div>

<div class="formula-card"><span class="fc-label">泰勒公式的一般形式</span>
$$\begin{aligned}
f(x)=&f(x_0)+f'(x_0)(x-x_0)\\
&+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots
\end{aligned}$$
</div>

<h3>多项式一层层贴近</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="sin x 与一阶、三阶、五阶泰勒多项式的对比">
  <line class="axis" x1="35" y1="150" x2="575" y2="150" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="300" y1="275" x2="300" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M36,194 C100,205 180,215 240,195 C270,185 292,165 300,150 C308,135 330,115 360,105 C420,85 500,95 564,106"></path>
  <line class="curve-b" x1="40" y1="303" x2="560" y2="-3"></line>
  <path class="curve-s" d="M40,156 C100,190 180,210 240,195 C280,183 296,160 300,150 C304,140 320,117 360,90 C420,75 500,110 560,144"></path>
  <path class="curve-c" d="M40,150 C100,200 180,215 240,196 C270,185 292,166 300,150 C308,134 330,112 360,100 C420,86 500,100 560,110"></path>
  <text class="lbl-s" x="500" y="86">sin x</text>
  <text class="lbl-s" x="470" y="30">T₁</text>
  <text class="lbl-s" x="400" y="68">T₃</text>
  <text class="lbl-s" x="390" y="120">T₅</text>
  <circle class="dot" cx="300" cy="150" r="4"></circle>
  <text class="lbl-math" x="558" y="172">x</text>
  <text class="lbl-math" x="312" y="44">y</text>
  <text class="lbl-s" x="272" y="172">O</text>
</svg>
<figcaption>在原点附近，阶数越高越贴近 $\sin x$；离原点越远，低阶多项式越跑偏。</figcaption>
</figure>

<h3>五个必背展开（$x\to0$）</h3>
<div class="formula-card">
$$\begin{aligned}
e^x&=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+o(x^3)\\
\sin x&=x-\frac{x^3}{3!}+\frac{x^5}{5!}+o(x^5)\\
\cos x&=1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^4)\\
\ln(1+x)&=x-\frac{x^2}{2}+\frac{x^3}{3}+o(x^3)\\
(1+x)^\alpha&=1+\alpha x+\frac{\alpha(\alpha-1)}{2}x^2+o(x^2)
\end{aligned}$$
</div>
<p>还有 $\frac{1}{1-x}=1+x+x^2+o(x^2)$，等比级数求和就能得到。</p>

<h3>余项：皮亚诺与拉格朗日</h3>
<p>求极限用皮亚诺余项 $o((x-x_0)^n)$ 就够了；估计误差用拉格朗日余项：</p>
<div class="formula-card">
$$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$
</div>
<p>其中 $\xi$ 在 $x_0$ 与 $x$ 之间。</p>

<h3>用泰勒求极限</h3>
<p>原则：<strong>展开到分母的最高阶为止</strong>；分子分母都展开到同一阶，低阶项会自然抵消。</p>
<p>例：$\displaystyle\lim_{x\to0}\frac{\cos x-1+\frac{x^2}{2}}{x^4}$。</p>
<ol class="steps">
<li>$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$。</li>
<li>分子 $=\frac{x^4}{24}+o(x^4)$。</li>
<li>除以 $x^4$，极限 $\boxed{\frac{1}{24}}$。</li>
</ol>

<h3>近似计算</h3>
<p>取前几项就能估函数值。例：$e\approx1+1+\frac{1}{2}+\frac{1}{6}+\frac{1}{24}=2.7083$，真值约 $2.71828$，误差不到 $0.01$。</p>
<p>$\sin 0.1\approx0.1-\frac{0.001}{6}=0.099833$，和计算器结果一致到六位。</p>

<h3>易错点</h3>
<ul>
<li>展开阶数不够，分母是 $x^4$ 却只展到 $x^2$，会得到错误答案 0。</li>
<li>加减中不要用等价无穷小代替泰勒，泰勒能保留高阶项。</li>
<li>$o(x^n)$ 的运算：$o(x^2)+o(x^3)=o(x^2)$，取低阶。</li>
<li>不同函数要展开到同一阶再比较。</li>
</ul>

<details class="qa"><summary>自测：$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}=?$</summary>
<div class="qa-body"><p>$e^x=1+x+\frac{x^2}{2}+o(x^2)$，所以分子 $=\frac{x^2}{2}+o(x^2)$。</p>
<p>极限 $=\boxed{\frac{1}{2}}$。</p></div></details>
`
},
{
  id: 13, tier: 2, chapter: '第 5 章', title: '反常积分',
  hook: '先算到边界，再取极限；收敛才敢写数。',
  minutes: 6,
  tags: ['无穷限', '瑕积分', 'p-积分'],
  body: String.raw`
<p class="lead">反常积分和普通定积分只差一个“取极限”的动作。判断敛散性时，先认 $p$-积分，再用比较判别。</p>

<div class="callout"><span class="co-label">一句话</span><p>无穷限或瑕点，都不能直接代上下限。先把边界换成变量 $t$，算定积分，再令 $t\to\infty$ 或 $t\to0^+$；极限存在才叫收敛。</p></div>

<h3>尾巴面积收不收敛</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="1 除以 x 平方的尾部面积">
  <line class="axis" x1="120" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="140" y1="280" x2="140" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="fill-a" d="M340,238 C420,246 500,248 560,249 L560,250 L340,250 Z"></path>
  <path class="curve" d="M145,80 C180,190 260,225 340,238 C420,246 500,248 560,249"></path>
  <line class="guide" x1="340" y1="238" x2="340" y2="250"></line>
  <text class="lbl-s" x="332" y="270">3</text>
  <text class="lbl-s" x="450" y="232">面积有限</text>
  <text class="lbl-s" x="250" y="95">y = 1/x²</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="152" y="44">y</text>
</svg>
<figcaption>$\int_3^\infty\frac{1}{x^2}dx=\frac{1}{3}$。曲线虽然无限延伸，尾巴围出的面积却是有限的。</figcaption>
</figure>

<h3>两类反常积分</h3>
<h4>无穷限</h4>
<div class="formula-card">
$$\int_a^{+\infty}f(x)dx=\lim_{t\to+\infty}\int_a^t f(x)dx$$
</div>
<p>$\int_{-\infty}^{+\infty}$ 要拆成两段，<strong>两段都收敛</strong>才算收敛，否则发散。</p>

<h4>瑕积分（被积函数无界）</h4>
<p>瑕点 $c$ 在区间内，要拆成 $\int_a^c+\int_c^b$，两边都收敛才收敛。瑕点在端点时只取一侧极限。</p>

<h3>$p$-积分（必须记住）</h3>
<div class="table-wrap"><table>
<tr><th>积分</th><th>收敛条件</th><th>发散条件</th></tr>
<tr><td>$\int_1^{+\infty}\frac{dx}{x^p}$</td><td>$p>1$</td><td>$p\le1$</td></tr>
<tr><td>$\int_0^1\frac{dx}{x^p}$</td><td>$p<1$</td><td>$p\ge1$</td></tr>
</table></div>
<p>记忆：无穷远处要“衰减得够快”，$p>1$；瑕点附近要“发散得够慢”，$p<1$。</p>

<h3>算几个典型</h3>
<ul>
<li>$\int_1^{+\infty}\frac{1}{x^2}dx=\left[-\frac{1}{x}\right]_1^{+\infty}=1$，收敛。</li>
<li>$\int_1^{+\infty}\frac{1}{x}dx=\ln t\to+\infty$，发散。</li>
<li>$\int_0^1\frac{1}{\sqrt{x}}dx=2\sqrt{x}\big|_0^1=2$，收敛。</li>
<li>$\int_0^{+\infty}e^{-x}dx=1$，收敛。</li>
</ul>

<h3>比较判别</h3>
<p>若 $0\le f(x)\le g(x)$：$\int g$ 收敛则 $\int f$ 收敛；$\int f$ 发散则 $\int g$ 发散。</p>
<p>极限形式：$\lim\frac{f(x)}{g(x)}=c$，$0<c<+\infty$，则两者同敛散。做题时拿 $p$-积分当“尺子”去比。</p>

<div class="callout tip"><span class="co-label">了解</span><p>$\Gamma$ 函数：$\Gamma(n)=\int_0^{+\infty}x^{n-1}e^{-x}dx$，对正整数 $\Gamma(n)=(n-1)!$，$\Gamma(\frac12)=\sqrt{\pi}$。</p></div>

<h3>易错点</h3>
<ul>
<li>直接代上下限，没取极限；无穷代进去不是数。</li>
<li>上下限都反常或中间有瑕点，忘了拆成两段分别判断。</li>
<li>只有一段收敛就写“收敛”，必须所有段都收敛。</li>
<li>比较判别要求非负，被积函数变号时不能直接用。</li>
</ul>

<details class="qa"><summary>自测：$\displaystyle\int_1^{+\infty}\frac{dx}{x^{1.5}}$ 收敛还是发散？</summary>
<div class="qa-body"><p>这是 $p=1.5>1$ 的 $p$-积分，<strong>收敛</strong>。</p>
<p>具体值：$\int_1^{+\infty}x^{-1.5}dx=\left[-2x^{-0.5}\right]_1^{+\infty}=2$。</p></div></details>
`
}
]);
