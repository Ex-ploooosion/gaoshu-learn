/* 第三梯队 · 常考基础 · 8 课 */
window.LESSONS = (window.LESSONS || []).concat([
{
  id: 14, tier: 3, chapter: '第 2 章', title: '导数定义与几何意义',
  hook: '定义题考的是“凑成导数定义的样子”，不是硬算。',
  minutes: 5,
  tags: ['定义', '切线', '可导与连续'],
  body: String.raw`
<p class="lead">导数定义本身只有一行，但考试喜欢把它变形：$\Delta x$ 换成 $2h$、$x-x_0$ 换成 $\sin t$。认出结构，就能秒答。</p>

<div class="callout"><span class="co-label">一句话</span><p>$f'(x_0)$ 就是差商的极限；几何上是曲线在 $(x_0,f(x_0))$ 处切线的斜率。</p></div>

<h3>割线一步步逼近切线</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="多条割线逼近切线">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="90" y1="280" x2="90" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M100,250 C180,248 220,228 250,190 C295,148 340,78 410,28"></path>
  <line class="curve-c" x1="190" y1="250" x2="350" y2="90"></line>
  <line class="curve-b" x1="250" y1="190" x2="330" y2="106"></line>
  <line class="guide" x1="250" y1="190" x2="290" y2="152"></line>
  <circle class="dot" cx="250" cy="190" r="4.5"></circle>
  <circle class="dot-hollow" cx="330" cy="106" r="4"></circle>
  <circle class="dot-hollow" cx="290" cy="152" r="3.5"></circle>
  <text class="lbl" x="242" y="182">P</text>
  <text class="lbl-s" x="336" y="100">Q₁</text>
  <text class="lbl-s" x="294" y="146">Q₂</text>
  <text class="lbl-s" x="352" y="96">切线</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="102" y="44">y</text>
</svg>
<figcaption>$Q_1,Q_2$ 越靠近 $P$，割线越接近切线；极限位置就是切线。</figcaption>
</figure>

<div class="formula-card"><span class="fc-label">导数定义（两种写法）</span>
$$\begin{aligned}
f'(x_0)&=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}\\
&=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}
\end{aligned}$$
</div>

<h3>几何意义</h3>
<div class="formula-card">
$$\text{切线： } y-f(x_0)=f'(x_0)(x-x_0)$$
$$\text{法线： } y-f(x_0)=-\frac{1}{f'(x_0)}(x-x_0)$$
</div>
<p>法线公式要求 $f'(x_0)\neq0$。</p>
<p>注意：切线存在的充要条件是 $f'(x_0)$ 存在；$f'$ 为无穷大时是铅直切线。</p>

<h3>凑定义的标准动作</h3>
<p>例：设 $f'(x_0)$ 存在，求 $\displaystyle\lim_{h\to0}\frac{f(x_0+2h)-f(x_0-h)}{h}$。</p>
<ol class="steps">
<li>拆成两段，各自配出定义里的分母：</li>
<li>$\frac{f(x_0+2h)-f(x_0)}{h}=2\cdot\frac{f(x_0+2h)-f(x_0)}{2h}\to2f'(x_0)$。</li>
<li>$\frac{f(x_0-h)-f(x_0)}{h}=-\frac{f(x_0-h)-f(x_0)}{-h}\to-f'(x_0)$。</li>
<li>相加得 $\boxed{3f'(x_0)}$。</li>
</ol>

<h3>可导与连续</h3>
<p>可导一定连续，连续不一定可导。典型反例：$f(x)=|x|$ 在 $x=0$ 连续，但左导 $-1$、右导 $1$，不可导。</p>
<p>经典构造：$f(x)=x^2\sin\frac{1}{x}\ (x\neq0)$，$f(0)=0$。在 $0$ 处 $f'(0)=\lim_{h\to0}h\sin\frac{1}{h}=0$，但 $f'$ 在 $0$ 不连续。这说明“可导”不保证“导函数连续”。</p>

<h3>易错点</h3>
<ul>
<li>判断分段点可导，必须分别算左导数和右导数，两者相等才可导。</li>
<li>绝对值函数在尖点是连续但不可导的典型。</li>
<li>定义中 $\Delta x$ 可正可负，所以写在 $x_0$ 两侧都行。</li>
<li>“连续”推不出“可导”，答题时别写反。</li>
</ul>

<details class="qa"><summary>自测：$f(x)=|x|$ 在 $x=0$ 处可导吗？</summary>
<div class="qa-body"><p>左导数 $\lim_{h\to0^-}\frac{|h|-0}{h}=-1$，右导数 $\lim_{h\to0^+}\frac{|h|-0}{h}=1$。</p>
<p>左右不相等，所以<strong>不可导</strong>，但函数在 $0$ 处连续。</p></div></details>
`
},
{
  id: 15, tier: 3, chapter: '第 1 章', title: '数列极限与极限存在准则',
  hook: '数列题两大招：夹逼和单调有界；递推数列先证存在再求值。',
  minutes: 6,
  tags: ['夹逼', '单调有界', '递推数列'],
  body: String.raw`
<p class="lead">数列极限的解答题通常只有两类：<strong>用夹逼准则</strong>，或者<strong>先证单调有界、再设极限解方程</strong>。看到递推式，基本就是后者。</p>

<div class="callout"><span class="co-label">一句话</span><p>夹逼：把数列夹在两个趋于同一极限的数列之间。单调有界：单调增且有上界（或单调减且有下界）的数列一定收敛。</p></div>

<h3>点列一步步靠近 L</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="单调递增有上界的数列趋近极限">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="70" y1="275" x2="70" y2="30" marker-end="url(#arrowHead)"></line>
  <line class="guide" x1="50" y1="100" x2="560" y2="100"></line>
  <circle class="dot" cx="100" cy="225" r="4"></circle>
  <circle class="dot" cx="145" cy="205" r="4"></circle>
  <circle class="dot" cx="190" cy="185" r="4"></circle>
  <circle class="dot" cx="235" cy="168" r="4"></circle>
  <circle class="dot" cx="280" cy="152" r="4"></circle>
  <circle class="dot" cx="325" cy="139" r="4"></circle>
  <circle class="dot" cx="370" cy="128" r="4"></circle>
  <circle class="dot" cx="415" cy="119" r="4"></circle>
  <circle class="dot" cx="460" cy="112" r="4"></circle>
  <circle class="dot" cx="505" cy="107" r="4"></circle>
  <text class="lbl-s" x="540" y="94">L</text>
  <text class="lbl-s" x="500" y="135">aₙ → L</text>
  <text class="lbl-s" x="92" y="245">a₁</text>
  <text class="lbl-math" x="558" y="272">n</text>
  <text class="lbl-math" x="82" y="44">aₙ</text>
</svg>
<figcaption>单调递增、有上界 $L$，数列就一定收敛；极限不一定是界本身，但不会超过它。</figcaption>
</figure>

<h3>准则一：夹逼</h3>
<p>若 $a_n\le b_n\le c_n$，且 $\lim a_n=\lim c_n=A$，则 $\lim b_n=A$。</p>
<p>例：$\lim_{n\to\infty}\frac{1}{n}\sin n=0$，因为 $-\frac{1}{n}\le\frac{\sin n}{n}\le\frac{1}{n}$，两边都趋于 0。</p>

<h3>准则二：单调有界</h3>
<p>证明单调：算 $a_{n+1}-a_n$ 的符号，或比较 $\frac{a_{n+1}}{a_n}$。证明有界：找一个上界或下界，常用数学归纳法。</p>

<h3>跟着做一道（递推数列）</h3>
<p>设 $a_1=\sqrt{2}$，$a_{n+1}=\sqrt{2+a_n}$，求 $\lim a_n$。</p>
<ol class="steps">
<li>先看前几项：$1.414,\ 1.848,\ 1.962,\dots$，猜它递增且有上界 2。</li>
<li>归纳证明 $a_n<2$：$a_1<2$；若 $a_n<2$，则 $a_{n+1}=\sqrt{2+a_n}<\sqrt{4}=2$。</li>
<li>证明递增：$a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$，所以 $a_{n+1}>a_n$。</li>
<li>单调有界，极限存在，设为 $A$。两边取极限：$A=\sqrt{2+A}$。</li>
<li>解得 $A^2-A-2=0$，$A=2$ 或 $A=-1$；因为 $a_n>0$，所以 $A=\boxed{2}$。</li>
</ol>

<h3>夹逼的典型求和</h3>
<p>求 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{\sqrt{n^2+k}}$。</p>
<p>每一项都介于 $\frac{1}{\sqrt{n^2+n}}$ 和 $\frac{1}{\sqrt{n^2+1}}$ 之间，共 $n$ 项，所以</p>
<div class="formula-card">
$$\frac{n}{\sqrt{n^2+n}}\le S_n\le\frac{n}{\sqrt{n^2+1}}$$
</div>
<p>两边都趋于 1，由夹逼准则，$S_n\to\boxed{1}$。</p>

<h3>易错点</h3>
<ul>
<li>没证明极限存在就直接设 $\lim a_n=A$ 解方程，步骤分会被扣。</li>
<li>极限方程可能有两个解，要根据数列的取值范围舍去。</li>
<li>夹逼时两边的极限必须相同，只夹住不够。</li>
<li>单调有界定理对数列成立，对函数不一定直接套。</li>
</ul>

<details class="qa"><summary>自测：$a_1=\sqrt2,\ a_{n+1}=\sqrt{2+a_n}$，极限是多少？</summary>
<div class="qa-body"><p>先证单调递增且有上界 2，所以极限存在。设极限为 $A$，则 $A=\sqrt{2+A}$，得 $A=2$（舍去 $-1$）。</p></div></details>
`
},
{
  id: 16, tier: 3, chapter: '第 1 章', title: '闭区间上连续函数的性质',
  hook: '连续函数在闭区间上“什么都好”：有界、有最值、能取到中间值。',
  minutes: 5,
  tags: ['零点定理', '介值定理', '最值'],
  body: String.raw`
<p class="lead">这一节的题几乎都是<strong>证明方程有根</strong>。套路：构造 $f$，算两个端点符号，零点定理收尾；要证唯一，再加单调性。</p>

<div class="callout"><span class="co-label">一句话</span><p>闭区间上连续的函数：有界、能取到最大值和最小值；介于两个函数值之间的任何数，都能被取到。</p></div>

<h3>曲线必须穿过 x 轴</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="连续函数从负值到正值穿过零点">
  <line class="axis" x1="50" y1="160" x2="575" y2="160" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="80" y1="280" x2="80" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M90,220 C180,200 210,180 250,160 C300,130 380,90 520,60"></path>
  <line class="guide" x1="250" y1="160" x2="250" y2="280"></line>
  <line class="guide" x1="90" y1="220" x2="90" y2="160"></line>
  <line class="guide" x1="520" y1="60" x2="520" y2="160"></line>
  <circle class="dot" cx="250" cy="160" r="4.5"></circle>
  <text class="lbl-math" x="84" y="182">a</text>
  <text class="lbl-math" x="514" y="182">b</text>
  <text class="lbl-math" x="244" y="182">ξ</text>
  <text class="lbl-s" x="96" y="238">f(a)&lt;0</text>
  <text class="lbl-s" x="470" y="82">f(b)&gt;0</text>
  <text class="lbl-math" x="558" y="182">x</text>
  <text class="lbl-math" x="92" y="44">y</text>
</svg>
<figcaption>零点定理：$f(a)$ 与 $f(b)$ 异号，中间一定有一个 $\xi$ 使 $f(\xi)=0$。</figcaption>
</figure>

<h3>四个性质</h3>
<div class="table-wrap"><table>
<tr><th>性质</th><th>内容</th></tr>
<tr><td>有界性</td><td>$f$ 在 $[a,b]$ 连续，则 $f$ 在 $[a,b]$ 有界</td></tr>
<tr><td>最值定理</td><td>必存在 $x_1,x_2$ 使 $f(x_1)$、$f(x_2)$ 分别为最小、最大值</td></tr>
<tr><td>介值定理</td><td>$\mu$ 介于 $f(a),f(b)$ 之间，则存在 $\xi$ 使 $f(\xi)=\mu$</td></tr>
<tr><td>零点定理</td><td>$f(a)f(b)\lt 0$，则存在 $\xi\in(a,b)$ 使 $f(\xi)=0$</td></tr>
</table></div>

<h3>跟着做一道</h3>
<p>证明方程 $x^3-4x^2+1=0$ 在 $(0,1)$ 内至少有一个根。</p>
<ol class="steps">
<li>令 $f(x)=x^3-4x^2+1$，它是多项式，在 $[0,1]$ 上连续。</li>
<li>$f(0)=1>0$，$f(1)=1-4+1=-2<0$。</li>
<li>由零点定理，存在 $\xi\in(0,1)$ 使 $f(\xi)=0$。</li>
</ol>

<h3>证明“有且仅有一个根”</h3>
<p>先证存在（零点定理），再证唯一（单调性）。例如 $f(x)=x^3+x-1$：$f(0)=-1$，$f(1)=1$，存在根；$f'(x)=3x^2+1>0$，函数严格递增，所以只有一个根。</p>

<h3>介值定理的用法</h3>
<p>例：$f$ 在 $[0,1]$ 连续，$f(0)=0$，$f(1)=1$，证明存在 $\xi$ 使 $f(\xi)=\frac{1}{2}$。</p>
<p>因为 $\frac12$ 介于 $f(0)$ 和 $f(1)$ 之间，直接由介值定理得到。这类题不要硬算，写清“连续 + 介于两者之间”即可。</p>

<h3>易错点</h3>
<ul>
<li>必须同时满足“闭区间”和“连续”，开区间端点值不能直接代。</li>
<li>零点定理只保证存在，不保证唯一；唯一性要靠单调性。</li>
<li>$f(a)f(b)<0$ 是充分条件，不是必要条件（根可能是偶数重根）。</li>
<li>证明题要写清构造的函数、区间、连续性、端点符号，缺一步扣一步。</li>
</ul>

<details class="qa"><summary>自测：证明 $x=\cos x$ 有根，怎么构造？</summary>
<div class="qa-body"><p>令 $f(x)=x-\cos x$，在 $[0,\frac{\pi}{2}]$ 上连续。</p>
<p>$f(0)=-1<0$，$f(\frac{\pi}{2})=\frac{\pi}{2}>0$，由零点定理，存在 $\xi\in(0,\frac{\pi}{2})$ 使 $f(\xi)=0$，即 $\xi=\cos\xi$。</p></div></details>
`
},
{
  id: 17, tier: 3, chapter: '第 3 章', title: '函数图形描绘与渐近线',
  hook: '作图题就是填两张表：一阶导符号表、二阶导符号表。',
  minutes: 5,
  tags: ['作图', '渐近线', '单调表'],
  body: String.raw`
<p class="lead">函数作图不是“凭感觉画”，而是按流程填表。只要单调区间和凹凸区间对了，图形的大致样子就定了。</p>

<div class="callout"><span class="co-label">一句话</span><p>定义域 → 奇偶/周期 → 渐近线 → 求 $f'$、$f''$ 的零点和符号 → 列表 → 描点连线。</p></div>

<h3>先认识一条典型曲线</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="y 等于 x 乘以 e 的负 x 次方的图像">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="80" y1="280" x2="80" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M80,250 C120,228 145,200 160,195 C200,196 245,205 300,215 C380,228 460,240 560,247"></path>
  <line class="guide" x1="160" y1="195" x2="160" y2="250"></line>
  <line class="guide" x1="240" y1="207" x2="240" y2="250"></line>
  <circle class="dot" cx="160" cy="195" r="4.5"></circle>
  <circle class="dot-hollow" cx="240" cy="207" r="3.5"></circle>
  <text class="lbl-s" x="166" y="188">极大 (1, 1/e)</text>
  <text class="lbl-s" x="246" y="200">拐点 (2, 2/e²)</text>
  <text class="lbl-s" x="420" y="238">y → 0</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="92" y="44">y</text>
</svg>
<figcaption>$y=xe^{-x}$：先增后减，$x=1$ 取极大；$x=2$ 是拐点；右侧以 $y=0$ 为水平渐近线。</figcaption>
</figure>

<h3>作图五步</h3>
<ol class="steps">
<li>求定义域，判断奇偶性、周期性。</li>
<li>找渐近线（下面单独说）。</li>
<li>求 $f'(x)$，解 $f'=0$，列表判断升降和极值。</li>
<li>求 $f''(x)$，解 $f''=0$，列表判断凹凸和拐点。</li>
<li>算几个关键点的坐标，描点连线。</li>
</ol>

<h3>三类渐近线</h3>
<div class="table-wrap"><table>
<tr><th>类型</th><th>求法</th><th>例子</th></tr>
<tr><td>水平</td><td>$\lim_{x\to+\infty}f(x)=b$ 或 $\lim_{x\to-\infty}f(x)=b$</td><td>$y=e^{-x}$ 有 $y=0$</td></tr>
<tr><td>铅直</td><td>$\lim_{x\to a}f(x)=\infty$</td><td>$y=\frac{1}{x-1}$ 有 $x=1$</td></tr>
<tr><td>斜</td><td>$k=\lim_{x\to\infty}\frac{f(x)}{x}$，$b=\lim_{x\to\infty}[f(x)-kx]$</td><td>$y=x+\frac{1}{x}$ 有 $y=x$</td></tr>
</table></div>
<p>水平渐近线和斜渐近线不会同时存在（同一侧）。找铅直渐近线先看定义域的断点，比如分母为零、对数趋向 0 的点。</p>

<h3>完整例子：$y=xe^{-x}$</h3>
<ul>
<li>定义域 $\mathbb{R}$，非奇非偶。</li>
<li>$\lim_{x\to+\infty}xe^{-x}=0$，有水平渐近线 $y=0$；$x\to-\infty$ 时 $y\to-\infty$，无另一侧水平渐近线。</li>
<li>$y'=(1-x)e^{-x}$，$x=1$ 为极大值点，极大值 $\frac{1}{e}$；$x<1$ 增，$x>1$ 减。</li>
<li>$y''=(x-2)e^{-x}$，$x=2$ 为拐点，拐点 $\left(2,\frac{2}{e^2}\right)$；$x<2$ 凸，$x>2$ 凹。</li>
</ul>

<h3>易错点</h3>
<ul>
<li>定义域有断点才可能有铅直渐近线，不要对连续点乱找。</li>
<li>斜渐近线的 $k$ 和 $b$ 要分别求极限，$k=0$ 时退化为水平渐近线。</li>
<li>拐点必须两侧凹凸性不同，$f''=0$ 只是候选点。</li>
<li>列表时把定义域断点和导数为零的点都列进去，别漏。</li>
</ul>

<details class="qa"><summary>自测：$y=xe^{-x}$ 的极大值点和拐点分别在哪？</summary>
<div class="qa-body"><p>$y'=(1-x)e^{-x}$，极大值点在 $x=1$，极大值 $\frac{1}{e}$。</p>
<p>$y''=(x-2)e^{-x}$，拐点在 $x=2$，坐标为 $\left(2,\frac{2}{e^2}\right)$。</p></div></details>
`
},
{
  id: 18, tier: 3, chapter: '第 5 章', title: '定积分的性质',
  hook: '性质题多在选择题：比较大小、估值、积分中值定理。',
  minutes: 4,
  tags: ['比较', '估值', '中值定理'],
  body: String.raw`
<p class="lead">定积分的性质本身不难，难在选择题里“看不出该用哪条”。记住三条主线：<strong>保号、比较、估值</strong>。</p>

<div class="callout"><span class="co-label">一句话</span><p>被积函数大，积分就大；被积函数非负，积分就非负；连续函数在区间上的平均值一定能取到。</p></div>

<h3>奇偶性最常考</h3>
<figure class="fig">
<svg viewBox="0 0 600 270" role="img" aria-label="奇函数在对称区间积分为零，偶函数为两倍">
  <g transform="translate(0,0)">
    <line class="axis" x1="30" y1="150" x2="280" y2="150"></line>
    <line class="axis" x1="155" y1="235" x2="155" y2="35"></line>
    <path class="fill-a" d="M60,195 C100,180 130,165 155,150 L155,150 L60,150 Z"></path>
    <path class="fill-b" d="M155,150 C180,135 210,120 250,105 L250,150 L155,150 Z"></path>
    <path class="curve" d="M60,195 C100,180 130,165 155,150 C180,135 210,120 250,105"></path>
    <text class="lbl-s" x="52" y="168">−a</text>
    <text class="lbl-s" x="242" y="168">a</text>
    <text class="lbl-s" x="88" y="232">奇函数：积分为 0</text>
  </g>
  <g transform="translate(300,0)">
    <line class="axis" x1="30" y1="150" x2="280" y2="150"></line>
    <line class="axis" x1="155" y1="235" x2="155" y2="35"></line>
    <path class="fill-a" d="M60,195 C100,160 130,135 155,125 C180,135 210,160 250,195 L250,150 L60,150 Z"></path>
    <path class="curve" d="M60,195 C100,160 130,135 155,125 C180,135 210,160 250,195"></path>
    <text class="lbl-s" x="52" y="168">−a</text>
    <text class="lbl-s" x="242" y="168">a</text>
    <text class="lbl-s" x="76" y="232">偶函数：2 倍</text>
  </g>
</svg>
<figcaption>对称区间上：奇函数正负抵消为 0；偶函数两侧相同，等于 $2\int_0^a$。</figcaption>
</figure>

<h3>六条基本性质</h3>
<div class="table-wrap"><table>
<tr><th>性质</th><th>式子</th></tr>
<tr><td>线性</td><td>$\int_a^b[\alpha f+\beta g]=\alpha\int_a^b f+\beta\int_a^b g$</td></tr>
<tr><td>区间可加</td><td>$\int_a^b=\int_a^c+\int_c^b$（$c$ 可在区间外）</td></tr>
<tr><td>保号</td><td>$f\ge0\Rightarrow\int_a^b f\ge0$</td></tr>
<tr><td>比较</td><td>$f\le g\Rightarrow\int_a^b f\le\int_a^b g$</td></tr>
<tr><td>估值</td><td>$m(b-a)\le\int_a^b f\le M(b-a)$</td></tr>
<tr><td>绝对值</td><td>$\left|\int_a^b f\right|\le\int_a^b|f|$</td></tr>
</table></div>
<p>注意比较性质要求 $a<b$；如果上下限反了，会多一个负号。</p>

<h3>积分中值定理</h3>
<div class="formula-card">
$$\begin{aligned}
&f\ \text{在}\ [a,b]\ \text{连续}\\
&\Longrightarrow\ \exists\xi\in[a,b],\ \int_a^b f(x)dx=f(\xi)(b-a)
\end{aligned}$$
</div>
<p>几何意义：曲边梯形的面积，等于某个矩形面积，矩形高就是函数在区间上的“平均值” $f(\xi)$。</p>

<h3>选择题示例</h3>
<ul>
<li>比较 $\int_0^1 x\,dx$ 与 $\int_0^1 x^2dx$：在 $(0,1)$ 上 $x>x^2$，所以前者大。</li>
<li>估计 $\int_0^1 e^{-x^2}dx$：在 $[0,1]$ 上 $e^{-x^2}\in[e^{-1},1]$，所以积分介于 $\frac{1}{e}$ 和 $1$ 之间。</li>
<li>$\int_{-1}^1(x^5+x^3+x)dx=0$：被积函数是奇函数，对称区间直接得 0。</li>
</ul>

<h3>易错点</h3>
<ul>
<li>保号和比较性质默认 $a<b$、$f\ge0$，条件不满足时符号会反。</li>
<li>中值定理要求 $f$ 连续；不连续时结论不一定成立。</li>
<li>奇偶性只在对称区间 $[-a,a]$ 上直接用。</li>
<li>$\int_a^b f=0$ 推不出 $f\equiv0$，只能说明正负面积抵消。</li>
</ul>

<details class="qa"><summary>自测：$\int_{-1}^{1}(x^5+x^3+x)dx$ 等于多少？</summary>
<div class="qa-body"><p>被积函数 $x^5+x^3+x$ 是奇函数，区间 $[-1,1]$ 对称，所以积分为 $\boxed{0}$，不用计算。</p></div></details>
`
},
{
  id: 19, tier: 3, chapter: '第 6 章', title: '可降阶的高阶微分方程',
  hook: '二阶方程缺谁，就换谁：缺 y 令 p=y′，缺 x 令 p=y′ 且 y″=p·dp/dy。',
  minutes: 5,
  tags: ['降阶', '缺 y', '缺 x'],
  body: String.raw`
<p class="lead">降阶题的关键是<strong>看方程里缺哪个变量</strong>。缺 $y$ 用 $p=y'$ 当新函数；缺 $x$ 把 $p$ 看成 $y$ 的函数。选错代换，题会越做越复杂。</p>

<div class="callout"><span class="co-label">一句话</span><p>$y''=f(x)$ 直接积两次；$y''=f(x,y')$ 缺 $y$，令 $p=y'$；$y''=f(y,y')$ 缺 $x$，令 $p=y'$，并把 $y''$ 写成 $p\frac{dp}{dy}$。</p></div>

<h3>三种型，三种代换</h3>
<div class="flow">
  <div class="flow-step"><b>y″ = f(x)</b>缺 y、y′，直接积分两次</div>
  <span class="flow-arrow">·</span>
  <div class="flow-step"><b>y″ = f(x, y′)</b>缺 y，令 p=y′，y″=p′</div>
  <span class="flow-arrow">·</span>
  <div class="flow-step"><b>y″ = f(y, y′)</b>缺 x，令 p=y′，y″=p·dp/dy</div>
</div>

<h3>型一：$y''=f(x)$</h3>
<p>例：$y''=x$。第一次积分 $y'=\frac{x^2}{2}+C_1$，第二次 $y=\frac{x^3}{6}+C_1x+C_2$。</p>
<p>每积一次出一个常数，二阶方程最终有两个任意常数。</p>

<h3>型二：缺 $y$</h3>
<p>令 $p=y'$，则 $y''=p'$，方程变成一阶方程 $p'=f(x,p)$。</p>
<p>例：$y''=y'$。令 $p=y'$，得 $p'=p$，所以 $p=Ce^x$，再积分 $y=Ce^x+D$。</p>

<h3>型三：缺 $x$</h3>
<p>令 $p=y'$，并把 $p$ 看成 $y$ 的函数：$y''=\frac{dp}{dx}=\frac{dp}{dy}\cdot\frac{dy}{dx}=p\frac{dp}{dy}$。</p>
<p>例：$yy''+(y')^2=0$。注意到左边正好是 $(yy')'$，所以 $yy'=C_1$，即 $\frac{1}{2}(y^2)'=C_1$，积分得 $y^2=C_1x+C_2$。</p>
<p>也可以用型三：$yp\frac{dp}{dy}+p^2=0$。若 $p\neq0$，约去 $p$ 得 $y\frac{dp}{dy}+p=0$，即 $\frac{dp}{p}=-\frac{dy}{y}$，$p=\frac{C}{y}$，再积分同样得到 $y^2=Cx+D$。</p>

<h3>初始条件怎么代</h3>
<p>先求通解，再代 $y(x_0),y'(x_0)$。如果先求出了 $p$，记得 $p=y'$，还要再积一次才能得到 $y$。</p>

<h3>易错点</h3>
<ul>
<li>缺 $y$ 时误把 $y''$ 写成 $p\frac{dp}{dy}$；只有缺 $x$ 才这么写。</li>
<li>两次积分要出两个常数，别只写一个 $+C$。</li>
<li>型三中 $p$ 是 $y$ 的函数，求导时别把 $y$ 当常数。</li>
<li>有初始条件时，常数要在积分过程中及时定，或者最后统一解方程组。</li>
</ul>

<details class="qa"><summary>自测：$y''=y'$ 的通解是什么？</summary>
<div class="qa-body"><p>缺 $y$，令 $p=y'$，则 $p'=p$，得 $p=Ce^x$。</p>
<p>再积分：$y=\int Ce^xdx=Ce^x+D$（$C,D$ 为任意常数）。</p></div></details>
`
},
{
  id: 20, tier: 3, chapter: '第 6 章', title: '高阶线性微分方程解的结构',
  hook: '不用会解，先记住“通解 = 齐次通解 + 非齐次特解”。',
  minutes: 4,
  tags: ['解的结构', '叠加原理', '线性无关'],
  body: String.raw`
<p class="lead">这一节考的是<strong>结构</strong>，不是计算。选择题会给你几个解，问通解怎么表示；记住两条：齐次解线性组合仍是解，非齐次解差一个齐次解。</p>

<div class="callout"><span class="co-label">一句话</span><p>二阶线性方程的通解 = 齐次方程的通解 $Y$ + 非齐次方程的一个特解 $y^*$。</p></div>

<h3>结构图</h3>
<div class="flow">
  <div class="flow-step"><b>齐次通解 Y</b>$C_1y_1+C_2y_2$，$y_1,y_2$ 线性无关</div>
  <span class="flow-arrow">＋</span>
  <div class="flow-step"><b>非齐次特解 y*</b>任意找一个就够</div>
  <span class="flow-arrow">＝</span>
  <div class="flow-step"><b>非齐次通解 y</b>$Y+y^*$</div>
</div>

<h3>三条结论</h3>
<div class="table-wrap"><table>
<tr><th>已知</th><th>结论</th></tr>
<tr><td>$y_1,y_2$ 是齐次方程的两个线性无关解</td><td>齐次通解 $Y=C_1y_1+C_2y_2$</td></tr>
<tr><td>$y_a,y_b$ 是非齐次方程的两个解</td><td>$y_a-y_b$ 是齐次方程的解</td></tr>
<tr><td>$y_1^*,y_2^*$ 分别是右端 $f_1,f_2$ 的特解</td><td>$y_1^*+y_2^*$ 是右端 $f_1+f_2$ 的特解</td></tr>
</table></div>
<p>线性无关的判定：两个解之比不是常数；二阶时 Wronskian 行列式 $W=y_1y_2'-y_1'y_2\neq0$。</p>

<h3>跟着做一道</h3>
<p>已知 $y_1=e^x$ 是 $y''-y=0$ 的一个解，求通解。</p>
<ol class="steps">
<li>特征方程 $r^2-1=0$，根 $r=\pm1$。</li>
<li>另一个线性无关解是 $y_2=e^{-x}$。</li>
<li>通解 $y=C_1e^x+C_2e^{-x}$。</li>
</ol>
<p>如果只给一个解，也可以用降阶法或刘维尔公式找第二个解：$y_2=y_1\int\frac{e^{-\int Pdx}}{y_1^2}dx$。期末考得少，知道有这回事即可。</p>

<h3>非齐次特解的叠加</h3>
<p>例：$y''+y=x+\cos x$。可以先分别求 $y''+y=x$ 的特解 $y_1^*=x$，再求 $y''+y=\cos x$ 的特解（注意共振，要乘 $x$），最后相加。</p>
<p>$y''+y=x$ 的通解是 $C_1\cos x+C_2\sin x+x$。</p>

<h3>易错点</h3>
<ul>
<li>把“非齐次方程的两个解相加”当成解——一般不成立，差才是齐次解。</li>
<li>忘记验证线性无关，$y_2=2y_1$ 不能当第二个解。</li>
<li>叠加原理只对线性方程成立，非线性方程不能拆。</li>
<li>通解必须含两个任意常数（二阶方程）。</li>
</ul>

<details class="qa"><summary>自测：$y_a,y_b$ 都是 $y''+py'+qy=f$ 的解，$y_a-y_b$ 满足什么方程？</summary>
<div class="qa-body"><p>代入齐次方程：$(y_a-y_b)''+p(y_a-y_b)'+q(y_a-y_b)=f-f=0$。</p>
<p>所以 $y_a-y_b$ 是<strong>对应齐次方程</strong>的解。</p></div></details>
`
},
{
  id: 21, tier: 3, chapter: '第 2 章', title: '微分在近似计算中的应用',
  hook: '切线是曲线最好用的替身；离切点越近越准。',
  minutes: 4,
  tags: ['线性近似', '误差', '微分'],
  body: String.raw`
<p class="lead">近似计算就是“用切线代替曲线”。选一个好算的点 $x_0$，把 $\Delta x$ 取得小一点，答案就出来了。</p>

<div class="callout"><span class="co-label">一句话</span><p>$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。本质是 $dy\approx\Delta y$，即一阶泰勒近似。</p></div>

<h3>切线贴住曲线</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="用切线近似曲线，离开切点后产生误差">
  <line class="axis" x1="50" y1="250" x2="575" y2="250" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="90" y1="280" x2="90" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M100,250 C180,220 230,180 250,150 C300,100 360,70 430,55"></path>
  <line class="curve-c" x1="180" y1="250" x2="430" y2="80"></line>
  <line class="guide" x1="380" y1="67" x2="380" y2="94"></line>
  <line class="guide" x1="250" y1="150" x2="380" y2="150"></line>
  <circle class="dot" cx="250" cy="150" r="4.5"></circle>
  <circle class="dot-hollow" cx="380" cy="67" r="3.5"></circle>
  <text class="lbl" x="240" y="142">x₀</text>
  <text class="lbl-s" x="388" y="72">真实值</text>
  <text class="lbl-s" x="388" y="98">近似值</text>
  <text class="lbl-s" x="286" y="168">Δx</text>
  <text class="lbl-s" x="300" y="60">切线</text>
  <text class="lbl-math" x="558" y="272">x</text>
  <text class="lbl-math" x="102" y="44">y</text>
</svg>
<figcaption>切线在 $x_0$ 附近和曲线几乎重合；$\Delta x$ 越大，误差越大。</figcaption>
</figure>

<div class="formula-card"><span class="fc-label">线性近似与微分</span>
$$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$$
$$dy=f'(x_0)dx$$
</div>

<h3>四个常用近似（$x$ 很小时）</h3>
<div class="table-wrap"><table>
<tr><th>近似</th><th>来源</th></tr>
<tr><td>$\sin x\approx x$</td><td>$\sin x$ 在 0 处切线</td></tr>
<tr><td>$e^x\approx1+x$</td><td>$e^x$ 在 0 处切线</td></tr>
<tr><td>$\ln(1+x)\approx x$</td><td>$\ln(1+x)$ 在 0 处切线</td></tr>
<tr><td>$(1+x)^\alpha\approx1+\alpha x$</td><td>二项式一阶展开</td></tr>
</table></div>

<h3>跟着做一道</h3>
<p>估算 $\sqrt{4.02}$。</p>
<ol class="steps">
<li>取 $x_0=4$，$f(x)=\sqrt{x}$，$\Delta x=0.02$。</li>
<li>$f(4)=2$，$f'(x)=\frac{1}{2\sqrt{x}}$，$f'(4)=\frac{1}{4}$。</li>
<li>$\sqrt{4.02}\approx2+\frac{1}{4}\times0.02=2.005$。</li>
</ol>
<p>真值约 $2.004995$，误差在 $10^{-5}$ 量级。</p>

<h3>误差估计</h3>
<p>绝对误差约 $|dy|$，相对误差约 $\left|\frac{dy}{y}\right|$。用拉格朗日余项可以估上界：$|R_1|\le\frac{M}{2}\Delta x^2$，其中 $M$ 是 $|f''|$ 在区间上的最大值。</p>
<p>例：$\sin0.01\approx0.01$，误差不超过 $\frac{0.01^2}{2}=5\times10^{-5}$，因为 $|\sin''x|\le1$。</p>

<h3>易错点</h3>
<ul>
<li>$x_0$ 要选“好算”的点，比如 $\sqrt{4.02}$ 选 4，不要选 4.02。</li>
<li>$\Delta x$ 必须小，近似才可靠；题目一般会给很近的点。</li>
<li>近似号不是等号，答题时保留“$\approx$”。</li>
<li>估误差要用二阶导，别只用一阶。</li>
</ul>

<details class="qa"><summary>自测：估算 $e^{0.05}$。</summary>
<div class="qa-body"><p>取 $x_0=0$，$f(x)=e^x$，$f(0)=1$，$f'(0)=1$，$\Delta x=0.05$。</p>
<p>$e^{0.05}\approx1+1\times0.05=1.05$。真值约 $1.05127$。</p></div></details>
`
}
]);
