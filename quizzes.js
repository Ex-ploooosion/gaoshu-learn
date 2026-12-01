/* 随堂闯关题库
 * 结构：window.QUIZZES[课程 id] = [ 关, 关 ... ]
 * 每关 3 步；每步 3 个选项，其中恰好 1 个 ok，另外 2 个带 why（点错时显示原因）。
 * 正确项可带 tip，作为通关这一小步的补充说明。
 */
window.QUIZZES = {
  1: [
    {
      name: '等价无穷小，别乱换',
      done: '乘除才能换，加减先变形——这条底线守住了。',
      steps: [
        {
          q: '关于等价无穷小替换，下面哪句是对的？',
          options: [
            {
              t: '只能在乘除的因子里替换；加减里直接换会丢精度',
              ok: true,
              tip: '记住：替换的是“因子”，不是“项”。'
            },
            {
              t: '只要 $x\\to0$，任何位置都能把 $\\sin x$ 换成 $x$',
              why: '加减里两项一起换，可能正好抵消，把真正决定阶数的项丢掉。比如 $x-\\sin x$ 换成 $x-x=0$，实际它和 $\\frac{x^3}{6}$ 同阶。'
            },
            {
              t: '等价替换只对 $\\sin x$、$\\tan x$ 这类三角函数有效',
              why: '$e^x-1$、$\\ln(1+x)$、$1-\\cos x$ 都有等价无穷小。替换是一大类函数的通用手段，不是三角函数专属。'
            }
          ]
        },
        {
          q: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^3}$。',
          options: [
            {
              t: '$\\dfrac12$',
              ok: true,
              tip: '$\\tan x-\\sin x\\sim\\dfrac{x^3}{2}$，这就是加减里不能直接换的原因。'
            },
            {
              t: '$0$',
              why: '把 $\\tan x$、$\\sin x$ 都换成 $x$，分子成了 $0$——加减替换把 $x^3$ 项整个丢掉了。'
            },
            {
              t: '$\\dfrac16$',
              why: '只展开 $\\sin x\\approx x-\\dfrac{x^3}{6}$，却把 $\\tan x$ 还当成 $x$，漏了 $\\tan x$ 的 $\\dfrac{x^3}{3}$。两项一减正好是 $\\dfrac{x^3}{2}$。'
            }
          ]
        },
        {
          q: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x-x}{x^3}$。',
          options: [
            {
              t: '$-\\dfrac16$',
              ok: true,
              tip: '展开到三阶：$\\sin x=x-\\dfrac{x^3}{6}+o(x^3)$。'
            },
            {
              t: '$0$',
              why: '又是加减替换：$\\sin x$ 换 $x$，得 $x-x=0$。实际分子是 $x^3$ 阶，答案不是 $0$。'
            },
            {
              t: '$\\dfrac16$',
              why: '展开对了但符号反了：$\\sin x-x\\approx-\\dfrac{x^3}{6}$。分子是“$\\sin x$ 减 $x$”，不是“$x$ 减 $\\sin x$”。'
            }
          ]
        }
      ]
    },
    {
      name: '洛必达与幂指型',
      done: '先确认类型，再动笔——洛必达不是万能钥匙。',
      steps: [
        {
          q: '用洛必达法则之前，必须确认的是什么？',
          options: [
            {
              t: '分子分母同时趋于 $0$ 或同时趋于 $\\infty$，且求导后的比值极限存在',
              ok: true,
              tip: '四步决策的顺序别倒：先代入，能算出确定的数就直接写答案。'
            },
            {
              t: '函数在这点连续就行',
              why: '连续只是很多定理的前提。洛必达要的是“未定式”，连续不等于未定式。'
            },
            {
              t: '分子分母都可导就行',
              why: '可导还不够。$\\dfrac{x^2\\sin(1/x)}{x}$ 在 $0$ 附近可导，但求导后比值极限不存在，洛必达失效——原极限其实是 $0$。'
            }
          ]
        },
        {
          q: '求 $\\lim\\limits_{x\\to0}(1+2x)^{1/x}$。',
          options: [
            {
              t: '$e^2$',
              ok: true,
              tip: '$1^\\infty$ 型先取对数：$\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+2x)}{x}=2$，所以极限是 $e^2$。'
            },
            {
              t: '$1$',
              why: '把 $1^\\infty$ 当普通幂直接代 $1$。底数趋近 $1$ 的 $1^\\infty$ 型都可能不是 $1$，必须取对数。'
            },
            {
              t: '$e$',
              why: '套 $e^u$ 时漏了指数里的 $\\dfrac1x$：应该是 $e^{\\lim 2x\\cdot\\frac1x}=e^2$，不是 $e$。'
            }
          ]
        },
        {
          q: '求 $\\lim\\limits_{x\\to0}(\\cos x)^{1/x^2}$。',
          options: [
            {
              t: '$e^{-1/2}$',
              ok: true,
              tip: '取对数：$\\dfrac{\\ln\\cos x}{x^2}\\to-\\dfrac12$。'
            },
            {
              t: '$1$',
              why: '底数 $\\cos0=1$，又把 $1^\\infty$ 直接当成 $1$。幂指型先取对数，别直接代。'
            },
            {
              t: '$e^{-1}$',
              why: '取对数后 $\\ln\\cos x\\sim-\\dfrac{x^2}{2}$，除以 $x^2$ 得 $-\\dfrac12$；漏掉 $\\dfrac12$ 才会得到 $e^{-1}$。'
            }
          ]
        }
      ]
    }
  ],

  6: [
    {
      name: '极值、拐点别混',
      done: '导数为 0 只是线索，符号和凹凸才是判决书。',
      steps: [
        {
          q: '$f\'(x_0)=0$ 是“$x_0$ 为极值点”的什么条件？',
          options: [
            {
              t: '既不充分也不必要',
              ok: true,
              tip: '反例：$x^3$ 在 $0$ 处（不充分），$|x|$ 在 $0$ 处（不必要）。'
            },
            {
              t: '充分条件',
              why: '反例 $f(x)=x^3$：$f\'(0)=0$，但两侧都递增，$0$ 不是极值点。'
            },
            {
              t: '必要条件',
              why: '极值点也可以在导数不存在处取得。比如 $y=|x|$ 在 $x=0$ 是极小值点，却没有导数。'
            }
          ]
        },
        {
          q: '$f(x)=x^3$ 在 $x=0$ 处是什么点？',
          options: [
            {
              t: '不是极值点，但是拐点',
              ok: true,
              tip: '$f\'(x)=3x^2\\ge0$，函数单调递增；凹凸性在 $x=0$ 改变了。'
            },
            {
              t: '极小值点',
              why: '$f\'(0)=0$ 只是驻点。看符号：$f\'(x)=3x^2$ 在 $0$ 两侧都为正，函数一直递增，没有极值。'
            },
            {
              t: '极大值点',
              why: '同上，$3x^2\\ge0$ 恒成立，$x=0$ 两侧都递增，既不是极大也不是极小。'
            }
          ]
        },
        {
          q: '$f(x)=x^4$ 在 $x=0$ 处是什么点？',
          options: [
            {
              t: '极小值点',
              ok: true,
              tip: '$f\'\'(0)=0$ 不代表没有极值，要看一阶导数的符号变化。'
            },
            {
              t: '拐点',
              why: '拐点要求凹凸性改变；$f\'\'(x)=12x^2\\ge0$，两侧都凹，$x=0$ 不是拐点。'
            },
            {
              t: '什么都不是',
              why: '$f\'(x)=4x^3$ 在 $0$ 左侧为负、右侧为正，函数先减后增，所以是极小值点。'
            }
          ]
        }
      ]
    },
    {
      name: '闭区间最值',
      done: '端点 + 驻点，一个都不能漏。',
      steps: [
        {
          q: '求 $f(x)$ 在闭区间 $[a,b]$ 上的最值，正确做法是？',
          options: [
            {
              t: '比较区间内所有驻点、不可导点和两个端点的函数值',
              ok: true,
              tip: '最值只可能在“导数零点、导数不存在点、端点”这三类位置。'
            },
            {
              t: '只比较驻点的函数值',
              why: '端点也可能取到最值。$f(x)=x$ 在 $[0,1]$ 上没有驻点，最大值和最小值都在端点。'
            },
            {
              t: '只比较两个端点',
              why: '驻点可能更低或更高。$f(x)=x^2$ 在 $[-1,2]$ 上，最小值 $0$ 在驻点 $x=0$ 处。'
            }
          ]
        },
        {
          q: '$f(x)=x^3-3x$ 在 $[0,2]$ 上的最小值是？',
          options: [
            {
              t: '$-2$',
              ok: true,
              tip: '驻点 $x=1$ 处 $f(1)=-2$；端点 $f(0)=0$、$f(2)=2$。'
            },
            {
              t: '$0$',
              why: '只代了端点 $f(0)=0$，漏掉驻点 $x=1$：$f(1)=-2$ 更小。'
            },
            {
              t: '$2$',
              why: '把端点 $f(2)=2$ 当成了最小值，它其实是最大值。最值要把端点和驻点一起比。'
            }
          ]
        },
        {
          q: '曲线 $y=\\dfrac{2x+1}{x-1}$ 的渐近线是？',
          options: [
            {
              t: '垂直渐近线 $x=1$，水平渐近线 $y=2$',
              ok: true,
              tip: '分母零点给垂直；最高次项系数之比给水平。'
            },
            {
              t: '只有垂直渐近线 $x=1$',
              why: '只看了分母零点。$x\\to\\infty$ 时 $y\\to2$，还有一条水平渐近线。'
            },
            {
              t: '只有水平渐近线 $y=2$',
              why: '只看了无穷远处。$x\\to1$ 时函数趋于无穷，还有一条垂直渐近线。'
            }
          ]
        }
      ]
    }
  ],

  9: [
    {
      name: '条件写全再动笔',
      done: '三个条件缺一不可，端点也骗不了人。',
      steps: [
        {
          q: '罗尔定理的三个条件是？',
          options: [
            {
              t: '闭区间连续、开区间可导、两端函数值相等',
              ok: true,
              tip: '条件写全再找 $\\xi$，证明题的第一分就在这里。'
            },
            {
              t: '连续、可导、存在 $\\xi$ 使 $f\'(\\xi)=0$',
              why: '把结论当条件了。$\\xi$ 的存在是定理要证明的结果，不是前提。'
            },
            {
              t: '只要闭区间上连续',
              why: '少了开区间可导和端点相等。$f(x)=x$ 在 $[0,1]$ 连续，但端点不等，导数为 $0$ 的点不存在。'
            }
          ]
        },
        {
          q: '$f(x)=|x|$ 在 $[-1,1]$ 上能用罗尔定理吗？',
          options: [
            {
              t: '不能，$x=0$ 处不可导',
              ok: true,
              tip: '尖点就是罗尔定理的经典反例。'
            },
            {
              t: '能，两端函数值相等',
              why: '端点相等只是三个条件之一。$|x|$ 在 $0$ 处没有导数，开区间可导不满足。'
            },
            {
              t: '能，因为函数连续',
              why: '连续只是条件之一。$x=0$ 是尖点，不可导，定理失效。'
            }
          ]
        },
        {
          q: '$f(x)=x^2$ 在 $[0,1]$ 上，拉格朗日中值定理中的 $\\xi$ 等于？',
          options: [
            {
              t: '$\\dfrac12$',
              ok: true,
              tip: '解 $f\'(\\xi)=\\dfrac{f(1)-f(0)}{1-0}=1$，即 $2\\xi=1$。'
            },
            {
              t: '$1$',
              why: '把右端点当成了 $\\xi$。$\\xi$ 必须在开区间内，而且要让导数值等于割线斜率。'
            },
            {
              t: '$0$',
              why: '左端点也不在开区间内。解 $2\\xi=1$ 得 $\\xi=\\dfrac12$。'
            }
          ]
        }
      ]
    },
    {
      name: '辅助函数怎么构造',
      done: '看到 $f\'+f$，先想 $e^x$；看到 $f\'-f$，先想 $e^{-x}$。',
      steps: [
        {
          q: '要证 $f\'(\\xi)+f(\\xi)=0$，应该构造哪个辅助函数？',
          options: [
            {
              t: '$F(x)=e^x f(x)$',
              ok: true,
              tip: '$F\'=e^x(f\'+f)$，$F\'(\\xi)=0$ 正好给出结论。'
            },
            {
              t: '$F(x)=\\dfrac{f(x)}{e^x}$',
              why: '求导得 $e^{-x}(f\'-f)$，对应的是 $f\'-f=0$，符号反了。'
            },
            {
              t: '$F(x)=xf(x)$',
              why: '求导得 $f+xf\'$，多出来的是 $x$ 不是 $1$，凑不出 $f\'+f$。'
            }
          ]
        },
        {
          q: '要证 $f\'(\\xi)-f(\\xi)=0$，应该构造哪个辅助函数？',
          options: [
            {
              t: '$F(x)=e^{-x}f(x)$',
              ok: true,
              tip: '$F\'=e^{-x}(f\'-f)$。'
            },
            {
              t: '$F(x)=e^x f(x)$',
              why: '这是 $f\'+f=0$ 的辅助函数，符号不对。'
            },
            {
              t: '$F(x)=f(x)-x$',
              why: '求导得 $f\'-1$，和 $f\'-f$ 完全不是一回事。'
            }
          ]
        },
        {
          q: '要证 $\\xi f\'(\\xi)-f(\\xi)=0$，应该构造哪个辅助函数？',
          options: [
            {
              t: '$F(x)=\\dfrac{f(x)}{x}$',
              ok: true,
              tip: '$F\'=\\dfrac{xf\'-f}{x^2}$，分母不为零时括号为零就得到结论。'
            },
            {
              t: '$F(x)=xf(x)$',
              why: '求导得 $f+xf\'$，是加号；结论要的是 $xf\'-f$。'
            },
            {
              t: '$F(x)=f(x)-x$',
              why: '求导只有 $f\'-1$，根本没有 $f$ 项。'
            }
          ]
        }
      ]
    }
  ],

  2: [
    {
      name: '复合函数：内层别忘了',
      done: '从外到内，一层一层乘，别跳步。',
      steps: [
        {
          q: String.raw`求 $(\sin 2x)'$。`,
          options: [
            { t: String.raw`$2\cos 2x$`, ok: true, tip: String.raw`外层 $\sin u$ 求导得 $\cos u$，再乘内层 $u=2x$ 的导数 2。` },
            { t: String.raw`$\cos 2x$`, why: String.raw`漏乘内层导数。链式法则要乘 $u=2x$ 的导数 2。` },
            { t: String.raw`$2\cos x$`, why: String.raw`内层没换回来：外层求导后是 $\cos 2x$，不是 $\cos x$。` }
          ]
        },
        {
          q: String.raw`求 $(e^{x^2})'$。`,
          options: [
            { t: String.raw`$2xe^{x^2}$`, ok: true, tip: String.raw`外层 $e^u$ 求导还是 $e^u$，再乘内层 $x^2$ 的导数 $2x$。` },
            { t: String.raw`$e^{x^2}$`, why: String.raw`漏乘内层导数 $2x$。` },
            { t: String.raw`$2xe^{2x}$`, why: String.raw`把指数当成了 $2x$。内层是 $x^2$，求导得 $2x$，但指数本身仍是 $x^2$。` }
          ]
        },
        {
          q: String.raw`求 $(\ln\cos x)'$。`,
          options: [
            { t: String.raw`$-\tan x$`, ok: true, tip: String.raw`$\frac{1}{\cos x}\cdot(-\sin x)=-\tan x$。` },
            { t: String.raw`$\frac{1}{\cos x}$`, why: String.raw`漏乘内层 $\cos x$ 的导数 $-\sin x$。` },
            { t: String.raw`$\tan x$`, why: String.raw`数值对了但符号反了：内层导数 $-\sin x$ 带负号，结果是 $-\tan x$。` }
          ]
        }
      ]
    },
    {
      name: '隐函数、参数方程、取对数',
      done: '结构认出来，公式就不用死背。',
      steps: [
        {
          q: String.raw`方程 $x^2+y^2=1$ 确定了 $y$ 是 $x$ 的函数，求 $y'$。`,
          options: [
            { t: String.raw`$-\frac{x}{y}$`, ok: true, tip: String.raw`两边对 $x$ 求导：$2x+2yy'=0$，解出 $y'$。` },
            { t: String.raw`$\frac{x}{y}$`, why: String.raw`符号反了：$2x+2yy'=0$ 移项后是 $2yy'=-2x$。` },
            { t: String.raw`$-2x$`, why: String.raw`把 $y$ 当常数了。遇到 $y$ 要用链式法则，多乘一个 $y'$。` }
          ]
        },
        {
          q: String.raw`参数方程 $x=t^2,\ y=t^3$，求 $\frac{dy}{dx}$。`,
          options: [
            { t: String.raw`$\frac{3t}{2}$`, ok: true, tip: String.raw`$\frac{dy/dt}{dx/dt}=\frac{3t^2}{2t}$，约分得 $\frac{3t}{2}$。` },
            { t: String.raw`$3t^2$`, why: String.raw`只算了 $\frac{dy}{dt}$，忘了除以 $\frac{dx}{dt}=2t$。` },
            { t: String.raw`$3t$`, why: String.raw`约分时把 2 丢了：$\frac{3t^2}{2t}=\frac{3t}{2}$。` }
          ]
        },
        {
          q: String.raw`同一参数方程，求 $\frac{d^2y}{dx^2}$。`,
          options: [
            { t: String.raw`$\frac{3}{4t}$`, ok: true, tip: String.raw`先把一阶导 $\frac{3t}{2}$ 对 $t$ 求导得 $\frac32$，再除以 $\frac{dx}{dt}=2t$。` },
            { t: String.raw`$\frac32$`, why: String.raw`对 $t$ 求导后忘了再除一次 $\frac{dx}{dt}=2t$。` },
            { t: String.raw`$\frac{3t}{2}$`, why: String.raw`把一阶导当成了二阶导。二阶导要在 $t$ 导数的基础上再除以 $x'(t)$。` }
          ]
        }
      ]
    }
  ],

  3: [
    {
      name: '凑微分：系数要配平',
      done: '积分表 + 凑微分，八成的不定积分都能拿下。',
      steps: [
        {
          q: String.raw`求 $\int e^{2x}dx$。`,
          options: [
            { t: String.raw`$\frac12 e^{2x}+C$`, ok: true, tip: String.raw`$(e^{2x})'=2e^{2x}$，所以积分要除以 2。` },
            { t: String.raw`$e^{2x}+C$`, why: String.raw`系数没配平。$e^{2x}$ 求导会多出 2，积分要补 $\frac12$。` },
            { t: String.raw`$\frac12 e^{2x}$`, why: String.raw`漏了 $+C$。不定积分是一族曲线，填空题会直接扣分。` }
          ]
        },
        {
          q: String.raw`求 $\int xe^{x^2}dx$。`,
          options: [
            { t: String.raw`$\frac12 e^{x^2}+C$`, ok: true, tip: String.raw`$x\,dx=\frac12 d(x^2)$，凑成 $\frac12\int e^u du$。` },
            { t: String.raw`$e^{x^2}+C$`, why: String.raw`漏了 $\frac12$：$(x^2)'=2x$，而分子只有 $x$。` },
            { t: String.raw`$\frac{x^2}{2}e^{x^2}+C$`, why: String.raw`把 $x$ 当成普通幂函数积了。这里 $x$ 是用来凑 $d(x^2)$ 的。` }
          ]
        },
        {
          q: String.raw`求 $\int \frac{1}{x}dx$。`,
          options: [
            { t: String.raw`$\ln|x|+C$`, ok: true, tip: String.raw`基本积分表：$\int \frac1x dx=\ln|x|+C$，绝对值不能省。` },
            { t: String.raw`$\ln x+C$`, why: String.raw`漏了绝对值。$x$ 取负时 $\ln x$ 没有定义。` },
            { t: String.raw`$-\frac{1}{x^2}+C$`, why: String.raw`把积分当成了求导：$(\frac1x)'=-\frac1{x^2}$，方向反了。` }
          ]
        }
      ]
    },
    {
      name: '换元与分部',
      done: '根号用三角换元，两类函数相乘用分部。',
      steps: [
        {
          q: String.raw`求 $\int\sqrt{1-x^2}dx$，令 $x=\sin t$ 后变成？`,
          options: [
            { t: String.raw`$\int\cos^2t\,dt$`, ok: true, tip: String.raw`$\sqrt{1-\sin^2t}=\cos t$，$dx=\cos t\,dt$，乘起来是 $\cos^2t$。` },
            { t: String.raw`$\int\cos t\,dt$`, why: String.raw`漏了一个 $\cos t$：根号给一个，$dx=\cos t\,dt$ 又给一个。` },
            { t: String.raw`$\int\sin^2t\,dt$`, why: String.raw`根号里是 $1-\sin^2t=\cos^2t$，不是 $\sin^2t$。` }
          ]
        },
        {
          q: String.raw`求 $\int xe^x dx$。`,
          options: [
            { t: String.raw`$(x-1)e^x+C$`, ok: true, tip: String.raw`取 $u=x,\ dv=e^xdx$：$xe^x-\int e^xdx$。` },
            { t: String.raw`$xe^x+C$`, why: String.raw`漏减了 $\int v\,du=\int e^xdx$。` },
            { t: String.raw`$\frac{x^2}{2}e^x+C$`, why: String.raw`把 $x$ 单独积分了。分部积分是 $uv-\int v\,du$，不是两个积分相乘。` }
          ]
        },
        {
          q: String.raw`求 $\int\ln x\,dx$。`,
          options: [
            { t: String.raw`$x\ln x-x+C$`, ok: true, tip: String.raw`取 $u=\ln x,\ dv=dx$：$x\ln x-\int 1\,dx$。` },
            { t: String.raw`$x\ln x+C$`, why: String.raw`漏减了 $\int x\cdot\frac1x dx=\int 1\,dx$。` },
            { t: String.raw`$\frac1x+C$`, why: String.raw`把 $\ln x$ 和 $\frac1x$ 的导数关系弄反了。` }
          ]
        }
      ]
    }
  ],

  4: [
    {
      name: '换元必换限',
      done: '换元不换限，是定积分最常见的丢分点。',
      steps: [
        {
          q: String.raw`求 $\int_0^1 x\sqrt{1-x^2}dx$，令 $u=1-x^2$ 后，积分限变成？`,
          options: [
            { t: String.raw`从 1 到 0`, ok: true, tip: String.raw`$x=0\Rightarrow u=1$，$x=1\Rightarrow u=0$。换限后不用回代。` },
            { t: String.raw`从 0 到 1`, why: String.raw`没换限。新变量要用新上下限，否则算出来的值不对。` },
            { t: String.raw`从 1 到 1`, why: String.raw`把 $x=1$ 代错了：$u=1-1^2=0$，不是 1。` }
          ]
        },
        {
          q: String.raw`接上题，积分值等于？`,
          options: [
            { t: String.raw`$\frac13$`, ok: true, tip: String.raw`$du=-2x\,dx$，原式 $=\frac12\int_1^0\sqrt u\,du=\frac12\cdot\frac23=\frac13$。` },
            { t: String.raw`$-\frac13$`, why: String.raw`换限时上下限反了，但负号已经抵消：$du=-2x\,dx$ 把方向反了回来。` },
            { t: String.raw`$\frac12$`, why: String.raw`配平系数错了：$x\,dx=-\frac12 du$，还要乘 $\int_0^1\sqrt u\,du=\frac23$。` }
          ]
        },
        {
          q: String.raw`$\int_{-1}^{1}x^3\cos x\,dx=$？`,
          options: [
            { t: String.raw`$0$`, ok: true, tip: String.raw`$x^3\cos x$ 是奇函数，对称区间积分直接为 0。` },
            { t: String.raw`$2\int_0^1x^3\cos x\,dx$`, why: String.raw`把它当偶函数了。$x^3$ 是奇函数，乘 $\cos x$（偶）仍是奇函数。` },
            { t: String.raw`$1$`, why: String.raw`不需要硬算。先看奇偶性，对称区间上奇函数积分为 0。` }
          ]
        }
      ]
    },
    {
      name: '变上限积分与点火公式',
      done: '上限是复合函数时，别忘乘内层导数。',
      steps: [
        {
          q: String.raw`$F(x)=\int_0^{x^2}\sin t\,dt$，求 $F'(x)$。`,
          options: [
            { t: String.raw`$2x\sin(x^2)$`, ok: true, tip: String.raw`上限 $x^2$ 代进去，再乘内层导数 $2x$。` },
            { t: String.raw`$\sin(x^2)$`, why: String.raw`漏乘内层导数 $2x$。` },
            { t: String.raw`$2x\sin x$`, why: String.raw`上限代错了：上限是 $x^2$，要代进 $\sin$ 里。` }
          ]
        },
        {
          q: String.raw`$\int_0^{\pi/2}\sin^2x\,dx=$？`,
          options: [
            { t: String.raw`$\frac{\pi}{4}$`, ok: true, tip: String.raw`Wallis：$n=2$ 偶，$\frac{1!!}{2!!}\cdot\frac{\pi}{2}=\frac{\pi}{4}$。` },
            { t: String.raw`$\frac{\pi}{2}$`, why: String.raw`漏了系数 $\frac{(n-1)!!}{n!!}=\frac12$。` },
            { t: String.raw`$\frac12$`, why: String.raw`忘了偶数情形还要乘 $\frac{\pi}{2}$。` }
          ]
        },
        {
          q: String.raw`$\int_0^{\pi/2}\sin^3x\,dx=$？`,
          options: [
            { t: String.raw`$\frac23$`, ok: true, tip: String.raw`奇数情形：$\frac{(n-1)!!}{n!!}=\frac{2!!}{3!!}=\frac23$，不乘 $\frac{\pi}{2}$。` },
            { t: String.raw`$\frac{\pi}{3}$`, why: String.raw`奇数情形不乘 $\frac{\pi}{2}$。$\frac23\cdot\frac{\pi}{2}=\frac{\pi}{3}$ 是错的。` },
            { t: String.raw`$\frac13$`, why: String.raw`系数算错了：$(n-1)!!=2!!=2$，$n!!=3!!=3$，结果是 $\frac23$。` }
          ]
        }
      ]
    }
  ],

  5: [
    {
      name: '面积：上减下',
      done: '先画图、求交点，再写积分。',
      steps: [
        {
          q: String.raw`$y=x$ 与 $y=x^2$ 在 $[0,1]$ 上围成的面积是？`,
          options: [
            { t: String.raw`$\frac16$`, ok: true, tip: String.raw`上减下：$\int_0^1(x-x^2)dx=\frac12-\frac13=\frac16$。` },
            { t: String.raw`$\frac13$`, why: String.raw`只积了下面的 $x^2$，漏了上方的 $x$。` },
            { t: String.raw`$\frac12$`, why: String.raw`只积了上方的 $x$，忘了减去下方的 $x^2$。` }
          ]
        },
        {
          q: '求两曲线围成的面积，第一步应该做什么？',
          options: [
            { t: '联立求交点，定出上下限', ok: true, tip: '交点决定积分区间，也帮你判断谁在上、谁在下。' },
            { t: String.raw`直接取 $[0,1]$ 积分`, why: '上下限不是题目给的。必须先联立求交点，不同题目区间不一样。' },
            { t: '先对两条曲线分别求导', why: '面积用积分，不用导数。先求交点、判断上下。' }
          ]
        },
        {
          q: String.raw`$y=\sin x$ 在 $[0,\pi]$ 上与 $x$ 轴围成的面积是？`,
          options: [
            { t: String.raw`$2$`, ok: true, tip: String.raw`$\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=2$。` },
            { t: String.raw`$0$`, why: String.raw`把 $(0,\pi)$ 当成了对称区间。$\sin x$ 在这里一直是正的，不会抵消。` },
            { t: String.raw`$1$`, why: String.raw`只算了 $[0,\frac{\pi}{2}]$ 那一半。` }
          ]
        }
      ]
    },
    {
      name: '旋转体：认准轴',
      done: '绕 x 轴是圆盘，半径是 |y|。',
      steps: [
        {
          q: String.raw`$y=\sqrt{x}$ 在 $[0,1]$ 上绕 $x$ 轴旋转，体积是？`,
          options: [
            { t: String.raw`$\frac{\pi}{2}$`, ok: true, tip: String.raw`$V=\pi\int_0^1(\sqrt x)^2dx=\pi\int_0^1 x\,dx=\frac{\pi}{2}$。` },
            { t: String.raw`$\frac{2\pi}{3}$`, why: String.raw`忘了平方：直接积了 $\sqrt x$，得到 $\frac23$。圆盘半径要平方。` },
            { t: String.raw`$\frac{\pi}{4}$`, why: String.raw`把 $\int_0^1 x\,dx$ 算成了 $\frac14$。它其实是 $\frac12$。` }
          ]
        },
        {
          q: String.raw`$y=x^2$ 与 $y=x$ 围成的图形绕 $x$ 轴旋转，体积是？`,
          options: [
            { t: String.raw`$\frac{2\pi}{15}$`, ok: true, tip: String.raw`外半径 $x$、内半径 $x^2$：$\pi\int_0^1(x^2-x^4)dx=\frac{2\pi}{15}$。` },
            { t: String.raw`$\frac{\pi}{6}$`, why: String.raw`把面积 $\int(x-x^2)dx=\frac16$ 直接当成了体积，忘了平方和 $\pi$。` },
            { t: String.raw`$\frac{\pi}{15}$`, why: String.raw`少乘了 2：$\int_0^1x^2dx-\int_0^1x^4dx=\frac13-\frac15=\frac{2}{15}$。` }
          ]
        },
        {
          q: String.raw`极坐标面积公式 $A=\frac12\int_\alpha^\beta r^2(\theta)d\theta$，最容易漏的是什么？`,
          options: [
            { t: String.raw`系数 $\frac12$`, ok: true, tip: '扇形面积要除以 2，和圆面积里的系数对应。' },
            { t: '把 $r$ 平方', why: String.raw`平方不能漏。$r^2$ 才是面积元里的半径平方。` },
            { t: String.raw`乘 $\pi$`, why: String.raw`极坐标面积没有 $\pi$；$\pi$ 只在整圆 $r=a$ 时由积分自然得到。` }
          ]
        }
      ]
    }
  ],

  7: [
    {
      name: '分离变量与齐次',
      done: '先认类型，再选招式。',
      steps: [
        {
          q: String.raw`求 $y'=xy$ 的通解。`,
          options: [
            { t: String.raw`$y=Ce^{x^2/2}$`, ok: true, tip: String.raw`$\frac{dy}{y}=x\,dx$，积分得 $\ln|y|=\frac{x^2}{2}+C_1$。` },
            { t: String.raw`$y=Ce^{x^2}$`, why: String.raw`积分时漏了 $\frac12$：$\int x\,dx=\frac{x^2}{2}$。` },
            { t: String.raw`$y=\frac{x^2}{2}+C$`, why: String.raw`把 $y'$ 当成 $y$ 直接积了，这是最典型的错误。` }
          ]
        },
        {
          q: String.raw`方程 $y'=\frac{x+y}{x}$ 应该令什么？`,
          options: [
            { t: String.raw`$u=\frac{y}{x}$`, ok: true, tip: String.raw`右端是 $\frac{y}{x}$ 的函数，属于齐次方程。` },
            { t: String.raw`$u=\frac{x}{y}$`, why: String.raw`方向反了：方程里的组合是 $\frac{y}{x}=1+u$。` },
            { t: String.raw`$u=x+y$`, why: String.raw`齐次方程的标志是能写成 $\frac{y}{x}$ 的函数，不是 $x+y$。` }
          ]
        },
        {
          q: String.raw`求 $y'=\frac{y}{x}$ 的通解。`,
          options: [
            { t: String.raw`$y=Cx$`, ok: true, tip: String.raw`$\frac{dy}{y}=\frac{dx}{x}$，积分得 $\ln|y|=\ln|x|+C_1$。` },
            { t: String.raw`$y=Ce^x$`, why: String.raw`把右端当成了 $y$，没有分离出 $\frac{dx}{x}$。` },
            { t: String.raw`$y=x+C$`, why: String.raw`漏了对数：积分后是指数关系，不是简单的加法。` }
          ]
        }
      ]
    },
    {
      name: '一阶线性与伯努利',
      done: '公式套对，常数别丢。',
      steps: [
        {
          q: String.raw`求 $y'+y=e^x$ 的通解。`,
          options: [
            { t: String.raw`$y=\frac{e^x}{2}+Ce^{-x}$`, ok: true, tip: String.raw`$P=1,\ Q=e^x$：$y=e^{-x}(\frac{e^{2x}}{2}+C)$。` },
            { t: String.raw`$y=e^x+Ce^{-x}$`, why: String.raw`积分时漏了 $\frac12$：$\int e^{2x}dx=\frac12e^{2x}$。` },
            { t: String.raw`$y=\frac{e^x}{2}+C$`, why: '漏了齐次部分 $Ce^{-x}$。一阶线性方程的通解包含两个部分。' }
          ]
        },
        {
          q: String.raw`一阶线性公式里的 $\int P\,dx$ 要不要加积分常数？`,
          options: [
            { t: '不加，常数最后由 $C$ 统一表示', ok: true, tip: '积分因子只差一个常数倍，不影响结果，最后统一并入 $C$。' },
            { t: '要加，写成 $+C_1$', why: '加了也会被后面的 $C$ 吸收，反而增加计算量。' },
            { t: String.raw`必须加 $\ln C$`, why: '没有这个规定。积分常数统一由通解里的 $C$ 表示。' }
          ]
        },
        {
          q: String.raw`伯努利方程 $y'+y=y^2$，应令 $z=$？`,
          options: [
            { t: String.raw`$y^{-1}$`, ok: true, tip: String.raw`$n=2$，$z=y^{1-n}=y^{-1}$。` },
            { t: String.raw`$y^2$`, why: String.raw`指数取反了：$z=y^{1-n}=y^{-1}$，不是 $y^n$。` },
            { t: String.raw`$y'$`, why: String.raw`$y'$ 是导数，不是代换。伯努利要把 $y$ 的幂次换成 $z$。` }
          ]
        }
      ]
    }
  ],

  8: [
    {
      name: '特征根与齐次通解',
      done: '三种根，三种写法，别混。',
      steps: [
        {
          q: String.raw`求 $y''-3y'+2y=0$ 的通解。`,
          options: [
            { t: String.raw`$C_1e^x+C_2e^{2x}$`, ok: true, tip: String.raw`特征方程 $r^2-3r+2=0$，根 $r=1,2$。` },
            { t: String.raw`$C_1e^{-x}+C_2e^{-2x}$`, why: String.raw`符号反了：$r^2-3r+2=(r-1)(r-2)$，根是 $1,2$。` },
            { t: String.raw`$(C_1+C_2x)e^x$`, why: String.raw`这是重根情形的写法。这里两个根不相等。` }
          ]
        },
        {
          q: String.raw`特征方程 $r^2+2r+1=0$，齐次通解是？`,
          options: [
            { t: String.raw`$(C_1+C_2x)e^{-x}$`, ok: true, tip: String.raw`$r=-1$ 是二重根，要乘 $x$。` },
            { t: String.raw`$C_1e^{-x}+C_2e^{x}$`, why: String.raw`把重根当成了两个不同的根。重根只给一个解，第二个要乘 $x$。` },
            { t: String.raw`$C_1e^x+C_2xe^x$`, why: String.raw`根的符号错了：$r=-1$，不是 $1$。` }
          ]
        },
        {
          q: String.raw`特征根为 $\alpha\pm\beta i$ 时，齐次通解是？`,
          options: [
            { t: String.raw`$e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, ok: true, tip: String.raw`复根要取实部和虚部，外面乘 $e^{\alpha x}$。` },
            { t: String.raw`$C_1\cos\beta x+C_2\sin\beta x$`, why: String.raw`漏了实部指数 $e^{\alpha x}$。` },
            { t: String.raw`$e^{\beta x}(C_1\cos\alpha x+C_2\sin\alpha x)$`, why: String.raw`$\alpha$ 和 $\beta$ 的位置弄反了：$e^{\alpha x}$ 才是实部指数。` }
          ]
        }
      ]
    },
    {
      name: '特解怎么设',
      done: '看右端、看特征根，k 取重数。',
      steps: [
        {
          q: String.raw`求 $y''-3y'+2y=e^{3x}$ 的一个特解，应设？`,
          options: [
            { t: String.raw`$y^*=Ae^{3x}$`, ok: true, tip: String.raw`$\lambda=3$ 不是特征根（根是 1、2），$k=0$。` },
            { t: String.raw`$y^*=Axe^{3x}$`, why: String.raw`误判共振。3 不是特征根，不需要乘 $x$。` },
            { t: String.raw`$y^*=Ae^{2x}$`, why: String.raw`右端是 $e^{3x}$，特解的指数要跟着 $e^{3x}$ 设。` }
          ]
        },
        {
          q: String.raw`求 $y''+y=\sin x$ 的特解，应设？`,
          options: [
            { t: String.raw`$y^*=x(A\cos x+B\sin x)$`, ok: true, tip: String.raw`右端对应 $\pm i$，正好是特征根，要乘 $x$。` },
            { t: String.raw`$y^*=A\cos x+B\sin x$`, why: String.raw`漏乘 $x$。$\sin x$ 对应的 $\pm i$ 是特征根，直接设会解不出来。` },
            { t: String.raw`$y^*=Ax\sin x$`, why: String.raw`共振时 $\cos x$ 和 $\sin x$ 两项都要保留，不能只写 $\sin x$。` }
          ]
        },
        {
          q: String.raw`右端为 $e^x$，且 $1$ 是特征方程的单根，特解中的 $k$ 取？`,
          options: [
            { t: String.raw`$k=1$`, ok: true, tip: String.raw`单根乘一次 $x$，重根才乘 $x^2$。` },
            { t: String.raw`$k=0$`, why: String.raw`$k=0$ 对应“不是特征根”。$1$ 是单根，必须乘 $x$。` },
            { t: String.raw`$k=2$`, why: String.raw`$k=2$ 是二重根的情形，单根只乘一次。` }
          ]
        }
      ]
    }
  ],

  10: [
    {
      name: '连续：三件事缺一不可',
      done: '左极限、右极限、函数值，一个都不能少。',
      steps: [
        {
          q: String.raw`$f$ 在 $x_0$ 处连续的定义是？`,
          options: [
            { t: String.raw`$\lim_{x\to x_0}f(x)=f(x_0)$`, ok: true, tip: String.raw`函数值有定义、极限存在、两者相等，三件事合成这一句。` },
            { t: String.raw`$\lim_{x\to x_0}f(x)$ 存在`, why: String.raw`极限存在还不够，必须等于 $f(x_0)$。` },
            { t: '左极限等于右极限', why: String.raw`这只说明极限存在，还要等于函数值 $f(x_0)$。` }
          ]
        },
        {
          q: String.raw`$f(x)=\frac{|x|}{x}$ 在 $x=0$ 处是什么间断点？`,
          options: [
            { t: '跳跃间断点（第一类）', ok: true, tip: String.raw`左极限 $-1$、右极限 $1$，都存在但不相等。` },
            { t: '可去间断点', why: '可去要求左右极限相等。这里左边是 $-1$，右边是 $1$。' },
            { t: '无穷间断点', why: '两侧极限都是有限数，不是无穷大。' }
          ]
        },
        {
          q: String.raw`$f(x)=\sin\frac1x$ 在 $x=0$ 处是什么间断点？`,
          options: [
            { t: '振荡间断点（第二类）', ok: true, tip: '函数在 0 附近无限次振荡，极限不存在。' },
            { t: '无穷间断点', why: String.raw`$\sin\frac1x$ 始终在 $[-1,1]$ 内，不会趋于无穷。` },
            { t: '跳跃间断点', why: '跳跃要求左右极限都存在且不相等，这里极限根本不存在。' }
          ]
        }
      ]
    },
    {
      name: '间断点分类与分段求参',
      done: '先算左右极限，再对照定义分类。',
      steps: [
        {
          q: '第一类间断点的定义是？',
          options: [
            { t: '左右极限都存在', ok: true, tip: '可去和跳跃都属于第一类；至少一侧不存在的是第二类。' },
            { t: '至少一侧极限不存在', why: '这是第二类间断点的定义。' },
            { t: '极限存在但不等于函数值', why: '这只是可去间断点，不能概括整个第一类。' }
          ]
        },
        {
          q: String.raw`$f(x)=\frac{x^2-1}{x-1}$ 在 $x=1$ 处是什么间断点？`,
          options: [
            { t: '可去间断点', ok: true, tip: String.raw`约分后 $f(x)=x+1$，极限是 2，只是 $x=1$ 处没定义。` },
            { t: '跳跃间断点', why: '左右极限都等于 2，并没有跳开。' },
            { t: '无穷间断点', why: String.raw`分母的零可以被约掉，函数在 1 附近有有限极限。` }
          ]
        },
        {
          q: '分段函数在分界点连续，必须满足？',
          options: [
            { t: String.raw`左极限 = 右极限 = $f(x_0)$`, ok: true, tip: '连续的定义就是极限等于函数值，左右都要算。' },
            { t: '左极限 = 右极限', why: '这只能说明极限存在，还要等于分界点的函数值。' },
            { t: '左右导数相等', why: '那是可导的条件，连续不要求可导。' }
          ]
        }
      ]
    }
  ],

  11: [
    {
      name: '阶数的定义',
      done: '算比值极限，阶数自然见分晓。',
      steps: [
        {
          q: String.raw`若 $\lim\frac{\beta}{\alpha}=0$，则 $\beta$ 是 $\alpha$ 的？`,
          options: [
            { t: '高阶无穷小', ok: true, tip: '比值趋于 0，说明 β 比 α 更快趋近 0。' },
            { t: '低阶无穷小', why: '低阶对应比值趋于无穷，不是 0。' },
            { t: '同阶无穷小', why: '同阶要求比值趋于非零常数，不是 0。' }
          ]
        },
        {
          q: String.raw`当 $x\to0$，$1-\cos x$ 是 $x$ 的几阶无穷小？`,
          options: [
            { t: '2 阶', ok: true, tip: String.raw`$1-\cos x\sim\frac{x^2}{2}$，和 $x^2$ 同阶。` },
            { t: '1 阶', why: String.raw`$1-\cos x$ 展开从 $x^2$ 项开始，一阶项是 0。` },
            { t: '3 阶', why: String.raw`它的首项是 $\frac{x^2}{2}$，不是 $x^3$。` }
          ]
        },
        {
          q: String.raw`当 $x\to0$，$x-\sin x$ 是 $x$ 的几阶无穷小？`,
          options: [
            { t: '3 阶', ok: true, tip: String.raw`$x-\sin x\sim\frac{x^3}{6}$。` },
            { t: '1 阶', why: String.raw`把 $\sin x$ 换成 $x$ 会得到 0，说明一阶项正好抵消，要看更高阶。` },
            { t: '2 阶', why: String.raw`展开后 $x^2$ 项不存在，首项是 $x^3$。` }
          ]
        }
      ]
    },
    {
      name: '等价替换的边界',
      done: '乘除放心换，加减先变形。',
      steps: [
        {
          q: '关于等价无穷小替换，下面哪句对？',
          options: [
            { t: '只能替换乘除的因子', ok: true, tip: '加减里的项替换后可能抵消，要先把结构变成乘除。' },
            { t: '加减里也能随便换', why: String.raw`$x-\sin x$ 换成 $x-x=0$ 就错了，真实结果是 $\frac{x^3}{6}$ 阶。` },
            { t: String.raw`$\sin x\sim x$ 对任意 $x$ 都成立`, why: String.raw`等价关系依赖趋近点，只在 $x\to0$ 时成立。` }
          ]
        },
        {
          q: String.raw`求 $\lim_{x\to0}\frac{1-\cos x}{x\sin x}$。`,
          options: [
            { t: String.raw`$\frac12$`, ok: true, tip: String.raw`分子 $\sim\frac{x^2}{2}$，分母 $\sim x^2$，比值 $\frac12$。` },
            { t: String.raw`$0$`, why: String.raw`把分子替换成 0 了。$1-\cos x$ 的首项是 $\frac{x^2}{2}$，不能直接丢。` },
            { t: String.raw`$1$`, why: String.raw`系数漏了：分子是 $\frac{x^2}{2}$，不是 $x^2$，结果是 $\frac12$。` }
          ]
        },
        {
          q: String.raw`$3x^2$ 与 $x^2$（$x\to0$）是什么关系？`,
          options: [
            { t: '同阶', ok: true, tip: '比值是 3，非零常数，所以同阶。' },
            { t: '高阶', why: '比值是 3，不是 0，不能说高阶。' },
            { t: '等价', why: '等价要求比值趋于 1；这里比值是 3，只是同阶。' }
          ]
        }
      ]
    }
  ],

  12: [
    {
      name: '五个展开要背熟',
      done: '展开式的系数和阶数，一个都不能错。',
      steps: [
        {
          q: String.raw`$e^x$ 展开到 $x^2$ 项是？`,
          options: [
            { t: String.raw`$1+x+\frac{x^2}{2}+o(x^2)$`, ok: true, tip: String.raw`$e^x$ 的系数是 $\frac{1}{n!}$。` },
            { t: String.raw`$1+x+x^2+o(x^2)$`, why: String.raw`$x^2$ 项系数是 $\frac{1}{2!}=\frac12$，不是 1。` },
            { t: String.raw`$1+x+o(x)$`, why: String.raw`只展到一阶，求 $x^2$ 阶极限时不够用。` }
          ]
        },
        {
          q: String.raw`$\sin x$ 展开到 $x^3$ 项是？`,
          options: [
            { t: String.raw`$x-\frac{x^3}{6}+o(x^3)$`, ok: true, tip: String.raw`$\sin x$ 只有奇次项，符号交替。` },
            { t: String.raw`$x+\frac{x^3}{6}+o(x^3)$`, why: String.raw`符号反了：$\sin x$ 的 $x^3$ 项是负的。` },
            { t: String.raw`$x-\frac{x^3}{3}+o(x^3)$`, why: String.raw`系数错了：$\frac{1}{3!}=\frac16$，不是 $\frac13$。` }
          ]
        },
        {
          q: String.raw`$\cos x$ 展开到 $x^4$ 项是？`,
          options: [
            { t: String.raw`$1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$`, ok: true, tip: String.raw`$\cos x$ 只有偶次项，符号交替。` },
            { t: String.raw`$1+\frac{x^2}{2}-\frac{x^4}{24}+o(x^4)$`, why: String.raw`符号反了：$\cos x$ 的 $x^2$ 项是负的。` },
            { t: String.raw`$1-\frac{x^2}{2}+\frac{x^4}{6}+o(x^4)$`, why: String.raw`$x^4$ 项系数是 $\frac{1}{4!}=\frac{1}{24}$，不是 $\frac16$。` }
          ]
        }
      ]
    },
    {
      name: '泰勒求极限',
      done: '展开到分母同阶，低阶项自然抵消。',
      steps: [
        {
          q: String.raw`求 $\lim_{x\to0}\frac{e^x-1-x}{x^2}$。`,
          options: [
            { t: String.raw`$\frac12$`, ok: true, tip: String.raw`$e^x=1+x+\frac{x^2}{2}+o(x^2)$，分子首项是 $\frac{x^2}{2}$。` },
            { t: String.raw`$0$`, why: String.raw`只展到一阶，把 $\frac{x^2}{2}$ 项丢了。` },
            { t: String.raw`$1$`, why: String.raw`系数漏了 $\frac12$：分子是 $\frac{x^2}{2}$，不是 $x^2$。` }
          ]
        },
        {
          q: String.raw`求 $\lim_{x\to0}\frac{\cos x-1+\frac{x^2}{2}}{x^4}$。`,
          options: [
            { t: String.raw`$\frac{1}{24}$`, ok: true, tip: String.raw`$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$，分子首项是 $\frac{x^4}{24}$。` },
            { t: String.raw`$0$`, why: String.raw`只展到 $x^2$ 会把首项 $\frac{x^4}{24}$ 丢掉。分母是 $x^4$，必须展到四阶。` },
            { t: String.raw`$\frac12$`, why: String.raw`把 $x^2$ 项当成了主项，但它已经和常数 1 抵消了。` }
          ]
        },
        {
          q: '用泰勒求极限时，展开到哪一阶？',
          options: [
            { t: '分母的最高阶', ok: true, tip: '分子分母展开到同一阶，低阶项会抵消，答案才会露出来。' },
            { t: '一阶就够', why: '分母是 $x^4$ 时，一阶展开会得到错误的 0。' },
            { t: '越多越好，直接展到十阶', why: '阶数够用就行，展太多只会增加计算量。' }
          ]
        }
      ]
    }
  ],

  13: [
    {
      name: 'p-积分的两条结论',
      done: '两族 p-积分，收敛条件正好相反。',
      steps: [
        {
          q: String.raw`$\int_1^{+\infty}\frac{dx}{x^p}$ 何时收敛？`,
          options: [
            { t: String.raw`$p>1$`, ok: true, tip: '无穷区间上，p 要足够大才压得住。' },
            { t: String.raw`$p<1$`, why: String.raw`$p<1$ 时 $\frac{1}{x^p}$ 衰减太慢，积分发散。` },
            { t: String.raw`$p>0$`, why: String.raw`$0\lt p\le1$ 时仍然发散，比如 $p=1$ 的 $\int_1^\infty\frac{dx}{x}$。` }
          ]
        },
        {
          q: String.raw`$\int_0^1\frac{dx}{x^p}$ 何时收敛？`,
          options: [
            { t: String.raw`$p<1$`, ok: true, tip: '有限区间上被积函数可积，p 小才收敛。' },
            { t: String.raw`$p>1$`, why: String.raw`$p>1$ 时 0 附近函数涨得太快，积分发散。` },
            { t: '任意 p', why: String.raw`$p\ge1$ 就发散，比如 $\int_0^1\frac{dx}{x}$。` }
          ]
        },
        {
          q: String.raw`计算 $\int_1^{+\infty}x^{-1.5}\,dx$。`,
          options: [
            { t: '2', ok: true, tip: String.raw`原函数 $-\frac{2}{\sqrt{x}}$，上下限代入得 2。` },
            { t: '发散', why: String.raw`$p=1.5>1$，这是收敛的 p-积分。` },
            { t: '1', why: String.raw`指数算错了：$\frac{1}{p-1}=\frac{1}{0.5}=2$。` }
          ]
        }
      ]
    },
    {
      name: '计算与判别',
      done: '先看瑕点，再比 p-积分。',
      steps: [
        {
          q: String.raw`计算 $\int_0^1\frac{dx}{\sqrt{x}}$。`,
          options: [
            { t: '2', ok: true, tip: String.raw`原函数 $2\sqrt{x}$，代入 0 和 1 得 2。` },
            { t: '1', why: String.raw`原函数是 $2\sqrt{x}$，漏了系数 2。` },
            { t: '发散', why: String.raw`$p=\frac12<1$，在有限区间上是收敛的。` }
          ]
        },
        {
          q: String.raw`$\int_1^{+\infty}\frac{dx}{x}$ 的结果是？`,
          options: [
            { t: '发散', ok: true, tip: String.raw`$\lim_{b\to\infty}\ln b=+\infty$，p=1 是分界线上发散的一侧。` },
            { t: '收敛于 1', why: String.raw`原函数 $\ln x$ 无界，不会停在 1。` },
            { t: '收敛于 0', why: String.raw`积分值随上限一直增大，不收敛于 0。` }
          ]
        },
        {
          q: '用比较判别法时，通常要求？',
          options: [
            { t: '被积函数非负', ok: true, tip: '非负才能用“大的收敛推小的收敛”。' },
            { t: '函数单调', why: '比较判别法不需要单调性。' },
            { t: '函数必须连续', why: '反常积分本来就允许瑕点，关键是符号和大小关系。' }
          ]
        }
      ]
    }
  ],

  14: [
    {
      name: '凑导数定义',
      done: '增量是几倍，结果就乘几倍。',
      steps: [
        {
          q: String.raw`$\lim_{h\to0}\frac{f(x_0+2h)-f(x_0)}{h}=$？`,
          options: [
            { t: String.raw`$2f'(x_0)$`, ok: true, tip: String.raw`分子增量是 $2h$，除以 $h$ 多出一个 2。` },
            { t: String.raw`$f'(x_0)$`, why: String.raw`分子是 $2h$ 对应的增量，不是 $h$ 的，差一个系数 2。` },
            { t: '0', why: String.raw`这就是导数定义变形，一般不为 0。` }
          ]
        },
        {
          q: String.raw`$\lim_{h\to0}\frac{f(x_0+3h)-f(x_0)}{h}=$？`,
          options: [
            { t: String.raw`$3f'(x_0)$`, ok: true, tip: String.raw`换元 $t=3h$，$h=\frac t3$，比值多出 3。` },
            { t: String.raw`$f'(x_0)$`, why: '增量 3h 和分母 h 不匹配，漏掉了系数 3。' },
            { t: String.raw`$9f'(x_0)$`, why: String.raw`只有一次换元，系数是 3，不是 $3^2$。` }
          ]
        },
        {
          q: '导数定义里的 $\\Delta x$ 可以取？',
          options: [
            { t: '正、负都可以（双侧趋近）', ok: true, tip: '导数要求左右两侧的差商极限一致。' },
            { t: '只能取正值', why: '那只是右导数，不是导数。' },
            { t: '只能取负值', why: '那只是左导数，不是导数。' }
          ]
        }
      ]
    },
    {
      name: '几何意义与可导连续',
      done: '切线斜率、可导必连续，都是送分点。',
      steps: [
        {
          q: String.raw`$f'(x_0)$ 的几何意义是？`,
          options: [
            { t: '曲线在 $x_0$ 处切线的斜率', ok: true, tip: '导数就是切线斜率，这是最常考的一句话。' },
            { t: '法线的斜率', why: '法线斜率是切线斜率的负倒数。' },
            { t: '割线的斜率', why: '割线斜率是差商，取极限后才变成切线斜率。' }
          ]
        },
        {
          q: '可导与连续的关系是？',
          options: [
            { t: '可导一定连续', ok: true, tip: '可导是更强的条件；连续不一定可导。' },
            { t: '连续一定可导', why: String.raw`反例：$|x|$ 在 0 处连续但不可导。` },
            { t: '两者互不相关', why: '可导能推出连续，方向不能反。' }
          ]
        },
        {
          q: String.raw`$f(x)=|x|$ 在 $x=0$ 处？`,
          options: [
            { t: '连续但不可导', ok: true, tip: '左导数是 −1，右导数是 1，尖点处不可导。' },
            { t: '可导', why: '左右导数不相等，导数不存在。' },
            { t: '不连续', why: String.raw`$|x|\to0=f(0)$，是连续的。` }
          ]
        }
      ]
    }
  ],

  15: [
    {
      name: '夹逼准则',
      done: '两边夹住，中间自然就范。',
      steps: [
        {
          q: String.raw`$\lim_{n\to\infty}\frac{\sin n}{n}=$？`,
          options: [
            { t: '0', ok: true, tip: String.raw`$-\frac1n\le\frac{\sin n}{n}\le\frac1n$，两边都趋于 0。` },
            { t: '1', why: 'sin n 有界但正负振荡，除以 n 后趋于 0。' },
            { t: '不存在', why: '被夹在两条趋于 0 的数列之间，极限存在且为 0。' }
          ]
        },
        {
          q: '夹逼定理成立的条件是？',
          options: [
            { t: '两侧数列极限存在且相等', ok: true, tip: '两侧夹到同一个数，中间的只能跟过去。' },
            { t: '两侧极限都存在就行', why: '两侧极限必须相等，否则夹不出唯一结果。' },
            { t: '中间数列必须单调', why: '夹逼定理不要求单调性。' }
          ]
        },
        {
          q: String.raw`若 $1-\frac1n\le a_n\le1+\frac1n$，则 $\lim a_n=$？`,
          options: [
            { t: '1', ok: true, tip: '两侧都趋于 1，中间被夹住。' },
            { t: '0', why: '两侧的极限是 1，不是 0。' },
            { t: '不存在', why: '上下界都收敛到同一个数，极限存在。' }
          ]
        }
      ]
    },
    {
      name: '单调有界准则',
      done: '先证存在，再解方程。',
      steps: [
        {
          q: String.raw`$a_1=\sqrt2$，$a_{n+1}=\sqrt{2+a_n}$，则极限是？`,
          options: [
            { t: '2', ok: true, tip: String.raw`设极限 $L$，$L=\sqrt{2+L}$，解得 $L=2$。` },
            { t: '1', why: String.raw`$1$ 不满足 $L=\sqrt{2+L}$：$\sqrt3\ne1$。` },
            { t: String.raw`$\sqrt2$`, why: '数列从 √2 开始递增，极限比 √2 大。' }
          ]
        },
        {
          q: '单调有界准则说的是？',
          options: [
            { t: '单调且有界，则收敛', ok: true, tip: '单调 + 有界，是数列收敛的充分条件。' },
            { t: '有界就收敛', why: String.raw`反例：$(-1)^n$ 有界但发散。` },
            { t: '单调就收敛', why: String.raw`反例：$n$ 单调但发散（无界）。` }
          ]
        },
        {
          q: '求递推数列极限的正确顺序是？',
          options: [
            { t: '先证收敛，再设极限解方程', ok: true, tip: '存在性没证就设极限，方程解出来也可能不收敛。' },
            { t: '直接设极限解方程，不用证', why: '没有收敛性保证，解出的数不一定是极限。' },
            { t: '先猜答案，再证有界', why: '单调有界准则要求先证单调、有界，才能推出收敛。' }
          ]
        }
      ]
    }
  ],

  16: [
    {
      name: '零点定理',
      done: '端点异号，中间必有零点。',
      steps: [
        {
          q: '零点定理成立的条件是？',
          options: [
            { t: String.raw`$f$ 在 $[a,b]$ 上连续，且 $f(a)f(b)<0$`, ok: true, tip: '连续 + 两端异号，就能保证中间穿过 x 轴。' },
            { t: String.raw`$f$ 在 $[a,b]$ 上可导`, why: '可导不是必要条件，连续就够了。' },
            { t: String.raw`$f$ 在 $[a,b]$ 上单调`, why: '单调性用来保证唯一性，不是零点定理的前提。' }
          ]
        },
        {
          q: String.raw`$x^3-4x^2+1=0$ 在 $(0,1)$ 内有根吗？`,
          options: [
            { t: '有，至少一个', ok: true, tip: String.raw`$f(0)=1>0$，$f(1)=-2<0$，两端异号必过零点。` },
            { t: '没有', why: String.raw`$f(0)$ 和 $f(1)$ 异号，中间一定穿过 x 轴。` },
            { t: '恰好两个', why: '零点定理只能保证“至少一个”，个数要靠单调性另行判断。' }
          ]
        },
        {
          q: '零点定理能得出的结论是？',
          options: [
            { t: '至少存在一个零点', ok: true, tip: '存在性定理，不保证唯一，也不给具体位置。' },
            { t: '恰好一个零点', why: '恰好一个需要额外条件（比如单调）。' },
            { t: '能求出零点的精确值', why: '定理只说“存在”，不给计算公式。' }
          ]
        }
      ]
    },
    {
      name: '唯一性与介值定理',
      done: '存在靠零点定理，唯一靠单调性。',
      steps: [
        {
          q: '要证明零点唯一，通常再补充什么条件？',
          options: [
            { t: String.raw`$f$ 单调`, ok: true, tip: '单调函数最多穿过一次 x 轴。' },
            { t: String.raw`$f$ 连续`, why: '连续性已经是零点定理的前提，帮不了唯一性。' },
            { t: String.raw`$f$ 非负`, why: '非负反而可能根本没有零点。' }
          ]
        },
        {
          q: String.raw`证明 $x=\cos x$ 有解，应该构造？`,
          options: [
            { t: String.raw`$f(x)=x-\cos x$`, ok: true, tip: '把方程移项成 $f(x)=0$，再找异号端点。' },
            { t: String.raw`$f(x)=\cos x$`, why: String.raw`这只问 cos x 的零点，和方程 $x=\cos x$ 不是一回事。` },
            { t: String.raw`$f(x)=x+\cos x$`, why: String.raw`移项符号错了，应该是 $x-\cos x$。` }
          ]
        },
        {
          q: '介值定理说的是？',
          options: [
            { t: '连续函数能取到端点函数值之间的一切值', ok: true, tip: '零点定理是介值定理取中间值 0 的特例。' },
            { t: '连续函数一定有零点', why: '只有端点异号时才保证零点。' },
            { t: '需要函数单调', why: '介值定理不要求单调。' }
          ]
        }
      ]
    }
  ],

  17: [
    {
      name: '单调与凹凸',
      done: '一阶看增减，二阶看弯向。',
      steps: [
        {
          q: String.raw`某区间上 $f'(x)>0$，则 $f$ 在该区间？`,
          options: [
            { t: '单调递增', ok: true, tip: '一阶导数为正，函数往上走。' },
            { t: '单调递减', why: '导数为负才递减。' },
            { t: '是凹函数', why: '凹凸看二阶导数，不是一阶。' }
          ]
        },
        {
          q: String.raw`某区间上 $f''(x)>0$，则曲线在该区间？`,
          options: [
            { t: '凹（开口向上）', ok: true, tip: '二阶导数正，斜率在增大，曲线往上弯。' },
            { t: '凸（开口向下）', why: String.raw`凸对应 $f''<0$。` },
            { t: '单调递增', why: '单调性由一阶导数决定。' }
          ]
        },
        {
          q: '拐点的定义是？',
          options: [
            { t: '曲线凹凸性改变的点', ok: true, tip: String.raw`$f''=0$ 只是候选，必须真的变号才是拐点。` },
            { t: String.raw`$f''(x)=0$ 的点`, why: String.raw`只是必要条件；比如 $x^4$ 在 0 处 $f''=0$ 但不变号，不是拐点。` },
            { t: String.raw`$f'(x)=0$ 的点`, why: '那是一阶驻点，和拐点没有必然关系。' }
          ]
        }
      ]
    },
    {
      name: '渐近线与最值',
      done: '先算极限，再对号入座。',
      steps: [
        {
          q: String.raw`$y=\frac{2x+1}{x-1}$ 的渐近线是？`,
          options: [
            { t: String.raw`$x=1$ 与 $y=2$`, ok: true, tip: String.raw`$x\to1$ 时函数无穷大；$x\to\infty$ 时比值趋于 2。` },
            { t: String.raw`$x=1$ 与 $y=1$`, why: String.raw`水平渐近线是系数比 $\frac21=2$，不是 1。` },
            { t: String.raw`$x=2$ 与 $y=1$`, why: '垂直渐近线在分母为零的 x=1 处，不在 x=2。' }
          ]
        },
        {
          q: String.raw`$y=xe^{-x}$ 的最大值在？`,
          options: [
            { t: String.raw`$x=1$`, ok: true, tip: String.raw`$y'=e^{-x}(1-x)$，在 $x=1$ 处由正变负。` },
            { t: String.raw`$x=0$`, why: String.raw`$x=0$ 处 $y=0$，而 $x=1$ 处 $y=\frac1e>0$。` },
            { t: String.raw`$x=e$`, why: 'e 是常数，解方程 $(1-x)=0$ 得到 $x=1$。' }
          ]
        },
        {
          q: '垂直渐近线出现在？',
          options: [
            { t: '函数无定义且函数值趋于无穷的点', ok: true, tip: '两个条件缺一不可，可去间断点就没有垂直渐近线。' },
            { t: '任何无定义的点', why: String.raw`比如 $\frac{x^2-1}{x-1}$ 在 1 处无定义，但极限有限，没有垂直渐近线。` },
            { t: '区间的端点', why: '端点不是看位置，而是看极限是否无穷。' }
          ]
        }
      ]
    }
  ],

  18: [
    {
      name: '奇偶与比较',
      done: '对称区间先看奇偶，比大小先看函数。',
      steps: [
        {
          q: '奇函数在对称区间 $[-a,a]$ 上的定积分等于？',
          options: [
            { t: '0', ok: true, tip: '正负面积正好抵消。' },
            { t: String.raw`$2\int_0^a f(x)\,dx$`, why: '这是偶函数的结论。' },
            { t: '1', why: '奇函数对称积分恒为 0，不是 1。' }
          ]
        },
        {
          q: String.raw`比较 $\int_0^1 x\,dx$ 与 $\int_0^1 x^2\,dx$ 的大小。`,
          options: [
            { t: '前者大', ok: true, tip: String.raw`$[0,1]$ 上 $x\ge x^2$，积分保序。` },
            { t: '后者大', why: String.raw`$[0,1]$ 上 $x^2\le x$，所以 $x^2$ 的积分更小。` },
            { t: '相等', why: String.raw`$\frac12\ne\frac13$，不相等。` }
          ]
        },
        {
          q: '偶函数在 $[-a,a]$ 上的定积分等于？',
          options: [
            { t: String.raw`$2\int_0^a f(x)\,dx$`, ok: true, tip: '两边面积对称相等。' },
            { t: '0', why: '偶函数两侧同号，不会抵消。' },
            { t: String.raw`$\int_0^a f(x)\,dx$`, why: '漏了系数 2：左右两半都要算。' }
          ]
        }
      ]
    },
    {
      name: '中值定理与估计',
      done: '连续才谈中值，有界才能估计。',
      steps: [
        {
          q: '积分中值定理的条件是？',
          options: [
            { t: String.raw`$f$ 在 $[a,b]$ 上连续`, ok: true, tip: '连续保证平均值能被取到。' },
            { t: String.raw`$f$ 在 $[a,b]$ 上可导`, why: '可导不是积分中值定理的要求。' },
            { t: String.raw`$f$ 在 $[a,b]$ 上单调`, why: '单调性不需要。' }
          ]
        },
        {
          q: String.raw`$e^{-x^2}$ 在 $[0,1]$ 上的取值范围是？`,
          options: [
            { t: String.raw`$\left[\frac1e,1\right]$`, ok: true, tip: String.raw`$x^2\in[0,1]$，指数递减，$e^{-1}\le e^{-x^2}\le e^0$。` },
            { t: String.raw`$[1,e]$`, why: 'x² 在 0 到 1 之间，e 的负次幂在 1/e 到 1 之间。' },
            { t: String.raw`$\left[0,\frac1e\right]$`, why: String.raw`$e^{-x^2}$ 始终为正，最小值是 $\frac1e$，不是 0。` }
          ]
        },
        {
          q: String.raw`$\int_{-1}^1 f(x)\,dx=0$ 说明？`,
          options: [
            { t: String.raw`正负面积抵消，不能断定 $f\equiv0$`, ok: true, tip: String.raw`比如 $f(x)=x$，积分是 0 但函数不恒为零。` },
            { t: String.raw`$f$ 恒等于 0`, why: '积分看的是带符号面积，抵消为 0 不代表函数处处为 0。' },
            { t: String.raw`$f$ 一定是奇函数`, why: String.raw`奇函数积分确实为 0，但反过来不成立，比如 $f=x+x^2$ 在 $[-1,1]$ 上。` }
          ]
        }
      ]
    }
  ],

  19: [
    {
      name: '三种代换',
      done: '缺谁换谁，别把 p 弄混。',
      steps: [
        {
          q: String.raw`方程 $y''=f(x,y')$（缺 $y$）应令？`,
          options: [
            { t: String.raw`$p=y'$，$y''=p'$`, ok: true, tip: '缺 y 型：把 y′ 当未知函数，对 x 求导。' },
            { t: String.raw`$p=y'$，$y''=pp'$`, why: String.raw`$pp'$ 是缺 x 型的写法，这里自变量是 x。` },
            { t: String.raw`$p=y$，$y''=p'$`, why: '换的是 y′，不是 y 本身。' }
          ]
        },
        {
          q: String.raw`方程 $y''=f(y,y')$（缺 $x$）应令？`,
          options: [
            { t: String.raw`$p=y'$，$y''=p\frac{dp}{dy}$`, ok: true, tip: '缺 x 型：把 p 看成 y 的函数，链式法则得出这个式子。' },
            { t: String.raw`$p=y'$，$y''=\frac{dp}{dx}$`, why: '缺 x 时不好对 x 求导，要转成对 y 求导。' },
            { t: String.raw`$p=y'$，$y''=p'$`, why: String.raw`这里的撇是对 y 还是对 x？缺 x 型必须写成 $p\frac{dp}{dy}$。` }
          ]
        },
        {
          q: String.raw`$y''=x$ 的通解是？`,
          options: [
            { t: String.raw`$y=\frac{x^3}{6}+C_1x+C_2$`, ok: true, tip: '连积两次，出现两个任意常数。' },
            { t: String.raw`$y=\frac{x^3}{6}+C$`, why: '二阶方程要有两个任意常数。' },
            { t: String.raw`$y=\frac{x^2}{2}+C_1x+C_2$`, why: String.raw`积一次得 $y'=\frac{x^2}{2}$，再积一次才是 $\frac{x^3}{6}$。` }
          ]
        }
      ]
    },
    {
      name: '积分两次与初始条件',
      done: 'p 只是桥，最后还要回到 y。',
      steps: [
        {
          q: '二阶微分方程的通解含有几个任意常数？',
          options: [
            { t: '2 个', ok: true, tip: '阶数就是独立任意常数的个数。' },
            { t: '1 个', why: '一阶方程才是一个常数。' },
            { t: '0 个', why: '通解一定有任意常数，特解才没有。' }
          ]
        },
        {
          q: String.raw`解 $p'=p$（$p=y'$），得？`,
          options: [
            { t: String.raw`$p=Ce^x$`, ok: true, tip: '这是最简单的一阶线性方程，指数增长。' },
            { t: String.raw`$p=C$`, why: String.raw`常数的导数是 0，不满足 $p'=p$（除非 C=0）。` },
            { t: String.raw`$p=Cx$`, why: String.raw`$(Cx)'=C\ne Cx$，不满足方程。` }
          ]
        },
        {
          q: '求出 $p=y\'$ 之后，下一步是？',
          options: [
            { t: '再对 $p$ 积分一次，得到 $y$', ok: true, tip: 'p 是 y 的导数，还要再积一次才回到 y。' },
            { t: 'p 就是最终答案', why: '题目求的是 y，不是 y′。' },
            { t: '直接代入原方程检验', why: '先积回 y，再代初始条件。' }
          ]
        }
      ]
    }
  ],

  20: [
    {
      name: '解的结构',
      done: '齐次通解 + 一个特解，就是全部。',
      steps: [
        {
          q: '非齐次线性方程的通解是？',
          options: [
            { t: '对应齐次通解 + 非齐次的一个特解', ok: true, tip: '这是线性方程解结构的核心公式。' },
            { t: '两个非齐次特解相加', why: '两个非齐次解相加一般不再是非齐次解。' },
            { t: '只要齐次通解', why: '还差一个非齐次特解，才能覆盖所有解。' }
          ]
        },
        {
          q: '两个非齐次方程的解之差是？',
          options: [
            { t: '对应齐次方程的解', ok: true, tip: '代入相减，右端项抵消为 0。' },
            { t: '非齐次方程的解', why: '相减后右端变成 $f-f=0$，是齐次的解。' },
            { t: '一定是 0', why: '差是齐次解，不一定恒为零。' }
          ]
        },
        {
          q: '两个函数线性无关的判断是？',
          options: [
            { t: '比值不是常数', ok: true, tip: '一个不是另一个的常数倍，就线性无关。' },
            { t: '比值是常数', why: '比值是常数说明线性相关。' },
            { t: '两个函数都有定义', why: '有定义和线性无关没有关系。' }
          ]
        }
      ]
    },
    {
      name: '叠加原理与常数个数',
      done: '右端能拆，特解能加。',
      steps: [
        {
          q: String.raw`求 $y''+y=x+\cos x$ 的特解，可以？`,
          options: [
            { t: String.raw`分别求 $x$ 和 $\cos x$ 的特解，再相加`, ok: true, tip: '叠加原理：右端拆成几项，特解也对应相加。' },
            { t: '只求 $x$ 对应的特解', why: '漏了 cos x 这一项，代回去不满足方程。' },
            { t: String.raw`只求 $\cos x$ 对应的特解`, why: '同样漏了 x 项。' }
          ]
        },
        {
          q: String.raw`$y''+y=0$ 的一个解是？`,
          options: [
            { t: String.raw`$\cos x$`, ok: true, tip: String.raw`$(\cos x)''=-\cos x$，正好抵消。` },
            { t: String.raw`$e^x$`, why: String.raw`$(e^x)''=e^x$，代回得 $2e^x\ne0$。` },
            { t: String.raw`$x$`, why: String.raw`$(x)''=0$，代回得 $x\ne0$。` }
          ]
        },
        {
          q: '三阶齐次线性方程的通解有几个任意常数？',
          options: [
            { t: '3 个', ok: true, tip: '几阶就几个独立常数。' },
            { t: '2 个', why: '那是二阶方程。' },
            { t: '1 个', why: '那是一阶方程。' }
          ]
        }
      ]
    }
  ],

  21: [
    {
      name: '线性近似',
      done: '一点一斜率，近似一条切线。',
      steps: [
        {
          q: String.raw`用微分近似，$\sqrt{4.02}\approx$？`,
          options: [
            { t: '2.005', ok: true, tip: String.raw`$2+\frac{1}{2\sqrt4}\times0.02=2+0.005$。` },
            { t: '2.05', why: String.raw`系数算错了：$\frac{1}{2\sqrt4}=\frac14$，不是 $\frac12$。` },
            { t: '2.02', why: String.raw`忘了导数前面的 $\frac12$：增量是 $0.02\times\frac14=0.005$。` }
          ]
        },
        {
          q: '函数在 $x_0$ 附近的线性近似公式是？',
          options: [
            { t: String.raw`$f(x)\approx f(x_0)+f'(x_0)(x-x_0)$`, ok: true, tip: '这就是切线方程，增量乘斜率。' },
            { t: String.raw`$f(x)\approx f(x_0)+f'(x_0)$`, why: '漏了增量 $(x-x_0)$，量纲都不对。' },
            { t: String.raw`$f(x)\approx f(x_0)$`, why: '这是常数近似，连斜率的信息都没用上。' }
          ]
        },
        {
          q: String.raw`$e^{0.05}$ 的线性近似是？`,
          options: [
            { t: '1.05', ok: true, tip: String.raw`$e^0=1$，$f'(0)=1$，增量 $0.05$。` },
            { t: '1.5', why: String.raw`增量是 $0.05$，不是 $0.5$。` },
            { t: '0.05', why: '把近似值当成增量了，还要加上 f(0)=1。' }
          ]
        }
      ]
    },
    {
      name: '误差与选点',
      done: '选点越近，误差越小。',
      steps: [
        {
          q: String.raw`近似 $\sqrt{4.02}$，$x_0$ 应选？`,
          options: [
            { t: String.raw`$x_0=4$`, ok: true, tip: '离 4.02 最近且开方好算的点。' },
            { t: String.raw`$x_0=1$`, why: '离得远，线性近似误差大。' },
            { t: String.raw`$x_0=0$`, why: '0 处根号不可导，切线根本不存在。' }
          ]
        },
        {
          q: '微分 $dy$ 等于？',
          options: [
            { t: String.raw`$f'(x_0)\,dx$`, ok: true, tip: '导数乘以自变量的增量。' },
            { t: String.raw`$f'(x_0)$`, why: '漏了增量 $dx$。' },
            { t: String.raw`$f(x_0)\,dx$`, why: '乘的是导数，不是函数值。' }
          ]
        },
        {
          q: '线性近似的误差什么时候小？',
          options: [
            { t: String.raw`$|x-x_0|$ 小，且 $f''$ 变化不大`, ok: true, tip: '增量越小、曲线越接近直线，近似越好。' },
            { t: String.raw`$|x-x_0|$ 大`, why: '离切点越远，曲线偏离切线越多。' },
            { t: String.raw`$x_0=0$ 时一定小`, why: String.raw`看的是离切点的距离，不是切点是不是 0。` }
          ]
        }
      ]
    }
  ]
};
