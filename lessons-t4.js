/* 第四梯队 · 低频选学 · 7 课 */
window.LESSONS = (window.LESSONS || []).concat([
{
  id: 22, tier: 4, chapter: '第 5 章', title: '定积分的物理应用',
  hook: '物理应用还是微元法：取一小段，算小量，再积分。',
  minutes: 5,
  tags: ['变力做功', '水压力', '微元法'],
  body: String.raw`
<p class="lead">物理应用看着吓人，其实只是把“面积”换成“功”或“压力”。<strong>选对坐标、写出微元、积分</strong>，三步做完。</p>

<div class="callout"><span class="co-label">一句话</span><p>在深度 $y$ 处取一薄层，写出这一层的功或压力 $dW$、$dP$，再对 $y$ 从起点积到终点。</p></div>

<h3>水压力：一层一层压</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="水池中取一薄层计算水压力">
  <rect x="150" y="60" width="300" height="200" fill="none" stroke="var(--muted)" stroke-width="2" rx="4"></rect>
  <rect x="150" y="110" width="300" height="150" fill="var(--teal)" opacity=".12"></rect>
  <line class="guide" x1="150" y1="110" x2="450" y2="110"></line>
  <rect x="150" y="178" width="300" height="7" fill="var(--tc, var(--accent))" opacity=".55"></rect>
  <line class="axis" x1="480" y1="110" x2="480" y2="178" marker-end="url(#arrowHead)"></line>
  <text class="lbl-s" x="488" y="148">y</text>
  <text class="lbl-s" x="470" y="190">dy</text>
  <text class="lbl-s" x="300" y="98" text-anchor="middle">水面</text>
  <text class="lbl-s" x="300" y="170" text-anchor="middle">薄层：宽 w(y)，深 y</text>
</svg>
<figcaption>深度 $y$ 处的压强是 $\rho gy$，薄层面积是 $w(y)dy$，乘起来就是这一层的压力。</figcaption>
</figure>

<h3>变力做功</h3>
<div class="formula-card">
$$W=\int_a^b F(x)\,dx$$
</div>
<p>例：弹簧压缩 $s$，力 $F=kx$（$x$ 为压缩量），$W=\int_0^s kx\,dx=\frac{1}{2}ks^2$。</p>

<h3>水压力</h3>
<div class="formula-card">
$$P=\rho g\int_a^b y\,w(y)\,dy$$
</div>
<p>其中 $y$ 是深度（从水面往下量），$w(y)$ 是该深度处薄层的宽度，$\rho$ 是水的密度，$g$ 是重力加速度。</p>
<p>例：矩形闸门宽 $b$、高 $h$，上沿与水面齐平。$w(y)=b$，$P=\rho g b\int_0^h y\,dy=\frac{1}{2}\rho g b h^2$。</p>
<p>例：半径 $R$ 的半圆形薄板，直径与水面齐平。在深度 $y$ 处宽度 $w(y)=2\sqrt{R^2-y^2}$，所以</p>
<div class="formula-card">
$$P=\rho g\int_0^R 2y\sqrt{R^2-y^2}\,dy=\frac{2}{3}\rho gR^3$$
</div>

<h3>引力（了解）</h3>
<p>细杆对质点的引力也用微元：$dF=G\frac{m\lambda\,dx}{r^2}$，再沿杆积分。考得很少，知道“同样取微元”即可。</p>

<h3>易错点</h3>
<ul>
<li>深度 $y$ 要从水面量，不是从池底量。</li>
<li>宽度 $w(y)$ 要写成深度 $y$ 的函数，不能直接代常数。</li>
<li>单位要统一，$\rho=1000\,\mathrm{kg/m^3}$，$g\approx9.8\,\mathrm{m/s^2}$。</li>
<li>积分上下限对应物理位置，别把“高度”和“深度”搞反。</li>
</ul>

<details class="qa"><summary>自测：宽 $b$、高 $h$ 的矩形闸门上沿与水面齐平，水压力是多少？</summary>
<div class="qa-body"><p>深度 $y$ 处宽 $b$，$dP=\rho g y\cdot b\,dy$。</p>
<p>$P=\rho g b\int_0^h y\,dy=\frac{1}{2}\rho g b h^2$。</p></div></details>
`
},
{
  id: 23, tier: 4, chapter: '第 4 章', title: '有理函数积分',
  hook: '分母能分解，就拆成简单分式；拆完每项都能积。',
  minutes: 5,
  tags: ['部分分式', '真分式', '拆项'],
  body: String.raw`
<p class="lead">有理函数积分是“拆”出来的：先把假分式化成多项式加真分式，再把真分式拆成 $\frac{A}{x-a}$ 这样的简单项。</p>

<div class="callout"><span class="co-label">一句话</span><p>分母能因式分解，就按因子拆；线性因子给常数，重因子给一串，二次不可约因子给一次式。</p></div>

<h3>拆法对照</h3>
<div class="table-wrap"><table>
<tr><th>分母中的因子</th><th>拆成</th></tr>
<tr><td>$x-a$（单线性）</td><td>$\frac{A}{x-a}$</td></tr>
<tr><td>$(x-a)^k$（重线性）</td><td>$\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\cdots+\frac{A_k}{(x-a)^k}$</td></tr>
<tr><td>$x^2+px+q$（不可约二次）</td><td>$\frac{Ax+B}{x^2+px+q}$</td></tr>
</table></div>
<p>先检查分子次数：分子次数 $\ge$ 分母次数时，先做多项式除法。能约分的先约分，会省很多事。</p>

<h3>三个典型</h3>
<h4>$\displaystyle\int\frac{dx}{x^2-1}$</h4>
<p>$\frac{1}{(x-1)(x+1)}=\frac{1}{2}\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$，积分得</p>
<div class="formula-card">
$$\int\frac{dx}{x^2-1}=\frac{1}{2}\ln\left|\frac{x-1}{x+1}\right|+C$$
</div>

<h4>$\displaystyle\int\frac{x+2}{x^2+3x+2}dx$</h4>
<p>分母 $(x+1)(x+2)$，分子正好是 $x+2$，约分后只剩 $\frac{1}{x+1}$，所以结果是 $\ln|x+1|+C$。<strong>先约分，别急着拆。</strong></p>

<h4>$\displaystyle\int\frac{dx}{x^2+2x+5}$</h4>
<p>配方：$x^2+2x+5=(x+1)^2+4$。令 $u=x+1$，得 $\frac{1}{2}\arctan\frac{x+1}{2}+C$。</p>

<h3>一般步骤</h3>
<ol class="steps">
<li>假分式先做除法，写成“多项式 + 真分式”。</li>
<li>分母因式分解，能约分先约分。</li>
<li>按因子类型设部分分式，通分比较系数求待定常数。</li>
<li>逐项积分：线性因子出对数，二次因子出 $\arctan$ 或对数。</li>
</ol>

<h3>易错点</h3>
<ul>
<li>重因子只写一项，例如 $(x-1)^2$ 只设 $\frac{A}{x-1}$，漏了 $\frac{B}{(x-1)^2}$。</li>
<li>不可约二次因子的分子要设 $Ax+B$，不能只设常数。</li>
<li>拆完不合并检验，系数算错整题白做。</li>
<li>最后忘记 $+C$。</li>
</ul>

<details class="qa"><summary>自测：$\displaystyle\int\frac{x+2}{x^2+3x+2}dx=?$</summary>
<div class="qa-body"><p>分母 $(x+1)(x+2)$，分子 $x+2$，约分得 $\frac{1}{x+1}$。</p>
<p>所以积分 $=\ln|x+1|+C$。</p></div></details>
`
},
{
  id: 24, tier: 4, chapter: '第 3 章', title: '曲率与弧微分',
  hook: String.raw`曲率量的是“弯得有多急”，公式记住 $K=\frac{|y''|}{(1+y'^2)^{3/2}}$。`,
  minutes: 4,
  tags: ['曲率', '曲率半径', '弧微分'],
  body: String.raw`
<p class="lead">曲率是选学内容，但公式一旦考到就是填空或选择。记住“二阶导除以一阶导的平方加一的二分之三次方”，足够应付。</p>

<div class="callout"><span class="co-label">一句话</span><p>曲率 $K$ 描述曲线弯曲程度；半径 $R$ 的圆，曲率处处是 $\frac{1}{R}$。直线曲率为 0。</p></div>

<h3>曲率圆贴住曲线</h3>
<figure class="fig">
<svg viewBox="0 0 600 320" role="img" aria-label="抛物线在顶点处的曲率圆">
  <line class="axis" x1="50" y1="240" x2="575" y2="240" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="300" y1="300" x2="300" y2="30" marker-end="url(#arrowHead)"></line>
  <path class="curve" d="M150,105 C220,215 270,240 300,240 C330,240 380,215 450,105"></path>
  <circle class="curve-b" cx="300" cy="210" r="30"></circle>
  <circle class="dot" cx="300" cy="240" r="4.5"></circle>
  <circle class="dot-hollow" cx="300" cy="210" r="3.5"></circle>
  <line class="guide" x1="300" y1="210" x2="330" y2="210"></line>
  <text class="lbl-s" x="310" y="202">R</text>
  <text class="lbl-s" x="310" y="258">切点</text>
  <text class="lbl-s" x="250" y="78">y = x²</text>
  <text class="lbl-math" x="558" y="262">x</text>
  <text class="lbl-math" x="312" y="44">y</text>
</svg>
<figcaption>曲率圆和曲线在切点处“贴得最紧”，它的半径就是曲率半径 $\rho=\frac{1}{K}$。</figcaption>
</figure>

<h3>公式</h3>
<div class="formula-card"><span class="fc-label">直角坐标</span>
$$K=\frac{|y''|}{\left(1+y'^2\right)^{3/2}},\qquad \rho=\frac{1}{K}$$
</div>
<div class="formula-card"><span class="fc-label">参数方程</span>
$$K=\frac{|x'y''-y'x''|}{\left(x'^2+y'^2\right)^{3/2}}$$
</div>
<p>弧微分：$ds=\sqrt{1+y'^2}\,dx$，参数式 $ds=\sqrt{x'^2+y'^2}\,dt$。它是曲率公式里分母的来历。</p>

<h3>跟着做一道</h3>
<p>求 $y=x^2$ 在 $(0,0)$ 和 $(1,1)$ 处的曲率。</p>
<ol class="steps">
<li>$y'=2x$，$y''=2$。</li>
<li>在 $(0,0)$：$y'=0$，$K=\frac{2}{(1+0)^{3/2}}=2$，曲率半径 $\rho=\frac{1}{2}$。</li>
<li>在 $(1,1)$：$y'=2$，$K=\frac{2}{(1+4)^{3/2}}=\frac{2}{5\sqrt{5}}$，$\rho=\frac{5\sqrt{5}}{2}$。</li>
</ol>
<p>结论：抛物线在顶点处弯得最厉害，越往外越平缓。</p>

<h3>易错点</h3>
<ul>
<li>分子要加绝对值，曲率非负。</li>
<li>分母指数是 $\frac{3}{2}$，不是 $\frac{1}{2}$。</li>
<li>参数方程用错公式，记成 $\frac{y''}{x''}$ 就全错。</li>
<li>曲率半径是曲率的倒数，不是相反数。</li>
</ul>

<details class="qa"><summary>自测：直线和半径 $R$ 的圆，曲率分别是多少？</summary>
<div class="qa-body"><p>直线 $y''=0$，所以 $K=0$。</p>
<p>半径 $R$ 的圆，曲率处处为 $K=\frac{1}{R}$，曲率半径就是 $R$。</p></div></details>
`
},
{
  id: 25, tier: 4, chapter: '第 6 章', title: '伯努利方程与欧拉方程',
  hook: '两个“换元就能变成线性”的方程，认出来就赢。',
  minutes: 5,
  tags: ['伯努利', '欧拉', '换元'],
  body: String.raw`
<p class="lead">这两个方程本身不难，难在<strong>认出类型</strong>。看到 $y^n$ 想到伯努利，看到 $x^2y''+pxy'+qy$ 想到欧拉。</p>

<div class="callout"><span class="co-label">一句话</span><p>伯努利：令 $z=y^{1-n}$，化为一阶线性。欧拉：令 $x=e^t$，化为常系数。</p></div>

<h3>伯努利方程</h3>
<div class="formula-card">
$$y'+P(x)y=Q(x)y^n\quad(n\neq0,1)$$
</div>
<p>令 $z=y^{1-n}$，代换后：$z'+(1-n)Pz=(1-n)Q$，这是关于 $z$ 的一阶线性方程。解出 $z$ 后，再回代 $y=z^{1/(1-n)}$。</p>
<p>例：$y'+y=y^2$。$n=2$，令 $z=y^{-1}$，则 $z'=-y^{-2}y'$。原方程两边除以 $y^2$：$y^{-2}y'+y^{-1}=1$，即 $-z'+z=1$，也就是 $z'-z=-1$。</p>
<p>解线性方程：$z=1+Ce^x$。回代得 $y=\frac{1}{1+Ce^x}$。</p>

<h3>欧拉方程</h3>
<div class="formula-card">
$$x^2y''+pxy'+qy=f(x)\quad(x>0)$$
$$x=e^t,\quad t=\ln x$$
</div>
<p>记 $D=\frac{d}{dt}$，则 $xy'=Dy$，$x^2y''=D(D-1)y$。代入后变成常系数线性方程，按特征根解，最后把 $t$ 换回 $\ln x$。</p>
<p>例：$x^2y''-2xy'+2y=0$。代入得 $D(D-1)y-2Dy+2y=0$，即 $(D^2-3D+2)y=0$。</p>
<p>特征根 $r=1,2$，所以 $y=C_1e^t+C_2e^{2t}=C_1x+C_2x^2$。</p>

<h3>怎么快速识别</h3>
<div class="table-wrap"><table>
<tr><th>长相</th><th>类型</th><th>动作</th></tr>
<tr><td>$y'+Py=Qy^n$</td><td>伯努利</td><td>$z=y^{1-n}$</td></tr>
<tr><td>$x^2y''+pxy'+qy=f(x)$</td><td>欧拉</td><td>$x=e^t$，$D=\frac{d}{dt}$</td></tr>
</table></div>

<h3>易错点</h3>
<ul>
<li>伯努利要求 $n\neq0,1$；$n=0$ 是线性，$n=1$ 可分离，不用这套。</li>
<li>回代时指数是 $\frac{1}{1-n}$，别写反。</li>
<li>欧拉方程 $x<0$ 时令 $x=-e^t$ 或加绝对值，期末一般默认 $x>0$。</li>
<li>欧拉方程化完后，最后要把 $t$ 换回 $\ln x$。</li>
</ul>

<details class="qa"><summary>自测：$y'+y=y^2$ 的通解是什么？</summary>
<div class="qa-body"><p>令 $z=y^{-1}$，方程化为 $z'-z=-1$，解得 $z=1+Ce^x$。</p>
<p>所以 $y=\frac{1}{1+Ce^x}$。</p></div></details>
`
},
{
  id: 26, tier: 4, chapter: '第 1 章', title: '极限的 ε-N / ε-δ 定义',
  hook: '定义题是“给定 ε，找一个 N 或 δ”，按模板写就能拿分。',
  minutes: 5,
  tags: ['ε-N', 'ε-δ', '证明模板'],
  body: String.raw`
<p class="lead">只有少数学校考定义证明，但一旦考到，就是送分的模板题。核心动作：<strong>从 $|a_n-A|<\varepsilon$ 反解出 $n$ 的范围</strong>。</p>

<div class="callout"><span class="co-label">一句话</span><p>$\varepsilon$ 是别人给的多小的误差，你要找到一个 $N$（或 $\delta$），使得超过 $N$ 之后（或靠近 $x_0$ 的 $\delta$ 邻域内），误差都小于 $\varepsilon$。</p></div>

<h3>两条带子夹住图像</h3>
<figure class="fig">
<svg viewBox="0 0 600 300" role="img" aria-label="极限的 epsilon-delta 定义示意">
  <line class="axis" x1="50" y1="230" x2="575" y2="230" marker-end="url(#arrowHead)"></line>
  <line class="axis" x1="70" y1="275" x2="70" y2="30" marker-end="url(#arrowHead)"></line>
  <line class="guide" x1="50" y1="100" x2="560" y2="100"></line>
  <line class="guide" x1="50" y1="180" x2="560" y2="180"></line>
  <line class="guide" x1="260" y1="30" x2="260" y2="275"></line>
  <line class="guide" x1="340" y1="30" x2="340" y2="275"></line>
  <rect x="260" y="100" width="80" height="80" fill="var(--tc, var(--accent))" opacity=".08"></rect>
  <path class="curve" d="M60,225 C180,200 240,180 270,168 C285,160 292,150 300,140 C308,130 315,120 330,112 C400,90 480,70 540,60"></path>
  <circle class="dot" cx="300" cy="140" r="4.5"></circle>
  <text class="lbl-s" x="545" y="94">L+ε</text>
  <text class="lbl-s" x="545" y="174">L−ε</text>
  <text class="lbl-s" x="248" y="292">x₀−δ</text>
  <text class="lbl-s" x="334" y="292">x₀+δ</text>
  <text class="lbl-s" x="286" y="132">L</text>
  <text class="lbl-s" x="286" y="248">x₀</text>
  <text class="lbl-math" x="558" y="252">x</text>
  <text class="lbl-math" x="82" y="44">y</text>
</svg>
<figcaption>只要 $x$ 落在 $x_0$ 的 $\delta$ 邻域里，$f(x)$ 就落进 $L$ 的 $\varepsilon$ 带子里。</figcaption>
</figure>

<h3>定义</h3>
<div class="formula-card"><span class="fc-label">数列极限 ε-N</span>
$$\forall\varepsilon>0,\ \exists N,\ \text{当 }n>N\text{ 时},\ |a_n-A|<\varepsilon$$
</div>
<div class="formula-card"><span class="fc-label">函数极限 ε-δ</span>
$$\begin{aligned}
&\forall\varepsilon>0,\ \exists\delta>0,\\
&\text{当 }0<|x-x_0|<\delta\text{ 时},\ |f(x)-A|<\varepsilon
\end{aligned}$$
</div>

<h3>证明模板</h3>
<ol class="steps">
<li>任给 $\varepsilon>0$，写出 $|a_n-A|$ 的表达式。</li>
<li>解不等式 $|a_n-A|<\varepsilon$，得到 $n>N(\varepsilon)$。</li>
<li>取 $N=\lfloor N(\varepsilon)\rfloor+1$（取整加一，保证是整数且严格大于）。</li>
<li>当 $n>N$ 时，倒推回去，不等式成立，证毕。</li>
</ol>

<h3>三个例子</h3>
<h4>$\displaystyle\lim_{n\to\infty}\frac{1}{n}=0$</h4>
<p>任给 $\varepsilon>0$，要使 $\left|\frac{1}{n}-0\right|=\frac{1}{n}<\varepsilon$，只需 $n>\frac{1}{\varepsilon}$。取 $N=\left\lfloor\frac{1}{\varepsilon}\right\rfloor+1$，当 $n>N$ 时成立。</p>

<h4>$\displaystyle\lim_{x\to2}(3x-1)=5$</h4>
<p>$|(3x-1)-5|=3|x-2|$。要使它小于 $\varepsilon$，只需 $|x-2|<\frac{\varepsilon}{3}$。取 $\delta=\frac{\varepsilon}{3}$ 即可。</p>

<h4>$\displaystyle\lim_{x\to0}x^2=0$</h4>
<p>$|x^2-0|=|x|^2<\varepsilon$，只需 $|x|<\sqrt{\varepsilon}$。取 $\delta=\sqrt{\varepsilon}$。</p>

<h3>易错点</h3>
<ul>
<li>$N$ 是正整数，最后要取整；$\delta$ 可以取任意小的正数，不必是整数。</li>
<li>$\delta$ 依赖 $\varepsilon$，不能写成一个固定常数。</li>
<li>函数极限用 $0<|x-x_0|<\delta$，排除 $x=x_0$ 本身。</li>
<li>草稿上先反解，正式证明从“任给 $\varepsilon$”开始写。</li>
</ul>

<details class="qa"><summary>自测：证明 $\lim_{x\to2}(3x-1)=5$，$\delta$ 取多少？</summary>
<div class="qa-body"><p>$|3x-1-5|=3|x-2|<\varepsilon$，所以 $|x-2|<\frac{\varepsilon}{3}$。</p>
<p>取 $\delta=\frac{\varepsilon}{3}$。当 $0<|x-2|<\delta$ 时，$|f(x)-5|<3\cdot\frac{\varepsilon}{3}=\varepsilon$。</p></div></details>
`
},
{
  id: 27, tier: 4, chapter: '第 1 章', title: '函数的基础概念',
  hook: '定义域是送分题；复合函数先看内层值域落在外层定义域里。',
  minutes: 4,
  tags: ['定义域', '复合函数', '反函数'],
  body: String.raw`
<p class="lead">函数基础本身不难，但它是所有题的地基。定义域求错，后面求导、积分全白做。</p>

<div class="callout"><span class="co-label">一句话</span><p>先看四个限制：分母不为 0、偶次根号内非负、对数真数为正、反三角的变量在 $[-1,1]$。</p></div>

<h3>定义域四查</h3>
<div class="table-wrap"><table>
<tr><th>结构</th><th>限制</th></tr>
<tr><td>$\frac{1}{g(x)}$</td><td>$g(x)\neq0$</td></tr>
<tr><td>$\sqrt[2n]{g(x)}$</td><td>$g(x)\ge0$</td></tr>
<tr><td>$\ln g(x)$</td><td>$g(x)>0$</td></tr>
<tr><td>$\arcsin g(x),\ \arccos g(x)$</td><td>$-1\le g(x)\le1$</td></tr>
<tr><td>$\tan x$</td><td>$x\neq\frac{\pi}{2}+k\pi$</td></tr>
</table></div>

<h3>复合函数：一层一层套</h3>
<div class="flow">
  <div class="flow-step"><b>x</b>先满足内层定义域</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>g(x)</b>算出的值要落在外层定义域</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>f(g(x))</b>两个条件取交集</div>
</div>
<p>例：$f(x)=\sqrt{x-1}$，$g(x)=\ln(2-x)$，求 $f(g(x))$ 的定义域。</p>
<ol class="steps">
<li>内层要有定义：$2-x>0$，即 $x<2$。</li>
<li>外层要求 $\ln(2-x)\ge1$，即 $2-x\ge e$，$x\le2-e$。</li>
<li>取交集：$x\le2-e$。</li>
</ol>

<h3>反函数</h3>
<p>一一对应的函数才有反函数。求法：由 $y=f(x)$ 解出 $x=f^{-1}(y)$，再交换 $x,y$ 写成 $y=f^{-1}(x)$。图像关于直线 $y=x$ 对称。</p>
<p>例：$y=\ln(x+1)$，解出 $x=e^y-1$，交换得反函数 $y=e^x-1$。</p>

<h3>奇偶与周期</h3>
<p>奇函数：$f(-x)=-f(x)$，图像关于原点对称；偶函数：$f(-x)=f(x)$，图像关于 $y$ 轴对称。周期函数满足 $f(x+T)=f(x)$，最小正周期记为 $T$。</p>
<p>常见：$\sin x,\cos x$ 周期 $2\pi$；$\tan x$ 周期 $\pi$；$\sin x$ 奇，$\cos x$ 偶。</p>

<h3>初等函数</h3>
<p>幂函数、指数函数、对数函数、三角函数、反三角函数，以及它们的有限次复合，统称初等函数。期末只考“认定义域、判断奇偶、求复合”，不考深理论。</p>

<h3>易错点</h3>
<ul>
<li>复合函数定义域不是内层定义域，要两个条件取交集。</li>
<li>反函数要交换 $x,y$，不是只解出 $x$。</li>
<li>$\ln(x^2)$ 的定义域是 $x\neq0$，不是 $x>0$。</li>
<li>$\arcsin$ 的变量超出 $[-1,1]$ 直接无定义。</li>
</ul>

<details class="qa"><summary>自测：$f(x)=\sqrt{x-1}$，$g(x)=\ln(2-x)$，$f(g(x))$ 的定义域？</summary>
<div class="qa-body"><p>需要 $2-x>0$ 且 $\ln(2-x)\ge1$。</p>
<p>前者 $x<2$，后者 $2-x\ge e$ 即 $x\le2-e$。取交集得 $x\le2-e$。</p></div></details>
`
},
{
  id: 28, tier: 4, chapter: '各章', title: 'MATLAB 与建模应用',
  hook: '期末通常只考概念；会读题、会解释结果就够了。',
  minutes: 4,
  tags: ['建模', 'MATLAB', '应用题'],
  body: String.raw`
<p class="lead">这一块因学校而异。多数期末只考“建模步骤”和“结果解释”，不考编程细节。时间紧可以最后看，但别完全空着。</p>

<div class="callout"><span class="co-label">一句话</span><p>建模就是：把实际问题翻译成方程，解出来，再翻译回实际。写清假设和单位，比算出数字更重要。</p></div>

<h3>建模五步</h3>
<div class="flow">
  <div class="flow-step"><b>1. 问题</b>明确要问什么</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>2. 假设</b>简化现实，写清条件</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>3. 建模</b>列方程或函数</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>4. 求解</b>解析或数值</div>
  <span class="flow-arrow">→</span>
  <div class="flow-step"><b>5. 检验</b>回到实际解释</div>
</div>

<h3>两个经典模型</h3>
<h4>指数增长 / 衰减</h4>
<div class="formula-card">
$$\frac{dP}{dt}=rP\quad\Longrightarrow\quad P(t)=P_0e^{rt}$$
</div>
<p>$r>0$ 是增长（人口、复利），$r<0$ 是衰减（放射性、药物代谢）。</p>

<h4>牛顿冷却</h4>
<div class="formula-card">
$$\frac{dT}{dt}=-k(T-T_0)$$
$$T(t)=T_0+(T_{\text{初}}-T_0)e^{-kt}$$
</div>
<p>$T_0$ 是环境温度。物体越接近环境温度，降温越慢。</p>

<h3>最优化示例</h3>
<p>周长固定为 $L$ 的矩形，求最大面积。设长 $x$、宽 $\frac{L}{2}-x$，面积 $S=x\left(\frac{L}{2}-x\right)$。</p>
<p>$S'=\frac{L}{2}-2x=0$ 得 $x=\frac{L}{4}$，此时长等于宽，是正方形，最大面积 $\frac{L^2}{16}$。</p>

<h3>MATLAB 常用命令（了解）</h3>
<div class="table-wrap"><table>
<tr><th>要做的事</th><th>命令</th></tr>
<tr><td>求极限</td><td><code>limit(f, x, a)</code></td></tr>
<tr><td>求导</td><td><code>diff(f, x)</code></td></tr>
<tr><td>求积分</td><td><code>int(f, x, a, b)</code></td></tr>
<tr><td>解微分方程</td><td><code>dsolve(eqn, cond)</code></td></tr>
</table></div>
<p>命令记不住没关系，考场上把“符号计算”四个字写出来，说明思路即可。</p>

<h3>易错点</h3>
<ul>
<li>不写假设直接列式，老师无法判断模型是否合理。</li>
<li>单位不统一，米和厘米混用。</li>
<li>算出负数长度、负时间不检查，直接交卷。</li>
<li>只给数学答案，没有回到实际情境解释。</li>
</ul>

<details class="qa"><summary>自测：人口按 $P'=0.02P$ 增长，初始 100 万，10 年后约多少？</summary>
<div class="qa-body"><p>$P(t)=100e^{0.02t}$（万），$P(10)=100e^{0.2}\approx122.1$ 万。</p></div></details>
`
}
]);
