/* 第一梯队 · 必考核心 · 8 课 */
window.LESSONS = (window.LESSONS || []).concat([
{
  id: 1, tier: 1, chapter: '第 1 章', title: '极限的计算',
  hook: '先代入，再化简；0/0 才轮到洛必达和泰勒。',
  minutes: 6,
  tags: ['等价无穷小', '洛必达', '幂指型'],
  body: String.raw`
<p class="lead">极限是期末第一道大题，但套路比想象中固定：<strong>先代入，再化简，最后才上洛必达或泰勒</strong>。真正要背熟的，是那张等价无穷小表。</p>

<div class="callout"><span class="co-label">一句话</span><p>把 $x$ 代进去，能算出确定的数就直接写答案；代出 $\frac{0}{0}$、$\frac{\infty}{\infty}$、$\infty-\infty$ 这类<em>未定式</em>，才需要变形。</p></div>

<h3>图上看一眼</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="y 等于 sin x 除以 x 的图像，在 x 等于 0 处趋向 1">
  <line class="guide" x1="40" y1="95" x2="560" y2="95"></line>
  <line class="axis" x1="40" y1="245" x2="575" y2="245" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="300" y1="275" x2="300" y2="35" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M60,253 C120,250 170,225 210,205 C245,187 270,150 288,104"></path>
  <path class="curve" d="M312,104 C330,150 355,187 390,205 C430,225 480,250 540,253"></path>
  <circle class="dot-hollow" cx="300" cy="95" r="4.5"></circle>
  <text class="lbl-s" x="585" y="88" text-anchor="end">y = 1</text>
  <text class="lbl-math" x="558" y="268">x</text>
  <text class="lbl-math" x="314" y="48">y</text>
  <text class="lbl-s" x="286" y="264">O</text>
</svg>
<figcaption>$y=\frac{\sin x}{x}$ 在 $x=0$ 处没有定义，但两侧都趋向 1。极限看的是“趋近”，不是“到达”。</figcaption>
</figure>

<h3>四步决策</h3>
<ol class="steps">
<li><strong>直接代入。</strong> 得到确定的数就结束；分母为 0、无穷减无穷等，进入下一步。</li>
<li><strong>化简。</strong> 因式分解约分、有理化、提公因式；<strong>乘除因子</strong>可以用等价无穷小替换。</li>
<li><strong>洛必达。</strong> 只对 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$ 用；求一次导再代，仍是未定式可以再用一次。</li>
<li><strong>泰勒 / 等价无穷小。</strong> $x\to0$ 且含 $\sin x$、$e^x$、$\ln(1+x)$ 时，展开到和分母同阶最稳。</li>
</ol>

<div class="callout warn"><span class="co-label">易错</span><p>等价无穷小只能在<strong>乘除</strong>里替换。加减中直接换会丢精度：$x-\sin x$ 不能换成 $x-x=0$，它其实和 $\frac{x^3}{6}$ 同阶。</p></div>

<h3>必须背的表（$x\to0$）</h3>
<div class="table-wrap"><table>
<tr><th>函数</th><th>等价于</th><th>函数</th><th>等价于</th></tr>
<tr><td>$\sin x$</td><td>$x$</td><td>$1-\cos x$</td><td>$\frac{x^2}{2}$</td></tr>
<tr><td>$\tan x$</td><td>$x$</td><td>$\ln(1+x)$</td><td>$x$</td></tr>
<tr><td>$\arcsin x$</td><td>$x$</td><td>$e^x-1$</td><td>$x$</td></tr>
<tr><td>$\arctan x$</td><td>$x$</td><td>$(1+x)^\alpha-1$</td><td>$\alpha x$</td></tr>
</table></div>

<div class="formula-card"><span class="fc-label">两个重要极限</span>
$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e$$
</div>

<p>幂指型 $u^v$ 一律改写成 $e^{v\ln u}$ 再算。这个写法慢一点，但几乎不会错。</p>

<h3>跟着做一道</h3>
<p>求 $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$。</p>
<ol class="steps">
<li>代入得 $\frac{1-1-0}{0}=\frac{0}{0}$，是未定式。</li>
<li>用泰勒：$e^x=1+x+\frac{x^2}{2}+o(x^2)$。</li>
<li>分子变成 $\frac{x^2}{2}+o(x^2)$，除以 $x^2$ 得 $\frac{1}{2}+o(1)$。</li>
<li>所以极限是 $\boxed{\frac{1}{2}}$。</li>
</ol>
<p>同一题用洛必达两次也可以：第一次得 $\frac{e^x-1}{2x}$，第二次得 $\frac{e^x}{2}\to\frac{1}{2}$。考场上哪种顺手用哪种。</p>

<h3>再记三个坑</h3>
<ul>
<li>洛必达前不检查类型，$\frac{1}{0}$ 也去求导——直接错。</li>
<li>$\lim_{x\to\infty}(1+\frac{1}{x})^x=e$ 里，底数和指数的 $x$ 要“配对”。换成 $(1+\frac{2}{x})^x$，先凑成 $[(1+\frac{2}{x})^{x/2}]^2$，结果是 $e^2$。</li>
<li>$\infty-\infty$ 先通分或有理化，不要直接洛必达。</li>
</ul>

<details class="qa"><summary>自测：$\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}=?$</summary>
<div class="qa-body"><p>先变形：$\tan x-\sin x=\sin x\left(\frac{1}{\cos x}-1\right)=\sin x\cdot\frac{1-\cos x}{\cos x}$。</p>
<p>现在是乘除结构，可以替换：$\sin x\sim x$，$1-\cos x\sim\frac{x^2}{2}$，$\cos x\to1$。</p>
<p>原式 $\sim \frac{x\cdot x^2/2}{x^3}=\frac{1}{2}$，答案 $\boxed{\frac{1}{2}}$。</p></div></details>
`
},
{
  id: 2, tier: 1, chapter: '第 2 章', title: '导数与微分的计算',
  hook: '先认清结构：和差、乘积、商，还是复合？再一层层剥。',
  minutes: 6,
  tags: ['链式法则', '隐函数', '参数方程'],
  body: String.raw`
<p class="lead">求导题很少考“不会”，多数错在<strong>漏乘内层导数</strong>或<strong>没认出隐函数</strong>。做题前先问一句：这个函数是怎么拼起来的？</p>

<div class="callout"><span class="co-label">一句话</span><p>基本公式背熟，复合函数从外到内一层层乘，隐函数把 $y$ 当成 $x$ 的函数，参数方程就用 $\frac{dy/dt}{dx/dt}$。</p></div>

<h3>导数就是切线斜率</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="曲线在一点处的割线和切线">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="100" y1="280" x2="100" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M100,250 C180,248 220,228 250,190 C295,148 340,78 410,28"></path>
  <line class="curve-b" x1="250" y1="190" x2="320" y2="120"></line>
  <line class="curve-c" x1="150" y1="275" x2="420" y2="45"></line>
  <line class="guide" x1="250" y1="190" x2="320" y2="190"></line>
  <line class="guide" x1="320" y1="190" x2="320" y2="120"></line>
  <circle class="dot" cx="250" cy="190" r="4.5"></circle>
  <circle class="dot-hollow" cx="320" cy="120" r="4.5"></circle>
  <text class="lbl" x="255" y="182">P</text>
  <text class="lbl" x="326" y="114">Q</text>
  <text class="lbl-s" x="274" y="208">Δx</text>
  <text class="lbl-s" x="328" y="160">Δy</text>
  <text class="lbl-s" x="372" y="70">切线</text>
  <text class="lbl-s" x="292" y="146">割线</text>
  <text class="lbl-math" x="560" y="270">x</text>
  <text class="lbl-math" x="112" y="44">y</text>
</svg>
<figcaption>割线斜率 $\frac{\Delta y}{\Delta x}$ 在 $Q\to P$ 时趋近切线斜率，这就是导数。</figcaption>
</figure>

<h3>基本表（必须熟）</h3>
<div class="table-wrap"><table>
<tr><th>函数</th><th>导数</th><th>函数</th><th>导数</th></tr>
<tr><td>$x^\alpha$</td><td>$\alpha x^{\alpha-1}$</td><td>$e^x$</td><td>$e^x$</td></tr>
<tr><td>$\sin x$</td><td>$\cos x$</td><td>$a^x$</td><td>$a^x\ln a$</td></tr>
<tr><td>$\cos x$</td><td>$-\sin x$</td><td>$\ln x$</td><td>$\frac{1}{x}$</td></tr>
<tr><td>$\tan x$</td><td>$\sec^2 x$</td><td>$\arcsin x$</td><td>$\frac{1}{\sqrt{1-x^2}}$</td></tr>
<tr><td>$\cot x$</td><td>$-\csc^2 x$</td><td>$\arctan x$</td><td>$\frac{1}{1+x^2}$</td></tr>
</table></div>

<div class="formula-card"><span class="fc-label">链式法则</span>
$$[f(g(x))]'=f'(g(x))\cdot g'(x)$$
</div>
<p>例：$(\sin 2x)'=2\cos 2x$；$(e^{x^2})'=2xe^{x^2}$；$(\ln\cos x)'=-\tan x$。每次求导都问：<strong>内层是谁，它的导数乘了吗？</strong></p>

<h3>三种常考结构</h3>
<h4>隐函数：$F(x,y)=0$</h4>
<p>两边同时对 $x$ 求导，遇到 $y$ 就用链式法则乘 $y'$，再解出 $y'$。</p>
<p>例：$x^2+y^2=1$，求导得 $2x+2yy'=0$，所以 $y'=-\frac{x}{y}$。</p>

<h4>参数方程</h4>
<div class="formula-card">
$$\frac{dy}{dx}=\frac{\psi'(t)}{\varphi'(t)},\qquad \frac{d^2y}{dx^2}=\frac{1}{\varphi'(t)}\cdot\frac{d}{dt}\left(\frac{\psi'(t)}{\varphi'(t)}\right)$$
</div>
<p>例：$x=t^2,\ y=t^3$，则 $\frac{dy}{dx}=\frac{3t^2}{2t}=\frac{3t}{2}$；再对 $t$ 求导得 $\frac{3}{2}$，除以 $x'(t)=2t$，所以 $\frac{d^2y}{dx^2}=\frac{3}{4t}$。</p>

<h4>幂指函数 / 连乘连除：取对数</h4>
<p>$y=x^x$：两边取对数 $\ln y=x\ln x$，求导得 $\frac{y'}{y}=\ln x+1$，所以 $y'=x^x(\ln x+1)$。</p>

<h3>跟着做一道</h3>
<p>求 $y=\ln\left(x+\sqrt{x^2+1}\right)$ 的导数。</p>
<ol class="steps">
<li>内层 $u=x+\sqrt{x^2+1}$，它的导数是 $1+\frac{x}{\sqrt{x^2+1}}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}$。</li>
<li>外层是 $\ln u$，导数 $\frac{1}{u}$。</li>
<li>相乘：$\frac{1}{x+\sqrt{x^2+1}}\cdot\frac{x+\sqrt{x^2+1}}{\sqrt{x^2+1}}=\boxed{\frac{1}{\sqrt{x^2+1}}}$。</li>
</ol>

<h3>易错点</h3>
<ul>
<li>复合函数漏乘内层导数，尤其是 $\sin 2x$、$e^{3x}$、$\ln(1+x^2)$。</li>
<li>参数方程的二阶导<strong>不是</strong> $\frac{\psi''(t)}{\varphi''(t)}$，要按上面的公式再除一次 $\varphi'(t)$。</li>
<li>隐函数求导结果里出现 $y$ 是正常的，不用急着换成 $x$。</li>
<li>微分 $dy=f'(x)\,dx$，别和导数 $f'(x)$ 混为一谈。</li>
</ul>

<details class="qa"><summary>自测：$x=t^2,\ y=t^3$，求 $\frac{dy}{dx}$ 与 $\frac{d^2y}{dx^2}$。</summary>
<div class="qa-body"><p>$\frac{dy}{dx}=\frac{3t^2}{2t}=\frac{3t}{2}$。</p>
<p>再对 $t$ 求导：$\frac{d}{dt}\left(\frac{3t}{2}\right)=\frac{3}{2}$，除以 $\frac{dx}{dt}=2t$，得 $\frac{d^2y}{dx^2}=\frac{3}{4t}$。</p></div></details>
`
},
{
  id: 3, tier: 1, chapter: '第 4 章', title: '不定积分',
  hook: '积分是求导的逆运算：先背表，再学两个换元和一个分部。',
  minutes: 7,
  tags: ['凑微分', '换元', '分部积分'],
  body: String.raw`
<p class="lead">不定积分看着花样多，其实只有三招：<strong>凑微分（第一类换元）、换元（第二类）、分部积分</strong>。剩下的都是它们的组合。</p>

<div class="callout"><span class="co-label">一句话</span><p>先看能不能凑成 $\int f(u)\,du$；凑不动就换元去掉根号；两类函数相乘就分部。最后别忘了 $+C$。</p></div>

<h3>不定积分是一族曲线</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="三条形状相同、上下平移的积分曲线">
  <line class="axis" x1="50" y1="270" x2="575" y2="270" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="80" y1="290" x2="80" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M100,170 C190,80 270,60 350,100 C420,135 470,155 540,160"></path>
  <path class="curve-b" d="M100,205 C190,115 270,95 350,135 C420,170 470,190 540,195"></path>
  <path class="curve-c" d="M100,240 C190,150 270,130 350,170 C420,205 470,225 540,230"></path>
  <text class="lbl-s" x="468" y="112">F(x)+C₁</text>
  <text class="lbl-s" x="468" y="148">F(x)+C₂</text>
  <text class="lbl-s" x="468" y="184">F(x)+C₃</text>
  <text class="lbl-math" x="558" y="290">x</text>
  <text class="lbl-math" x="92" y="44">y</text>
</svg>
<figcaption>原函数不唯一：上下平移任意常数 $C$，导数都一样。所以不定积分必须写 $+C$。</figcaption>
</figure>

<h3>基本积分表</h3>
<div class="table-wrap"><table>
<tr><th>积分</th><th>结果</th><th>积分</th><th>结果</th></tr>
<tr><td>$\int x^\alpha dx$</td><td>$\frac{x^{\alpha+1}}{\alpha+1}+C$</td><td>$\int e^x dx$</td><td>$e^x+C$</td></tr>
<tr><td>$\int \frac{1}{x}dx$</td><td>$\ln|x|+C$</td><td>$\int a^x dx$</td><td>$\frac{a^x}{\ln a}+C$</td></tr>
<tr><td>$\int \sin x\,dx$</td><td>$-\cos x+C$</td><td>$\int \cos x\,dx$</td><td>$\sin x+C$</td></tr>
<tr><td>$\int \sec^2 x\,dx$</td><td>$\tan x+C$</td><td>$\int \frac{dx}{1+x^2}$</td><td>$\arctan x+C$</td></tr>
<tr><td>$\int \tan x\,dx$</td><td>$-\ln|\cos x|+C$</td><td>$\int \frac{dx}{\sqrt{1-x^2}}$</td><td>$\arcsin x+C$</td></tr>
</table></div>

<h3>第一类换元：凑微分</h3>
<div class="formula-card"><span class="fc-label">核心</span>
$$\int f(\varphi(x))\,\varphi'(x)\,dx=\int f(u)\,du$$
</div>
<p>例：$\int x e^{x^2}dx$。因为 $(x^2)'=2x$，所以 $x\,dx=\frac{1}{2}d(x^2)$，原式 $=\frac{1}{2}\int e^{u}du=\boxed{\frac{1}{2}e^{x^2}+C}$。</p>
<p>常用凑法：$x\,dx=\frac{1}{2}d(x^2)$，$\frac{dx}{x}=d(\ln x)$，$\cos x\,dx=d(\sin x)$，$\frac{dx}{\sqrt{x}}=2d(\sqrt{x})$。</p>

<h3>第二类换元：去掉根号</h3>
<div class="table-wrap"><table>
<tr><th>遇到</th><th>令</th><th>用的恒等式</th></tr>
<tr><td>$\sqrt{a^2-x^2}$</td><td>$x=a\sin t$</td><td>$1-\sin^2t=\cos^2t$</td></tr>
<tr><td>$\sqrt{a^2+x^2}$</td><td>$x=a\tan t$</td><td>$1+\tan^2t=\sec^2t$</td></tr>
<tr><td>$\sqrt{x^2-a^2}$</td><td>$x=a\sec t$</td><td>$\sec^2t-1=\tan^2t$</td></tr>
</table></div>
<p>例：$\int\sqrt{1-x^2}\,dx$，令 $x=\sin t$，得 $\int\cos^2t\,dt=\frac{t}{2}+\frac{\sin 2t}{4}+C$，回代 $t=\arcsin x$，结果 $\frac{1}{2}\arcsin x+\frac{1}{2}x\sqrt{1-x^2}+C$。</p>

<h3>分部积分：两类函数相乘</h3>
<div class="formula-card"><span class="fc-label">分部积分</span>
$$\int u\,dv=uv-\int v\,du$$
</div>
<p>“反、对、幂、三、指”指反三角、对数、幂函数、三角、指数，<strong>排在前面的优先当 $u$</strong>（因为它求导后会变简单）。</p>
<p>例：$\int xe^x dx$，取 $u=x,\ dv=e^x dx$，得 $xe^x-\int e^x dx=(x-1)e^x+C$。</p>
<p>例：$\int\ln x\,dx$，取 $u=\ln x,\ dv=dx$，得 $x\ln x-\int 1\,dx=x\ln x-x+C$。</p>

<h3>易错点</h3>
<ul>
<li>忘写 $+C$——填空题直接扣分。</li>
<li>凑微分时系数没配平，例如 $\int e^{2x}dx=\frac{1}{2}e^{2x}+C$，不是 $e^{2x}+C$。</li>
<li>三角代换算完忘了把 $t$ 换回 $x$。</li>
<li>$\int\frac{1}{x}dx=\ln|x|+C$，绝对值不能省。</li>
</ul>

<details class="qa"><summary>自测：$\int x\cos x\,dx=?$</summary>
<div class="qa-body"><p>分部：取 $u=x,\ dv=\cos x\,dx$，则 $du=dx,\ v=\sin x$。</p>
<p>$\int x\cos x\,dx=x\sin x-\int\sin x\,dx=x\sin x+\cos x+C$。</p></div></details>
`
},
{
  id: 4, tier: 1, chapter: '第 5 章', title: '定积分的计算',
  hook: '先找原函数再代上下限；换元时，上下限也要跟着换。',
  minutes: 6,
  tags: ['牛顿-莱布尼茨', '换元换限', '变上限积分'],
  body: String.raw`
<p class="lead">定积分和不定积分只差一步：<strong>算出原函数，代入上下限相减</strong>。真正的高频考点是“换元必换限”和“变上限积分求导”。</p>

<div class="callout"><span class="co-label">一句话</span><p>$\int_a^b f(x)dx=F(b)-F(a)$。换元时把 $x$ 的上下限换成新变量 $t$ 的上下限，换完就不用再回代。</p></div>

<h3>面积就是定积分</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="曲线下方从 a 到 b 的曲边梯形面积">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="90" y1="280" x2="90" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="fill-a" d="M80,210 C160,90 250,70 320,110 C390,150 450,190 540,200 L540,250 L80,250 Z"></path>
  <path class="curve" d="M80,210 C160,90 250,70 320,110 C390,150 450,190 540,200"></path>
  <line class="guide" x1="150" y1="250" x2="150" y2="132"></line>
  <line class="guide" x1="480" y1="250" x2="480" y2="193"></line>
  <text class="lbl-math" x="144" y="272">a</text>
  <text class="lbl-math" x="474" y="272">b</text>
  <text class="lbl" x="300" y="170">S</text>
  <text class="lbl-math" x="560" y="270">x</text>
  <text class="lbl-math" x="102" y="44">y</text>
</svg>
<figcaption>曲边梯形的面积 $S=\int_a^b f(x)dx$，牛顿-莱布尼茨公式把面积计算变成了找原函数。</figcaption>
</figure>

<div class="formula-card"><span class="fc-label">牛顿-莱布尼茨公式</span>
$$\int_a^b f(x)\,dx=F(b)-F(a)$$
</div>

<h3>三个高频动作</h3>
<h4>换元换限</h4>
<p>例：$\int_0^1 x\sqrt{1-x^2}\,dx$。令 $u=1-x^2$，则 $du=-2x\,dx$。上下限：$x=0\Rightarrow u=1$，$x=1\Rightarrow u=0$。</p>
<p>原式 $=\frac{1}{2}\int_0^1 \sqrt{u}\,du=\frac{1}{2}\cdot\frac{2}{3}=\boxed{\frac{1}{3}}$。注意积分方向反了会多一个负号，这里已经用负号换回来了。</p>

<h4>变上限积分求导</h4>
<div class="formula-card">
$$\frac{d}{dx}\int_a^{\varphi(x)} f(t)\,dt=f(\varphi(x))\,\varphi'(x)$$
</div>
<p>例：$F(x)=\int_0^{x^2}\sin t\,dt$，则 $F'(x)=\sin(x^2)\cdot 2x=2x\sin(x^2)$。<strong>上限是复合函数时，别忘了乘内层导数。</strong></p>

<h4>对称区间看奇偶</h4>
<p>$\int_{-a}^{a}f(x)dx=0$（$f$ 为奇函数）；$\int_{-a}^{a}f(x)dx=2\int_0^a f(x)dx$（$f$ 为偶函数）。</p>
<p>例：$\int_{-1}^{1}x^3\cos x\,dx=0$，因为 $x^3\cos x$ 是奇函数，不用算。</p>

<div class="formula-card"><span class="fc-label">点火公式（Wallis，常考填空）</span>
$$\begin{aligned}
\int_0^{\frac{\pi}{2}}\sin^n x\,dx&=\int_0^{\frac{\pi}{2}}\cos^n x\,dx\\
&=\begin{cases}
\frac{(n-1)!!}{n!!}\cdot\frac{\pi}{2}, & n \text{ 为偶数}\\[4pt]
\frac{(n-1)!!}{n!!}, & n \text{ 为奇数}
\end{cases}
\end{aligned}$$
</div>

<h3>易错点</h3>
<ul>
<li>换元不换限——算出来的数一定不对。</li>
<li>偶函数在对称区间只乘 2，别把上下限又写成 $0$ 到 $2a$。</li>
<li>变上限积分里上限是 $x^2$、$\sin x$ 时，漏乘内层导数。</li>
<li>定积分的结果是数，不是函数；带 $C$ 直接错。</li>
</ul>

<details class="qa"><summary>自测：$\displaystyle\int_0^{\pi/2}\sin^2 x\,dx=?$</summary>
<div class="qa-body"><p>用点火公式，$n=2$ 是偶数：$\frac{1!!}{2!!}\cdot\frac{\pi}{2}=\frac{1}{2}\cdot\frac{\pi}{2}=\boxed{\frac{\pi}{4}}$。</p>
<p>也可以用 $\sin^2x=\frac{1-\cos2x}{2}$ 积出来，结果一样。</p></div></details>
`
},
{
  id: 5, tier: 1, chapter: '第 5 章', title: '定积分的几何应用',
  hook: '所有应用都是微元法：切一小条，写面积或体积，再积分。',
  minutes: 7,
  tags: ['面积', '旋转体体积', '极坐标'],
  body: String.raw`
<p class="lead">这一块通常是一道大题，但模型很固定：<strong>面积 = 上减下</strong>，<strong>旋转体 = 圆盘或柱壳</strong>。画图、找交点、写积分，三步走。</p>

<div class="callout"><span class="co-label">一句话</span><p>先画图，再判断“谁在上面、谁在下面”或“绕哪根轴转”，最后套公式。图形画对了，式子就成功一半。</p></div>

<h3>面积：上减下</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="直线 y=x 与抛物线 y=x 平方围成的面积">
  <line class="axis" x1="60" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="90" y1="280" x2="90" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="fill-a" d="M90,250 C200,240 300,200 380,130 C430,85 455,55 470,40 L470,40 L90,250 Z"></path>
  <line class="curve" x1="90" y1="250" x2="470" y2="40"></line>
  <path class="curve-b" d="M90,250 C200,240 300,200 380,130 C430,85 455,55 470,40"></path>
  <circle class="dot" cx="470" cy="40" r="4"></circle>
  <text class="lbl-s" x="420" y="72">y=x</text>
  <text class="lbl-s" x="300" y="160">y=x²</text>
  <text class="lbl-s" x="452" y="34">交点 (1,1)</text>
  <text class="lbl-math" x="560" y="270">x</text>
  <text class="lbl-math" x="102" y="44">y</text>
</svg>
<figcaption>$y=x$ 与 $y=x^2$ 在 $[0,1]$ 上围成的面积：上减下，$\int_0^1(x-x^2)dx=\frac{1}{6}$。</figcaption>
</figure>

<div class="formula-card"><span class="fc-label">直角坐标面积</span>
$$A=\int_a^b\big[f(x)-g(x)\big]\,dx$$
</div>
<p>其中 $f$ 在上、$g$ 在下。</p>
<p>做题顺序：① 联立求交点定上下限；② 判断上下；③ 积分。交点求错，整题白做。</p>

<div class="formula-card"><span class="fc-label">极坐标面积</span>
$$A=\frac{1}{2}\int_\alpha^\beta r^2(\theta)\,d\theta$$
</div>
<p>例：$r=a$ 是半径 $a$ 的圆，$A=\frac{1}{2}\int_0^{2\pi}a^2d\theta=\pi a^2$。极坐标别漏 $\frac{1}{2}$ 和 $r^2$。</p>

<h3>旋转体体积：认准绕哪根轴</h3>
<figure class="fig">
<svg viewBox="0 0 600 360" role="img" aria-label="曲线绕 x 轴旋转形成的旋转体">
  <line class="axis" x1="50" y1="200" x2="575" y2="200" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="100" y1="345" x2="100" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="fill-a" d="M110,200 C200,120 320,85 430,70 C480,64 520,62 545,62 L545,200 L110,200 Z"></path>
  <path class="curve" d="M110,200 C200,120 320,85 430,70 C480,64 520,62 545,62"></path>
  <path class="curve-b" d="M110,200 C200,280 320,315 430,330 C480,336 520,338 545,338"></path>
  <ellipse class="guide" cx="545" cy="200" rx="12" ry="138"></ellipse>
  <text class="lbl-s" x="360" y="150">旋转体</text>
  <text class="lbl-s" x="470" y="190">绕 x 轴</text>
  <text class="lbl-math" x="558" y="222">x</text>
  <text class="lbl-math" x="112" y="44">y</text>
</svg>
<figcaption>曲线绕 $x$ 轴转一圈，每个截面是圆，半径就是 $|y|$，所以 $V=\pi\int_a^b y^2dx$。</figcaption>
</figure>

<div class="table-wrap"><table>
<tr><th>情形</th><th>公式</th><th>记忆</th></tr>
<tr><td>绕 $x$ 轴</td><td>$V=\pi\int_a^b y^2\,dx$</td><td>圆盘：$\pi r^2$ 沿 $x$ 累加</td></tr>
<tr><td>绕 $y$ 轴（柱壳）</td><td>$V=2\pi\int_a^b x\,|y|\,dx$</td><td>展开成薄片：周长 $2\pi x$</td></tr>
<tr><td>两曲线之间绕 $x$ 轴</td><td>$V=\pi\int_a^b(y_{\text{上}}^2-y_{\text{下}}^2)\,dx$</td><td>大圆减小圆</td></tr>
</table></div>

<p>例：$y=\sqrt{x}$ 在 $[0,1]$ 上绕 $x$ 轴，$V=\pi\int_0^1 x\,dx=\frac{\pi}{2}$。</p>
<p>例：$y=x^2$ 与 $y=x$ 围成的图形绕 $x$ 轴，$V=\pi\int_0^1(x^2-x^4)dx=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$。</p>

<h3>弧长与侧面积（了解）</h3>
<div class="formula-card">
$$s=\int_a^b\sqrt{1+y'^2}\,dx$$
$$S=2\pi\int_a^b|y|\sqrt{1+y'^2}\,dx$$
</div>
<p>参数方程：$s=\int_\alpha^\beta\sqrt{x'^2+y'^2}\,dt$；极坐标：$s=\int_\alpha^\beta\sqrt{r^2+r'^2}\,d\theta$。考得少，记住“根号里 $1+y'^2$”即可。</p>

<h3>易错点</h3>
<ul>
<li>不画图直接列式，上下曲线搞反，结果差一个负号。</li>
<li>交点没求就写上下限，或者漏掉多个交点分段。</li>
<li>绕 $y$ 轴时用圆盘公式 $\pi\int x^2dy$ 却忘了把 $x$ 写成 $y$ 的函数。</li>
<li>极坐标面积漏 $\frac{1}{2}$。</li>
</ul>

<details class="qa"><summary>自测：$y=\sin x$ 在 $[0,\pi]$ 上与 $x$ 轴围成的图形，面积和绕 $x$ 轴体积各是多少？</summary>
<div class="qa-body"><p>面积：$\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=1-(-1)=2$。</p>
<p>体积：$V=\pi\int_0^\pi\sin^2x\,dx=\pi\cdot\frac{\pi}{2}=\frac{\pi^2}{2}$。</p></div></details>
`
},
{
  id: 6, tier: 1, chapter: '第 3 章', title: '导数的应用',
  hook: '一阶导管升降，二阶导管凹凸；列表就能画图。',
  minutes: 6,
  tags: ['单调性', '极值', '渐近线'],
  body: String.raw`
<p class="lead">导数应用是“用符号判断形状”：$f'$ 的正负决定升降，$f''$ 的正负决定凹凸。会列表，题就做完了一半。</p>

<div class="callout"><span class="co-label">一句话</span><p>求导 → 找驻点和不可导点 → 列表看符号 → 读出单调区间、极值、凹凸区间和拐点。</p></div>

<h3>一条曲线看懂</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="三次函数的极大值、极小值和拐点">
  <line class="axis" x1="60" y1="150" x2="575" y2="150" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="300" y1="280" x2="300" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M100,250 C150,120 200,52 250,55 C285,58 300,110 300,150 C300,190 315,242 350,245 C400,250 450,60 500,50"></path>
  <circle class="dot" cx="250" cy="55" r="4.5"></circle>
  <circle class="dot" cx="350" cy="245" r="4.5"></circle>
  <circle class="dot-hollow" cx="300" cy="150" r="4.5"></circle>
  <text class="lbl-s" x="210" y="42">极大值</text>
  <text class="lbl-s" x="360" y="268">极小值</text>
  <text class="lbl-s" x="312" y="140">拐点</text>
  <text class="lbl-s" x="150" y="112">增</text>
  <text class="lbl-s" x="300" y="205">减</text>
  <text class="lbl-s" x="450" y="110">增</text>
  <text class="lbl-math" x="558" y="172">x</text>
  <text class="lbl-math" x="312" y="44">y</text>
</svg>
<figcaption>$f'$ 由正变负处是极大值，由负变正处是极小值；$f''$ 变号处是拐点。</figcaption>
</figure>

<h3>极值三步</h3>
<ol class="steps">
<li>求 $f'(x)$，解 $f'(x)=0$，并找出 $f'$ 不存在的点。</li>
<li>用这些点把定义域分成若干区间，判断 $f'$ 在每个区间的正负。</li>
<li>符号“正变负”是极大值，“负变正”是极小值；只变号不取极值的情况不存在。</li>
</ol>
<p>第二充分条件：$f'(x_0)=0$ 且 $f''(x_0)<0$ 为极大值，$f''(x_0)>0$ 为极小值；$f''(x_0)=0$ 时失效，回到第一充分条件。</p>

<h3>凹凸与拐点</h3>
<p>$f''>0$：曲线开口向上（凹），切线在曲线下方；$f''<0$：开口向下（凸）。拐点是凹凸性改变的点，必须<strong>左右变号</strong>，只满足 $f''=0$ 不算。</p>

<h3>闭区间最值</h3>
<p>把端点、驻点、不可导点代进 $f(x)$，谁大谁最大。应用题里先写定义域，再求导找驻点，最后比较端点。</p>

<h3>三类渐近线</h3>
<div class="table-wrap"><table>
<tr><th>类型</th><th>怎么求</th><th>例子</th></tr>
<tr><td>水平</td><td>$\lim_{x\to\infty}f(x)=b$</td><td>$y=e^{-x}$ 有 $y=0$</td></tr>
<tr><td>铅直</td><td>$\lim_{x\to a}f(x)=\infty$</td><td>$y=\frac{1}{x-1}$ 有 $x=1$</td></tr>
<tr><td>斜</td><td>$k=\lim\frac{f(x)}{x}$，$b=\lim(f(x)-kx)$</td><td>$y=x+\frac{1}{x}$ 有 $y=x$</td></tr>
</table></div>

<h3>跟着做一道</h3>
<p>分析 $f(x)=x^3-3x$。</p>
<ol class="steps">
<li>$f'(x)=3x^2-3=3(x-1)(x+1)$，驻点 $x=\pm1$。</li>
<li>增区间 $(-\infty,-1)$、$(1,+\infty)$；减区间 $(-1,1)$。</li>
<li>极大值 $f(-1)=2$，极小值 $f(1)=-2$。</li>
<li>$f''(x)=6x$，拐点 $(0,0)$；$x<0$ 凸，$x>0$ 凹。</li>
</ol>

<h3>不等式证明的套路</h3>
<p>要证 $f(x)>g(x)$，令 $F(x)=f(x)-g(x)$，证明 $F$ 的最小值大于 0，或者 $F$ 单调增且起点为 0。</p>
<p>例：$x>0$ 时 $\ln(1+x)<x$。令 $F(x)=x-\ln(1+x)$，$F'(x)=\frac{x}{1+x}>0$，$F(0)=0$，所以 $F(x)>0$。</p>

<h3>易错点</h3>
<ul>
<li>极值点是 $x$ 的值，不是点坐标 $(x,y)$；答题时写“在 $x=1$ 处取极小值 $-2$”。</li>
<li>拐点必须变号；$f''(x_0)=0$ 但两侧同号，不是拐点。</li>
<li>闭区间最值忘比较端点。</li>
<li>铅直渐近线在定义域的断点找，不在驻点找。</li>
</ul>

<details class="qa"><summary>自测：$f(x)=x^3-3x$ 的极大值、极小值分别是多少？</summary>
<div class="qa-body"><p>$f'(x)=3(x-1)(x+1)$，$x=-1$ 处由增变减，极大值 $f(-1)=2$；$x=1$ 处由减变增，极小值 $f(1)=-2$。</p></div></details>
`
},
{
  id: 7, tier: 1, chapter: '第 6 章', title: '一阶微分方程',
  hook: '先认类型，再套解法；认出类型比分步计算更重要。',
  minutes: 7,
  tags: ['可分离', '齐次', '一阶线性'],
  body: String.raw`
<p class="lead">一阶方程就四类：<strong>可分离、齐次、一阶线性、伯努利</strong>。拿到题先看它长什么样，再决定用哪招。</p>

<div class="callout"><span class="co-label">一句话</span><p>能把 $x$ 和 $y$ 分到两边，就分离变量；出现 $\frac{y}{x}$，令 $u=\frac{y}{x}$；形如 $y'+P(x)y=Q(x)$，直接套公式。</p></div>

<h3>解是一族曲线</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="一阶微分方程的解曲线族">
  <line class="axis" x1="60" y1="260" x2="575" y2="260" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="80" y1="285" x2="80" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M90,238 C170,236 230,224 290,194 C350,164 410,108 470,42"></path>
  <path class="curve-b" d="M90,250 C190,248 260,240 320,220 C380,200 430,170 480,138"></path>
  <path class="curve-c" d="M90,256 C200,256 300,252 420,245 C480,242 520,240 545,239"></path>
  <text class="lbl-s" x="350" y="105">C 大</text>
  <text class="lbl-s" x="350" y="245">C 小</text>
  <text class="lbl-math" x="558" y="280">x</text>
  <text class="lbl-math" x="92" y="44">y</text>
</svg>
<figcaption>通解里的常数 $C$ 决定曲线族中的某一条；初始条件用来定 $C$。</figcaption>
</figure>

<h3>类型一：可分离变量</h3>
<div class="formula-card">
$$\frac{dy}{dx}=f(x)g(y)\quad\Longrightarrow\quad \frac{dy}{g(y)}=f(x)\,dx$$
</div>
<p>两边各自积分。例：$y'=xy$，$\frac{dy}{y}=x\,dx$，积分得 $\ln|y|=\frac{x^2}{2}+C_1$，所以 $y=Ce^{x^2/2}$。</p>

<h3>类型二：齐次方程</h3>
<p>能写成 $y'=\varphi\left(\frac{y}{x}\right)$ 的，令 $u=\frac{y}{x}$，则 $y=ux$，$y'=u+xu'$，方程化为可分离。</p>
<p>例：$y'=\frac{x+y}{x}=1+\frac{y}{x}$。令 $u=\frac{y}{x}$，得 $u+xu'=1+u$，即 $xu'=1$，$u=\ln|x|+C$，所以 $y=x(\ln|x|+C)$。</p>

<h3>类型三：一阶线性</h3>
<div class="formula-card"><span class="fc-label">通解公式</span>
$$y'+P(x)y=Q(x)$$
$$y=e^{-\int P\,dx}\left(\int Q\,e^{\int P\,dx}dx+C\right)$$
</div>
<p>例：$y'+y=e^x$。这里 $P=1,\ Q=e^x$，$\int P\,dx=x$。</p>
<p>$y=e^{-x}\left(\int e^x\cdot e^x dx+C\right)=e^{-x}\left(\frac{e^{2x}}{2}+C\right)=\frac{e^x}{2}+Ce^{-x}$。</p>
<p>记不住公式时，也可以用积分因子 $\mu=e^{\int P dx}$，两边乘 $\mu$，左边凑成 $(\mu y)'$。</p>

<h3>类型四：伯努利（了解）</h3>
<div class="formula-card">
$$y'+P(x)y=Q(x)y^n\quad(n\neq0,1)$$
</div>
<p>令 $z=y^{1-n}$，代换后变成一阶线性：$z'+(1-n)Pz=(1-n)Q$。例：$y'+y=y^2$，取 $z=y^{-1}$，化为 $z'-z=-1$，解得 $z=1+Ce^x$，所以 $y=\frac{1}{1+Ce^x}$。</p>

<h3>易错点</h3>
<ul>
<li>分离变量时除以 $g(y)$，可能丢掉 $g(y)=0$ 的常数解，最后要单独检查。</li>
<li>齐次方程代换后忘了把 $u$ 换回 $\frac{y}{x}$。</li>
<li>一阶线性公式里的 $\int P\,dx$ 不加常数，常数最后由 $C$ 统一表示。</li>
<li>伯努利要求 $n\neq0,1$；$n=0$ 就是线性，$n=1$ 可分离。</li>
<li>有初始条件时，先求通解，再代 $x_0,y_0$ 定 $C$。</li>
</ul>

<details class="qa"><summary>自测：$y'=2xy,\ y(0)=1$，求特解。</summary>
<div class="qa-body"><p>分离：$\frac{dy}{y}=2x\,dx$，积分得 $\ln|y|=x^2+C_1$，通解 $y=Ce^{x^2}$。</p>
<p>代入 $y(0)=1$ 得 $C=1$，所以 $y=e^{x^2}$。</p></div></details>
`
},
{
  id: 8, tier: 1, chapter: '第 6 章', title: '二阶常系数线性微分方程',
  hook: '先解特征方程，齐次看根型，非齐次看右端设特解。',
  minutes: 7,
  tags: ['特征方程', '待定系数', '共振'],
  body: String.raw`
<p class="lead">这是微分方程里最程式化的一块：<strong>齐次部分只看特征根，非齐次部分只看右端函数长什么样</strong>。按表操作就能拿分。</p>

<div class="callout"><span class="co-label">一句话</span><p>通解 = 齐次通解 $Y$ + 一个非齐次特解 $y^*$。先解 $r^2+pr+q=0$，再根据 $f(x)$ 设 $y^*$。</p></div>

<h3>第一步：齐次方程</h3>
<p>解 $y''+py'+qy=0$，写特征方程 $r^2+pr+q=0$，按判别式分三种情况：</p>
<div class="table-wrap"><table>
<tr><th>特征根</th><th>齐次通解 $Y$</th></tr>
<tr><td>$r_1\neq r_2$（实根）</td><td>$Y=C_1e^{r_1x}+C_2e^{r_2x}$</td></tr>
<tr><td>$r_1=r_2=r$（重根）</td><td>$Y=(C_1+C_2x)e^{rx}$</td></tr>
<tr><td>$r=\alpha\pm\beta i$（共轭复根）</td><td>$Y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$</td></tr>
</table></div>
<p>例：$y''-3y'+2y=0$，特征方程 $r^2-3r+2=0$，根 $r=1,2$，所以 $Y=C_1e^x+C_2e^{2x}$。</p>

<h3>第二步：非齐次特解怎么设</h3>
<p>右端 $f(x)=P_m(x)e^{\lambda x}$ 时，设</p>
<div class="formula-card">
$$y^*=x^kQ_m(x)e^{\lambda x}$$
</div>
<p>其中 $Q_m$ 是和 $P_m$ 同次的待定多项式，$k$ 是 $\lambda$ 作为特征根的<strong>重数</strong>（不是根取 0，是单根取 1，是重根取 2）。</p>
<p>右端含 $\cos\beta x$ 或 $\sin\beta x$ 时，设 $y^*=x^ke^{\alpha x}(A\cos\beta x+B\sin\beta x)$，其中 $\alpha\pm\beta i$ 是特征根则 $k=1$，否则 $k=0$。</p>

<h3>跟着做一道</h3>
<p>求 $y''-3y'+2y=e^{3x}$ 的通解。</p>
<ol class="steps">
<li>齐次根 $r=1,2$，$Y=C_1e^x+C_2e^{2x}$。</li>
<li>$\lambda=3$ 不是特征根，设 $y^*=Ae^{3x}$。</li>
<li>代入：$9Ae^{3x}-9Ae^{3x}+2Ae^{3x}=e^{3x}$，得 $2A=1$，$A=\frac{1}{2}$。</li>
<li>通解 $y=C_1e^x+C_2e^{2x}+\frac{1}{2}e^{3x}$。</li>
</ol>

<div class="callout tip"><span class="co-label">共振</span><p>如果右端的 $\lambda$ 恰好是特征根，特解要额外乘 $x$。例如 $y''+y=\sin x$，右端对应 $\pm i$，正好是特征根，所以要设 $y^*=x(A\cos x+B\sin x)$，直接设 $A\cos x+B\sin x$ 会解不出来。</p></div>

<h3>第三步：定常数</h3>
<p>有初始条件 $y(x_0)=y_0,\ y'(x_0)=y_0'$ 时，先写出含 $C_1,C_2$ 的通解，再代入两个条件解方程组。注意求导后再代，别只代原函数。</p>

<h3>易错点</h3>
<ul>
<li>特解形式漏乘 $x^k$，尤其是右端指数和特征根“撞车”时。</li>
<li>复根情形漏掉实部指数 $e^{\alpha x}$。</li>
<li>待定系数代入后要比较同类项，别只代一个点。</li>
<li>通解必须包含齐次部分，只写特解不完整。</li>
</ul>

<details class="qa"><summary>自测：$y''-3y'+2y=e^{3x}$ 的通解是什么？</summary>
<div class="qa-body"><p>齐次：$r=1,2$，$Y=C_1e^x+C_2e^{2x}$。</p>
<p>设 $y^*=Ae^{3x}$，代入得 $2A=1$，$A=\frac{1}{2}$。</p>
<p>通解：$y=C_1e^x+C_2e^{2x}+\frac{1}{2}e^{3x}$。</p></div></details>
`
}
]);
