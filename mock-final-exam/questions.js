// ECE-GY 6143 Mock Final Exam (E2) — All 17 Questions (100 Points Total)
// Designed strictly from PE1 + E1 PrairieLearn blueprint & W1-W11 course slides.

window.MOCK_QUESTIONS = [
  // =========================================================================
  // Q1: Reference materials (0 pts)
  // =========================================================================
  {
    id: 1,
    section: "Reference materials",
    topic: "Data Operations Sheet + Official API Docs",
    week: "W0–W11",
    points: 0,
    type: "reference",
    promptHtml: `
      <p>This "question" hosts reference documentation that you may use while you work on the other questions:</p>
      <ul>
        <li>the course <strong>Data Operations Reference Sheet</strong></li>
        <li>selected official API reference pages from <strong>NumPy</strong>, <strong>pandas</strong>, <strong>SciPy</strong>, <strong>Matplotlib</strong>, <strong>scikit-learn</strong>, and <strong>PyTorch</strong></li>
      </ul>
      <p>Tutorials and user guides are not included; links to them appear as plain text. Click below (or click <strong>Q1 API Docs</strong> in the top bar from any question) to open the searchable workspace.</p>
    `,
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>本“题”不计分，用于在考试期间随时查阅参考资料：包含课程《Data Operations Reference Sheet》以及官方 <code>NumPy</code>、<code>pandas</code>、<code>SciPy</code>、<code>Matplotlib</code>、<code>scikit-learn</code>、<code>PyTorch</code> API 函数文档（不含教程和 User Guide）。点击下方按钮或顶部导航栏的 <strong>Q1 API Docs</strong> 即可随时侧边栏打开搜索。</p>
    `,
    conceptHtml: `
      <h4>考场使用技巧（源自 PE1 / E1 Q1）</h4>
      <ul>
        <li>在 Q3 和 Q17 写代码时如果忘了某个参数名（比如 <code>StandardScaler</code>、<code>SelectPercentile</code>、<code>GroupKFold</code>、<code>get_dummies</code>），直接按 <code>/</code> 搜索函数签名，<strong>千万别凭记忆硬猜方法名</strong>（期中 E1 Q3 把 <code>fit_transform</code> 写成 <code>fit(Xtr, ytr, 0.5)</code> 就是这里吃了亏）。</li>
      </ul>
    `,
    solutionHtml: `<p>本题为 0 分参考资料入口，无需作答。</p>`
  },

  // =========================================================================
  // Q2: Stratified CV Table + One-SE Rule on SVC(C) (5 pts)
  // =========================================================================
  {
    id: 2,
    section: "ML model basics",
    topic: "Stratified CV table + One-SE rule on linear SVM (C)",
    week: "W4 + W8",
    points: 5,
    type: "multi_radio",
    promptHtml: `
      <p>You are training a linear Support Vector Classifier (<code>sklearn.svm.SVC(kernel='linear', C=...)</code>) to detect faulty lithium-ion battery cells from impedance measurements. Recall that in <code>scikit-learn</code>, $C$ multiplies the hinge-loss penalty on margin violations: a <strong>smaller</strong> value of $C$ enforces a wider margin and stronger regularization (a simpler model), whereas a <strong>larger</strong> value of $C$ allows a narrower margin (a more complex model).</p>
      <p>You use 5-fold Stratified Cross-Validation and evaluate <strong>Balanced Accuracy</strong> (a "higher is better" metric) across folds:</p>
      <table class="data-table">
        <thead><tr><th>Model</th><th>Mean Balanced Accuracy across folds</th><th>SE of mean across folds</th></tr></thead>
        <tbody>
          <tr><td>Model 0 ($C = 0.001$)</td><td>0.684</td><td>0.024</td></tr>
          <tr><td>Model 1 ($C = 0.005$)</td><td>0.742</td><td>0.026</td></tr>
          <tr><td>Model 2 ($C = 0.01$)</td><td>0.819</td><td>0.028</td></tr>
          <tr><td>Model 3 ($C = 0.05$)</td><td>0.861</td><td>0.025</td></tr>
          <tr><td>Model 4 ($C = 0.1$)</td><td>0.878</td><td>0.023</td></tr>
          <tr><td>Model 5 ($C = 0.5$)</td><td>0.869</td><td>0.027</td></tr>
          <tr><td>Model 6 ($C = 1.0$)</td><td>0.858</td><td>0.031</td></tr>
          <tr><td>Model 7 ($C = 5.0$)</td><td>0.831</td><td>0.034</td></tr>
          <tr><td>Model 8 ($C = 10.0$)</td><td>0.795</td><td>0.038</td></tr>
          <tr><td>Model 9 ($C = 50.0$)</td><td>0.762</td><td>0.041</td></tr>
        </tbody>
      </table>
    `,
    subquestions: [
      {
        id: "best",
        prompt: "(a) Which model has the best mean validation Balanced Accuracy?",
        options: ["Model 0", "Model 1", "Model 2", "Model 3", "Model 4", "Model 5", "Model 6", "Model 7", "Model 8", "Model 9"],
        answer: "Model 4",
        points: 2.5
      },
      {
        id: "one_se",
        prompt: "(b) Which is the best model according to the one-SE rule?",
        options: ["Model 0", "Model 1", "Model 2", "Model 3", "Model 4", "Model 5", "Model 6", "Model 7", "Model 8", "Model 9"],
        answer: "Model 3",
        points: 2.5
      }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>你正在训练线性支持向量分类器 <code>SVC(kernel='linear', C=...)</code> 来检测故障锂电池电芯。在 <code>scikit-learn</code> 中，$C$ 乘在间隔违背的 hinge-loss 惩罚项上：<strong>更小的 $C$</strong> 强制更宽的间隔、更强的正则化（<strong>更简单的模型</strong>）；<strong>更大的 $C$</strong> 允许更窄的间隔（<strong>更复杂的模型</strong>）。</p>
      <p>你使用 5 折分层交叉验证计算各折的平均 <strong>Balanced Accuracy</strong>（“越高越好”指标）及标准误 SE（见下表）。请回答：(a) 哪个模型的平均验证集 Balanced Accuracy 最好？(b) 根据 <strong>one-SE rule</strong> 应选哪个模型？</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>4-model-order.pdf</code> pp.14–16 &amp; <code>7-svm.pdf</code> pp.13–17）</h4>
      <ul>
        <li><strong>第一步（定阈值，看指标方向）：</strong>
          <ul>
            <li>若指标<strong>越小越好</strong>（如 MSE）：$\\text{Target} = \\bar{S}_{\\text{best}} + SE_{\\text{best}}$，找 $\\bar{S} \\le \\text{Target}$。</li>
            <li>若指标<strong>越高越好</strong>（如 $R^2$、Accuracy、Balanced Accuracy、F1）：$\\text{Target} = \\bar{S}_{\\text{best}} - SE_{\\text{best}}$，找 $\\bar{S} \\ge \\text{Target}$。</li>
          </ul>
        </li>
        <li><strong>第二步（选最简单模型，看超参数方向——你在 E1 Q14 踩过的坑！）：</strong>不要背“选最大下标”或“选最小下标”！先问自己<strong>哪一头模型更简单</strong>：Ridge/Lasso 的 $\\alpha$ 越大越简单，但 <code>sklearn</code> 的 SVM $C = \\frac{1}{\\lambda}$ <strong>越小越简单</strong>！</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>(a) 最优均值模型：</strong>表中最高 Mean Balanced Accuracy 为 $0.878$，对应 <strong>Model 4 ($C = 0.1$)</strong>，其 $SE = 0.023$。</li>
        <li><strong>(b) One-SE 规则：</strong>
          <ol>
            <li>因为 Balanced Accuracy 越高越好，目标阈值 $\\text{Target} = 0.878 - 0.023 = \\mathbf{0.855}$。</li>
            <li>所有满足 $\\text{Mean} \\ge 0.855$ 的候选模型有：Model 3 ($0.861$)、Model 4 ($0.878$)、Model 5 ($0.869$)、Model 6 ($0.858$)。</li>
            <li>在候选集合中挑<strong>最简单的模型</strong>：对于 <code>sklearn</code> 的 $C$，$C$ 越小正则化越强、模型越简单，因此选 $C$ 最小的 <strong>Model 3 ($C = 0.05$)</strong>（如果惯性选最大下标 Model 6 就掉进陷阱了！）。</li>
          </ol>
        </li>
      </ul>
    `
  },

  // =========================================================================
  // Q3: Small Coding Question — PyTorch + StandardScaler (10 pts)
  // =========================================================================
  {
    id: 3,
    section: "ML model basics",
    topic: "Small coding: Readmission PyTorch classifier + StandardScaler",
    week: "W1 + W4 + W9 + W10",
    points: 10,
    type: "coding",
    codingId: "Q3",
    notebookPath: "./assets/workspace/Q3_pytorch_readmission/Workbook.ipynb",
    csvPaths: ["./assets/workspace/Q3_pytorch_readmission/data.csv"],
    promptHtml: `
      <p>You are working with a hospital quality team to identify which discharged patients are at high risk of <strong>unplanned 30-day readmission</strong>, so a care-transition nurse can follow up with them right at discharge.</p>
      <p>A dataset of past hospital stays has already been loaded into <code>df</code>. Each sample includes:</p>
      <ul>
        <li><code>visit_id</code>: unique numeric identifier for the hospital stay</li>
        <li><code>age</code>, <code>length_of_stay</code>, <code>num_prior_visits</code>, <code>lab_abnormality_score</code>, <code>medication_count</code>: numeric clinical measurements available at discharge</li>
        <li><code>discharge_acuity</code>: ordinal acuity rating at discharge: <code>'low'</code>, <code>'moderate'</code>, <code>'high'</code>, or <code>'critical'</code></li>
        <li><code>days_to_readmission</code>: days after discharge until the patient was readmitted (or <code>NaN</code> if not readmitted)</li>
        <li><code>readmitted_30d</code>: binary target variable (<code>1</code> if readmitted within 30 days, <code>0</code> otherwise)</li>
      </ul>
      <p><strong>Instructions:</strong></p>
      <ol>
        <li>Exclude columns that are identifiers or <strong>not available at discharge time</strong>. Convert <code>discharge_acuity</code> in place via <code>.map({'low': 1, 'moderate': 2, 'high': 3, 'critical': 4})</code>, keeping the column order from <code>df</code>.</li>
        <li>Split 20% for testing with <code>train_test_split(X, y, test_size=0.2, stratify=y, random_state=28)</code> into <code>Xtr, Xts, ytr, yts</code>, and standardize features using <code>StandardScaler</code> fitted <strong>only on <code>Xtr</code></strong> to produce <code>Xtr_std</code> and <code>Xts_std</code>.</li>
        <li>Set <code>torch.manual_seed(28)</code>, build <code>model</code> with <code>nn.Linear(6, 16) -&gt; nn.ReLU() -&gt; nn.Dropout(p=0.2) -&gt; nn.Linear(16, 1)</code>, and train for <code>60</code> epochs on full-batch <code>float32</code> tensors with <code>Adam(model.parameters(), lr=0.01)</code> and <code>nn.BCEWithLogitsLoss()</code>.</li>
        <li>Switch to <code>model.eval()</code> and inside <code>with torch.no_grad():</code> compute 1D numpy array <code>yts_prob</code> ($P(y=1\\mid x)$), binary predictions <code>yts_hat</code> at threshold <code>0.40</code>, and float <code>f1</code> (<code>f1_score(yts, yts_hat)</code>).</li>
      </ol>
      <table class="data-table">
        <thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>Xtr, Xts</code></td><td>DataFrame</td><td>Train/test features (6 valid columns in <code>df</code> order; do NOT re-read <code>data.csv</code>).</td></tr>
          <tr><td><code>ytr, yts</code></td><td>Series / 1D array</td><td>Train/test target (<code>readmitted_30d</code>).</td></tr>
          <tr><td><code>Xtr_std, Xts_std</code></td><td>2D ndarray</td><td>Standardized features (<code>fit_transform</code> on <code>Xtr</code>, <code>transform</code> on <code>Xts</code>).</td></tr>
          <tr><td><code>model</code></td><td>nn.Module</td><td>Trained PyTorch network switched to <code>.eval()</code> mode.</td></tr>
          <tr><td><code>yts_prob, yts_hat, f1</code></td><td>1D ndarray, 1D ndarray, float</td><td>Test probabilities, predictions at $\\tau=0.40$, and test F1 score.</td></tr>
        </tbody>
      </table>
    `,
    readonlySetup: `import numpy as np\nimport pandas as pd\nimport torch\nfrom torch import nn\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import f1_score\n\ndf = pd.read_csv('data.csv')  # Already loaded! Do NOT call pd.read_csv inside #grade`,
    starterCells: [
      {
        id: "c1",
        title: "#grade Cell 1 — Feature Filtering, Ordinal Map, Split & StandardScaler",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\n\n# 1. Drop ID and post-discharge leakage columns, map discharge_acuity, split & standardize\n`
      },
      {
        id: "c2",
        title: "#grade Cell 2 — PyTorch Binary Classifier Training & Evaluation",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\ntorch.manual_seed(28)\n\n# 2. Define model, train 60 epochs with BCEWithLogitsLoss + Adam(lr=0.01), then eval()\n`
      }
    ],
    rubricChecks: [
      { label: "No pd.read_csv('data.csv') inside #grade", pts: 1, mustNotMatch: /read_csv\s*\(/ },
      { label: "Excludes visit_id and leakage column days_to_readmission", pts: 2, mustMatch: /(drop\s*\(.*days_to_readmission|age.*length_of_stay.*discharge_acuity)/s },
      { label: "Maps discharge_acuity ordinal & splits with stratify=y, random_state=28", pts: 2, mustMatch: /\.map\s*\(.*train_test_split\s*\(.*random_state\s*=\s*28/s },
      { label: "Leak-free StandardScaler: fit_transform(Xtr) and transform(Xts)", pts: 2, mustMatch: /fit_transform\s*\(\s*Xtr\s*\).*\.transform\s*\(\s*Xts\s*\)/s, mustNotMatch: /fit(_transform)?\s*\(\s*Xts/ },
      { label: "PyTorch architecture Linear(6,16)->ReLU->Dropout(0.2)->Linear(16,1) + BCEWithLogitsLoss", pts: 1.5, mustMatch: /Linear\s*\(\s*6\s*,\s*16\s*\).*Dropout.*Linear\s*\(\s*16\s*,\s*1\s*\).*BCEWithLogitsLoss/s },
      { label: "Calls model.eval(), torch.no_grad(), sigmoid, threshold >= 0.40, and f1_score", pts: 1.5, mustMatch: /\.eval\s*\(\s*\).*no_grad\s*\(\s*\).*sigmoid.*0\.4/s }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>医院希望在患者出院时预测其 <strong>30 天内非计划再入院（<code>readmitted_30d</code>）</strong>风险。<code>df</code> 已预先加载好，包含 9 列：<code>visit_id</code>（住院 ID）、5 个出院时数值特征、有序分类列 <code>discharge_acuity</code>（<code>'low'&lt;'moderate'&lt;'high'&lt;'critical'</code>）、<code>days_to_readmission</code>（出院后多少天再入院，未再入院为 NaN）及标签 <code>readmitted_30d</code>。</p>
      <p>请剔除 ID 列和<strong>出院时尚不存在的事后泄漏列</strong>，用 <code>.map</code> 将 <code>discharge_acuity</code> 映射为 1~4，按 <code>test_size=0.2, stratify=y, random_state=28</code> 划分并仅在训练集上拟合 <code>StandardScaler</code>；随后构建两层 PyTorch 网络训练 60 轮，切换 <code>model.eval()</code> 后按阈值 <code>0.40</code> 输出测试集预测及 <code>f1</code>。</p>
    `,
    conceptHtml: `
      <h4>对应课件与期中纠错（复盘 E1 Q3 + W9/W10 PyTorch 规范）</h4>
      <ul>
        <li><strong>防坑 1（E1 Q3 失分点）：</strong><code>df</code> 已经在前置单元格读好了，评测机评测时会注入另一份同列名的 <code>df</code>，所以 <code>#grade</code> 里<strong>绝对不能再写 <code>pd.read_csv('data.csv')</code></strong>，也不要手打 30 个列名（直接 <code>df.drop(columns=['visit_id', 'days_to_readmission', 'readmitted_30d']).copy()</code> 最稳！）。</li>
        <li><strong>防坑 2（StandardScaler API）：</strong>训练集用 <code>Xtr_std = scaler.fit_transform(Xtr)</code>，测试集只能用 <code>Xts_std = scaler.transform(Xts)</code>。</li>
        <li><strong>防坑 3（BCEWithLogitsLoss 与 Dropout）：</strong><code>BCEWithLogitsLoss</code> 接收<strong>未过 sigmoid 的 raw logit</strong>（形状对齐为 <code>(N, 1)</code> 且 <code>dtype=torch.float32</code>）；预测概率时手动加 <code>torch.sigmoid(...)</code>，且含 <code>Dropout</code> 的模型推理前必须 <code>model.eval()</code>！</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准参考代码</h4>
      <pre class="code-readonly"># Cell 1
X = df.drop(columns=['visit_id', 'days_to_readmission', 'readmitted_30d']).copy()
X['discharge_acuity'] = X['discharge_acuity'].map({'low': 1, 'moderate': 2, 'high': 3, 'critical': 4})
y = df['readmitted_30d'].copy()

Xtr, Xts, ytr, yts = train_test_split(X, y, test_size=0.2, stratify=y, random_state=28)
scaler = StandardScaler()
Xtr_std = scaler.fit_transform(Xtr)
Xts_std = scaler.transform(Xts)

# Cell 2
torch.manual_seed(28)
model = nn.Sequential(
    nn.Linear(6, 16),
    nn.ReLU(),
    nn.Dropout(p=0.2),
    nn.Linear(16, 1)
)
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
criterion = nn.BCEWithLogitsLoss()

Xtr_t = torch.tensor(Xtr_std, dtype=torch.float32)
ytr_t = torch.tensor(np.asarray(ytr), dtype=torch.float32).unsqueeze(1)

model.train()
for _ in range(60):
    optimizer.zero_grad()
    logits = model(Xtr_t)
    loss = criterion(logits, ytr_t)
    loss.backward()
    optimizer.step()

model.eval()
with torch.no_grad():
    Xts_t = torch.tensor(Xts_std, dtype=torch.float32)
    yts_prob = torch.sigmoid(model(Xts_t)).squeeze(1).numpy()

yts_hat = (yts_prob >= 0.40).astype(int)
f1 = float(f1_score(yts, yts_hat))</pre>
    `
  },

  // =========================================================================
  // Q4: 1-Hidden-Layer ReLU + Sigmoid Forward Pass Numeric (5 pts)
  // =========================================================================
  {
    id: 4,
    section: "ML model basics",
    topic: "Forward pass numeric: 1-hidden-layer ReLU + Sigmoid network",
    week: "W5 + W9",
    points: 5,
    type: "multi_numeric",
    promptHtml: `
      <p>Consider a trained binary classification neural network with input $\\mathbf{x} = [x_1, x_2]$, one hidden layer containing <strong>two ReLU hidden units</strong> $h_k = \\max(0, z_k)$, and a <strong>logistic (sigmoid) output unit</strong> $\\sigma(z_O) = \\frac{1}{1 + e^{-z_O}}$:</p>
      <p>$$z_1 = -1 + 2x_1 - 1x_2, \\qquad h_1 = \\max(0, z_1)$$</p>
      <p>$$z_2 = 2 - 2x_1 + 3x_2, \\qquad h_2 = \\max(0, z_2)$$</p>
      <p>$$z_O = -1 + 0.5h_1 - 1.5h_2, \\qquad P(y = 1 \\mid \\mathbf{x}) = \\sigma(z_O)$$</p>
      <p>For the input sample $\\mathbf{x} = [3, 1]$, compute (round numerical answers to at least 3 decimal places):</p>
    `,
    fields: [
      { id: "zO", label: "(a) Output pre-activation logit $z_O =$", answer: 1.0, tol: 0.005, points: 2.5 },
      { id: "prob", label: "(b) Predicted probability $P(y = 1 \\mid \\mathbf{x}) =$", answer: 0.73105858, tol: 0.005, points: 2.5 }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>已知一个训练好的二分类单隐层神经网络：输入为 $\\mathbf{x}=[x_1, x_2]$，隐层有 2 个 ReLU 单元 $h_k = \\max(0, z_k)$，输出层为 Sigmoid 单元 $\\sigma(z_O) = \\frac{1}{1+e^{-z_O}}$。给定上方三条计算式，求当输入 $\\mathbf{x}=[3, 1]$ 时的输出层线性得分 $z_O$ 与预测概率 $P(y=1\\mid\\mathbf{x})$（至少保留 3 位小数）。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>8-neural.pdf</code> pp.4–9 &amp; <code>5-logistic-regression.pdf</code> p.17）</h4>
      <ul>
        <li>逐层前向代入即可：先算隐层线性组合 $z_1, z_2$，<strong>别忘了先过 ReLU 截断负数</strong>（$\\max(0, z)$ 把负数变成 $0$！），再代入 $z_O$，最后算 $\\sigma(z_O) = \\frac{1}{1+e^{-z_O}}$（可用右侧内置计算器输 <code>1/(1+exp(-1))</code>）。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li>代入 $x_1 = 3, x_2 = 1$：
          <ul>
            <li>隐层单元 1：$z_1 = -1 + 2(3) - 1(1) = 4 \\implies h_1 = \\max(0, 4) = 4$。</li>
            <li>隐层单元 2：$z_2 = 2 - 2(3) + 3(1) = -1 \\implies h_2 = \\max(0, -1) = \\mathbf{0}$（负数被 ReLU 置零！）。</li>
          </ul>
        </li>
        <li>输出层 logit：$z_O = -1 + 0.5(4) - 1.5(0) = \\mathbf{1}$。</li>
        <li>输出概率：$P(y=1\\mid\\mathbf{x}) = \\sigma(1) = \\frac{1}{1+e^{-1}} \\approx \\mathbf{0.7311}$。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q5: 1-Step GD Numeric — L2-Regularized Logistic Regression (10 pts)
  // =========================================================================
  {
    id: 5,
    section: "ML model basics",
    topic: "1-step GD numeric: L2-regularized Logistic Regression (MAP)",
    week: "W3 + W4 + W5",
    points: 10,
    type: "multi_numeric",
    promptHtml: `
      <p>You are training a binary logistic regression model using Maximum A Posteriori (MAP) estimation with a zero-mean Gaussian prior on the <strong>non-bias weight $w_1$ only</strong> (the intercept $w_0$ is <strong>not</strong> penalized). Assume a "ones" column $x_{i0} = 1$ is prepended so that $z_i = w_0 x_{i0} + w_1 x_{i1}$ and $p_i = \\sigma(z_i) = \\frac{1}{1 + e^{-z_i}}$.</p>
      <p>You minimize the L2-regularized binary cross-entropy objective over $n$ training samples:</p>
      <p>$$J(\\mathbf{w}) = \\frac{1}{n} \\sum_{i=0}^{n-1} \\Big[ -y_i \\ln p_i - (1 - y_i)\\ln(1 - p_i) \\Big] + \\frac{\\lambda}{2} w_1^2$$</p>
      <p>with gradient components:</p>
      <p>$$\\frac{\\partial J}{\\partial w_0} = \\frac{1}{n} \\sum_{i=0}^{n-1} (p_i - y_i) x_{i0}, \\qquad \\frac{\\partial J}{\\partial w_1} = \\frac{1}{n} \\sum_{i=0}^{n-1} (p_i - y_i) x_{i1} + \\lambda w_1$$</p>
      <p>and update rule $\\mathbf{w}^{t+1} = \\mathbf{w}^t - \\alpha \\nabla J(\\mathbf{w}^t)$. Given $n = 2$ samples, initial weights $\\mathbf{w}^0 = [-1, 1]$, $\\lambda = 0.5$, and learning rate $\\alpha = 0.4$:</p>
      <table class="data-table" style="max-width:460px">
        <thead><tr><th>Sample $i$</th><th>$x_{i0}$ (ones)</th><th>$x_{i1}$</th><th>$y_i$</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>1</td><td>-1</td><td>0</td></tr>
          <tr><td>1</td><td>1</td><td>2</td><td>1</td></tr>
        </tbody>
      </table>
      <p>Compute the new weight vector after <strong>one step</strong> of gradient descent (specify at least 3 decimal places):</p>
    `,
    fields: [
      { id: "w0", label: "(a) Updated intercept $w_0^1 =$", answer: -0.9700523, tol: 0.005, points: 5 },
      { id: "w1", label: "(b) Updated feature weight $w_1^1 =$", answer: 0.93141715, tol: 0.005, points: 5 }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>使用 MAP 估计训练二分类逻辑回归：仅对<strong>非偏置权重 $w_1$</strong> 施加零均值高斯先验（截距 $w_0$ <strong>不加正则惩罚</strong>）。目标函数 $J(\\mathbf{w})$ 与梯度公式已在题干给出。给定表中 $n=2$ 个样本、初始权重 $\\mathbf{w}^0 = [-1, 1]$、$\\lambda = 0.5$、学习率 $\\alpha = 0.4$，求执行<strong>一步</strong>梯度下降后的新权重 $[w_0^1, w_1^1]$（至少保留 3 位小数）。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>5-logistic-regression.pdf</code> pp.25–34 + 复盘 E1 Q5）</h4>
      <ul>
        <li><strong>衔接你上次学的 W5.1(d)：</strong>对非截距权重加零均值高斯先验 $\\iff$ 在负对数似然（BCE）后加上 $\\frac{\\lambda}{2} w_1^2$，求导后只有 $\\frac{\\partial J}{\\partial w_1}$ 多出 $+\\lambda w_1$，<strong>$w_0$ 绝不加 $\\lambda w_0$</strong>！</li>
        <li><strong>防算错表格法（专治 E1 Q5 正负号失误）：</strong>先列一张 2 行小表算清每个样本的 $z_i \\to p_i = \\sigma(z_i) \\to e_i = (p_i - y_i)$（注意是<strong>预测减真实 $p_i - y_i$</strong>！），最后代 $\\mathbf{w}^1 = \\mathbf{w}^0 - \\alpha \\nabla J$。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>第 1 步：逐样本算 $z_i$、$p_i$ 和误差 $(p_i - y_i)$</strong>
          <ul>
            <li>样本 0（$x=[1, -1], y_0=0$）：$z_0 = -1(1) + 1(-1) = -2 \\implies p_0 = \\sigma(-2) \\approx 0.119203 \\implies p_0 - y_0 = +0.119203$。</li>
            <li>样本 1（$x=[1, 2], y_1=1$）：$z_1 = -1(1) + 1(2) = +1 \\implies p_1 = \\sigma(1) \\approx 0.731059 \\implies p_1 - y_1 = -0.268941$。</li>
          </ul>
        </li>
        <li><strong>第 2 步：算两个梯度分量（注意 $\\frac{1}{n}=\\frac{1}{2}$，且只有 $w_1$ 加 $\\lambda w_1$）</strong>
          <ul>
            <li>$\\frac{\\partial J}{\\partial w_0} = \\frac{1}{2}(0.119203 - 0.268941) = -0.074869$。</li>
            <li>$\\frac{\\partial J}{\\partial w_1} = \\frac{1}{2}\\big[0.119203(-1) + (-0.268941)(2)\\big] + 0.5(1) = -0.328543 + 0.5 = +0.171457$。</li>
          </ul>
        </li>
        <li><strong>第 3 步：一步梯度下降更新 $\\mathbf{w}^1 = \\mathbf{w}^0 - 0.4 \\nabla J$</strong>
          <ul>
            <li>$w_0^1 = -1 - 0.4(-0.074869) = \\mathbf{-0.9701}$。</li>
            <li>$w_1^1 = 1 - 0.4(0.171457) = \\mathbf{0.9314}$。</li>
          </ul>
        </li>
      </ul>
    `
  },

  // =========================================================================
  // Q6: Matching — Classifier Thresholds, Precision/Recall & Fairness (5 pts)
  // =========================================================================
  {
    id: 6,
    section: "Making choices",
    topic: "Matching: Classifier thresholds, precision/recall & fairness",
    week: "W5",
    points: 5,
    type: "matching",
    promptHtml: `
      <p>A binary classifier outputs an estimated probability $p(\\mathbf{x}) = P(y = 1 \\mid \\mathbf{x})$ and predicts $\\hat{y} = 1$ when $p(\\mathbf{x}) \\ge \\tau$. Match each deployment scenario below to the <strong>single most appropriate</strong> threshold strategy or fairness criterion:</p>
    `,
    choices: [
      { value: "a", label: "a. Raise threshold τ > 0.5 to prioritize high precision (PPV)" },
      { value: "b", label: "b. Lower threshold τ < 0.5 to prioritize high recall (TPR)" },
      { value: "c", label: "c. Enforce demographic parity: P(ŷ = 1 | G = A) = P(ŷ = 1 | G = B)" },
      { value: "d", label: "d. Enforce equal opportunity: P(ŷ = 1 | y = 1, G = A) = P(ŷ = 1 | y = 1, G = B)" }
    ],
    items: [
      { id: "s1", text: "1. Pediatric emergency sepsis triage: missing a true sepsis case can be fatal, whereas a false alarm only orders a rapid confirmatory blood draw.", answer: "b" },
      { id: "s2", text: "2. Automated email filter that permanently deletes flagged messages without user review: deleting a legitimate work email is far worse than letting occasional spam through.", answer: "a" },
      { id: "s3", text: "3. University outreach scholarship interview: policy mandates that applicants from Region A and Region B receive interview invitations at the exact same overall selection rate, regardless of historical base-rate differences.", answer: "c" },
      { id: "s4", text: "4. Mortgage approval audit: regulators require that among applicants who would genuinely repay their loan (y = 1), qualified applicants in Group A and Group B are approved at the same rate.", answer: "d" }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>二分类器输出估计概率 $p(\\mathbf{x})$ 并在 $p(\\mathbf{x}) \\ge \\tau$ 时预测 $\\hat{y}=1$。请将下方 4 个真实部署场景分别匹配给最合适的阈值调整策略或公平性准则（a 高阈值保 Precision / b 低阈值保 Recall / c 人口统计均等 Demographic Parity / d 机会均等 Equal Opportunity）。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>5-classifier-metrics.pdf</code> pp.3–8 &amp; <code>5-fairness.pdf</code> pp.2–5）</h4>
      <ul>
        <li><strong>漏报（FN）代价极高 $\\to$ 要高 Recall（TPR）$\\to$ 调低阈值 $\\tau &lt; 0.5$</strong>（宁可多报不错漏）。</li>
        <li><strong>误报（FP）代价极高 $\\to$ 要高 Precision（PPV）$\\to$ 调高阈值 $\\tau &gt; 0.5$</strong>（十拿九稳才报阳）。</li>
        <li><strong>Demographic Parity vs. Equal Opportunity：</strong>不加 $y=1$ 条件、要求两组<strong>总预测阳性率</strong>相等是 Demographic Parity；限定在<strong>真正合格者（$y=1$）内部</strong>要求两组 TPR 相等是 Equal Opportunity。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>场景 1 $\\to$ b：</strong>脓毒症漏诊致命（FN 代价远大于 FP），应调低阈值 $\\tau &lt; 0.5$ 优先提高 Recall（TPR）。</li>
        <li><strong>场景 2 $\\to$ a：</strong>直接永久删正常邮件（FP 代价极高），应调高阈值 $\\tau &gt; 0.5$ 优先提高 Precision（PPV）。</li>
        <li><strong>场景 3 $\\to$ c：</strong>要求两组整体被选中概率 $P(\\hat{y}=1\\mid G)$ 相等，即 <strong>Demographic parity</strong>。</li>
        <li><strong>场景 4 $\\to$ d：</strong>限定在真正能还款（$y=1$）人群中要求批准率 $P(\\hat{y}=1\\mid y=1, G)$（即 TPR）相等，即 <strong>Equal opportunity</strong>。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q7: Pipeline Audit Multi-select (Patient Group Split + ADASYN + FS) (5 pts)
  // =========================================================================
  {
    id: 7,
    section: "Making choices",
    topic: "Pipeline audit: Patient group split, ADASYN & feature selection",
    week: "W1 + W4 + W6 + W8",
    points: 5,
    type: "checkbox",
    promptHtml: `
      <p>A wearable-device startup is building an atrial fibrillation detector (<code>afib = 1</code>, natural prevalence <strong>4%</strong>) to deploy on smartwatches bought by <strong>new customers</strong>. Their dataset has 9,000 30-second ECG segments recorded from <strong>60 hospital patients</strong> (150 segments per patient). An intern runs the following script:</p>
      <ol>
        <li>Applies <code>ADASYN</code> oversampling to all 9,000 segments so positive and negative classes become 50% / 50%.</li>
        <li>Applies <code>StandardScaler</code> and <code>SelectPercentile(mutual_info_classif, percentile=10)</code> to the entire oversampled dataset.</li>
        <li>Randomly splits rows 80/20 with <code>train_test_split(..., shuffle=True)</code>, trains an RBF SVM, and celebrates <strong>96.8% test accuracy</strong> — yet in a clinical trial on 15 new patients, real-world performance collapses.</li>
      </ol>
      <p><strong>Select ALL changes below that are required for a valid, leak-free evaluation of real-world performance:</strong></p>
    `,
    options: [
      { id: "A", text: "A. Partition train/validation/test splits by patient_id (e.g., GroupShuffleSplit / GroupKFold) so segments from the same patient never straddle train and test." },
      { id: "B", text: "B. Keep ADASYN oversampling on the test set so that test accuracy is not biased toward the 96% majority class." },
      { id: "C", text: "C. Fit StandardScaler and SelectPercentile strictly inside each training split/fold, then apply .transform() to validation/test data." },
      { id: "D", text: "D. Randomly shuffle all segments across patients before splitting to guarantee identically distributed folds." },
      { id: "E", text: "E. Apply oversampling (ADASYN) only to the training split/fold, keep validation and test sets at the natural 4% prevalence, and evaluate with imbalance-aware metrics (e.g., PR-AUC, F1, or recall at a target FPR)." }
    ],
    answers: ["A", "C", "E"],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>一家穿戴设备公司要为<strong>新购买手表的用户</strong>检测房颤（真实患病率 4%），数据集包含来自 60 名住院患者的 9,000 段心电图切片（每人 150 段）。实习生先对全量 9,000 行做 <code>ADASYN</code> 过采样到 50/50，再对全量数据做标准化和互信息特征选择，最后随机 80/20 切分测出 96.8% 测试准确率，但部署到 15 名新患者身上效果极差。请选出<strong>所有</strong>为获得真实无泄漏评估所必须做的修改。</p>
    `,
    conceptHtml: `
      <h4>对应课件与作业知识点（<code>1-working-with-data.pdf</code> + <code>6-feature.pdf</code> p.7 + <code>H8.7</code>）</h4>
      <ul>
        <li>这里叠了<strong>三重经典数据泄漏</strong>：(1) 部署目标是<strong>新患者</strong>却按切片随机切分（同一病人的基线心电波形同时进训练和测试）；(2) 切分前对全量数据做 <code>ADASYN</code>（合成近似点直接跨入测试集，且破坏测试集真实 4% 先验分布！）；(3) 切分前对全量数据做 <code>StandardScaler</code> 和特征选择。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>正确选项：A、C、E。</strong></li>
        <li><strong>A 正确：</strong>模型将用于新客户，必须按 <code>patient_id</code> 分组切分（同 PE1 Q7/Q9 的讲师/体操运动员分组逻辑）。</li>
        <li><strong>B 错误 / E 正确（H8.7 核心结论）：</strong>验证集和测试集必须反映真实部署时的 4% 原始分布，绝不能对测试集做过采样；解决不平衡靠改评估指标（PR-AUC、F1、Balanced Accuracy），而不是篡改测试集分布。</li>
        <li><strong>C 正确：</strong>标准化和监督特征选择都只能看训练折数据。<strong>D 错误：</strong>跨病人随机混洗正是造成病人级泄漏的元凶。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q8: Visual Diagnosis — 2D Classifier Decision Boundaries (5 pts)
  // =========================================================================
  {
    id: 8,
    section: "Making choices",
    topic: "Visual diagnosis: 2D decision boundaries (KNN, RBF SVM, Tree)",
    week: "W6 + W7 + W8",
    points: 5,
    type: "matching",
    promptHtml: `
      <p>Three interns train binary classifiers on 2D datasets and plot their learned decision regions (light blue = predict Class 0, light orange = predict Class 1) along with the training samples:</p>
      <img src="./assets/fig_q8_boundaries.png" alt="Three 2D classifier decision boundary plots" />
      <ul>
        <li><strong>Model A (Left):</strong> 1-Nearest Neighbor trained on raw financial features where $x_1$ is annual income in dollars ($20,000–$120,000) and $x_2$ is debt-to-income ratio ($0$ to $1$).</li>
        <li><strong>Model B (Center):</strong> RBF-kernel Support Vector Classifier <code>SVC(kernel='rbf', C=100, gamma=35)</code> trained on standardized features.</li>
        <li><strong>Model C (Right):</strong> Shallow Decision Tree <code>DecisionTreeClassifier(max_depth=1)</code> trained on standardized features.</li>
      </ul>
      <p>Match each intern's model to the <strong>single best next step</strong> to fix its dominant flaw:</p>
    `,
    choices: [
      { value: "a", label: "a. Increase gamma in the RBF kernel so the boundary wraps even more tightly around points" },
      { value: "b", label: "b. Decrease gamma (and/or decrease C) in the RBF SVM so the kernel varies more smoothly" },
      { value: "c", label: "c. Standardize both features using training-set statistics before computing Euclidean distances" },
      { value: "d", label: "d. Increase max_depth (or switch to a linear classifier / add sum feature z1+z2) to reduce underfitting" },
      { value: "e", label: "e. Prune the tree further to max_depth = 0 to reduce overfitting" },
      { value: "f", label: "f. Collect 10x more data without changing feature scaling, since 1-NN is scale-invariant" }
    ],
    items: [
      { id: "mA", text: "Model A (Left — 1-NN vertical stripes)", answer: "c" },
      { id: "mB", text: "Model B (Center — RBF SVM tight isolated islands)", answer: "b" },
      { id: "mC", text: "Model C (Right — Decision stump vs. diagonal boundary)", answer: "d" }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>三位实习生在二维数据集上训练了二分类器并画出决策区域（浅蓝=预测类 0，浅橙=预测类 1）：Model A 在未标准化的美元年收入 $x_1\\in[20000,120000]$ 与负债比 $x_2\\in[0,1]$ 上训练 1-NN；Model B 在标准化特征上训练 <code>SVC(kernel='rbf', C=100, gamma=35)</code>；Model C 训练深度为 1 的决策树桩 <code>max_depth=1</code>。请为每个模型选择最对症的下一步改进方案。</p>
    `,
    conceptHtml: `
      <h4>对应课件视觉直觉（<code>6-knn.pdf</code> p.10 + <code>8-svm-kernel.pdf</code> p.6 + <code>6-tree.pdf</code> p.5）</h4>
      <ul>
        <li><strong>看图秘诀 1（条纹状 KNN）：</strong>欧氏距离被量纲相差上万倍的 $x_1$ 完全主导，$x_2$ 形同虚设 $\\to$ 必须做标准化！</li>
        <li><strong>看图秘诀 2（孤岛状 RBF SVM）：</strong>$K(x,z)=\\exp(-\\gamma\\|x-z\\|^2)$ 中 $\\gamma$ 过大时，稍微离开正样本核值就衰减为 0，形成包围单个正样本的小孤岛（严重高方差过拟合）$\\to$ 调小 $\\gamma$（及 $C$）。</li>
        <li><strong>看图秘诀 3（单刀轴对齐切分 vs 斜线边界）：</strong><code>max_depth=1</code> 只能竖切或横切一刀，明显欠拟合（高偏差）$\\to$ 增加深度或改用线性分类器/加组合特征。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>Model A $\\to$ c：</strong>$x_1$ 尺度是 $10^5$ 而 $x_2$ 是 $10^0$，距离几乎只看 $x_1$ 导致竖条纹决策区，需先用训练集均值标准差标准化特征。</li>
        <li><strong>Model B $\\to$ b：</strong>$\\gamma=35$ 过大造成极窄高斯核与“孤岛过拟合”，应减小 $\\gamma$（和/或减小 $C$）使核函数更平滑。</li>
        <li><strong>Model C $\\to$ d：</strong>单层决策树只能画一条垂直于坐标轴的直线，无法拟合斜向分界（高偏差欠拟合），应增大 <code>max_depth</code> 或换线性模型/构造 $z_1+z_2$ 特征。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q9: Matching — Model Family Choice Under Domain Constraints (5 pts)
  // =========================================================================
  {
    id: 9,
    section: "Making choices",
    topic: "Matching: Selecting model families for real domain constraints",
    week: "W2 + W4 + W7 + W11",
    points: 5,
    type: "matching",
    promptHtml: `
      <p>Match each machine learning problem below to the <strong>single most suitable model family</strong> (each model family is used once):</p>
    `,
    choices: [
      { value: "a", label: "a. Cost-complexity pruned Decision Tree" },
      { value: "b", label: "b. Linear Regression with a linear time trend and seasonal Fourier features" },
      { value: "c", label: "c. Logistic Regression with L1 regularization" },
      { value: "d", label: "d. Undercomplete Neural Autoencoder" }
    ],
    items: [
      { id: "p1", text: "1. Forecasting regional electricity load 3 years ahead under steady electrification growth, where future demand will exceed the maximum y value ever observed in the training set.", answer: "b" },
      { id: "p2", text: "2. Assisting nurses with tabular triage on 2,000 records containing unstandardized mixed-unit features, where clinicians require an auditable flowchart of simple threshold rules.", answer: "a" },
      { id: "p3", text: "3. Classifying sentiment on n = 600 reviews with d = 25,000 bag-of-words features, where most words are irrelevant noise and you want irrelevant weights driven to exact zero.", answer: "c" },
      { id: "p4", text: "4. Compressing unlabeled 32×32 thermal sensor images into a 12-dimensional nonlinear latent representation for anomaly visualization without any human labels.", answer: "d" }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>将以下 4 个机器学习实际需求一对一匹配到最合适的模型家族：(a) 代价复杂度剪枝决策树；(b) 带线性时间趋势与季节性傅里叶特征的线性回归；(c) 带 L1 正则化的逻辑回归；(d) 欠完备神经网络自编码器（Undercomplete Autoencoder）。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>6-tree.pdf</code> p.13 + <code>4-regularization.pdf</code> p.10 + <code>10-unsupervised.pdf</code> p.12）</h4>
      <ul>
        <li><strong>必考对比（外推能力 Extrapolation）：</strong>决策树、Random Forest、KNN 的预测值永远是训练集标签 $y_i$ 的局部均值/凸组合，<strong>绝对无法预测超出训练集 $[\\min y_{tr}, \\max y_{tr}]$ 范围的长期上升趋势</strong>！遇到趋势外推必选带趋势项的参数化线性模型。</li>
        <li><strong>特征尺度不变 + 可解释流程图 $\\to$ 剪枝决策树</strong>；<strong>$d \\gg n$ 高维稀疏文本分类置零无用词 $\\to$ L1 正则</strong>；<strong>无标签非线性降维 $\\to$ Autoencoder</strong>。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>问题 1 $\\to$ b：</strong>未来负荷会超过历史最大 $y$，树模型无法外推，需用带时间趋势与季节 Fourier 特征的线性回归。</li>
        <li><strong>问题 2 $\\to$ a：</strong>混合量纲无需标准化 + 医生要求可审计阈值流程图 $\\to$ 剪枝决策树。</li>
        <li><strong>问题 3 $\\to$ c：</strong>$d=25000 \\gg n=600$ 二分类且需稀疏选词（权重精确归零）$\\to$ L1 逻辑回归。</li>
        <li><strong>问题 4 $\\to$ d：</strong>无监督图像非线性压缩降维 $\\to$ Undercomplete Neural Autoencoder。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q10: Visual Diagnosis — Deep CNN Loss Curves & Shortcut Learning (5 pts)
  // =========================================================================
  {
    id: 10,
    section: "Making choices",
    topic: "Visual diagnosis: Deep CNN loss curves & hospital shortcut trap",
    week: "W10",
    points: 5,
    type: "composite",
    promptHtml: `
      <p>A medical-imaging team trains a deep CNN on chest X-rays from <strong>Hospital A</strong> to detect pneumonia. Panel (a) shows cross-entropy loss over 40 epochs; Panel (b) compares accuracy on Hospital A's splits vs. an external test set from <strong>Hospital B</strong>. Grad-CAM reveals strong activation on a corner text tag (<code>'PORTABLE'</code>) stamped by Hospital A's ICU mobile X-ray scanners.</p>
      <img src="./assets/fig_q10_dl_diagnostics.png" alt="Deep CNN loss curves and Hospital A vs B accuracy" />
    `,
    parts: [
      {
        id: "partA",
        kind: "checkbox",
        points: 2.5,
        prompt: "(a) Based on Panel (a), select ALL changes that directly address the divergence between training and validation loss after Epoch 9:",
        options: [
          { id: "A", text: "A. Use early stopping / restore the model checkpoint saved at Epoch 9." },
          { id: "B", text: "B. Train for 60 additional epochs with zero weight decay so training loss reaches exact zero." },
          { id: "C", text: "C. Add regularization such as image data augmentation and/or Dropout." },
          { id: "D", text: "D. Replace ReLU with unscaled Sigmoid activations in all 12 convolutional layers." }
        ],
        answers: ["A", "C"]
      },
      {
        id: "partB",
        kind: "radio",
        points: 2.5,
        prompt: "(b) Based on Panel (b), what best explains why accuracy dropped from 91.8% on Hospital A's held-out test set to 51.2% at Hospital B?",
        options: [
          { id: "A", text: "A. The CNN underfit Hospital A's training data because cross-entropy is non-convex." },
          { id: "B", text: "B. Shortcut learning (spurious correlation): Hospital A's random train/test split shared the hospital-specific 'PORTABLE' tag correlated with ICU severity, which does not hold at Hospital B." },
          { id: "C", text: "C. PyTorch's CrossEntropyLoss requires one-hot encoded targets rather than class indices." }
        ],
        answer: "B"
      }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>医疗影像团队在<strong>医院 A</strong> 的胸片上训练深度 CNN 检测肺炎。左图 (a) 展示 40 个 epoch 的训练与验证交叉熵损失；右图 (b) 对比医院 A 训练集（99.1%）、医院 A 留出测试集（91.8%）和<strong>医院 B 外部测试集（51.2%）</strong>准确率。Grad-CAM 显示模型强烈激活医院 A 重症监护室移动光机打在角落的 <code>'PORTABLE'</code> 文字水印。请回答 (a) 多选与 (b) 单选。</p>
    `,
    conceptHtml: `
      <h4>对应课件与作业知识点（<code>9-deep-neural-nets.pdf</code> pp.14–24 &amp; <code>H10.10 / H10.11</code> 雪地哈士奇案例）</h4>
      <ul>
        <li><strong>左图 (a)：</strong>Epoch 9 后训练损失继续逼近 0、验证损失急剧回升 $\\to$ 典型过拟合（高方差），用 Early Stopping（取最佳验证 checkpoint）、Data Augmentation、Dropout、Weight Decay 解决。</li>
        <li><strong>右图 (b)：</strong>完全对应你做过的 H10 狼 vs 哈士奇（雪地背景伪相关）和课件里的胸部光机水印案例——同分布测试集（Hospital A Test）带有相同的背景捷径特征，所以虚高到 91.8%，一到外部医院（OOD / Failure to deploy）立刻暴露到接近随机猜测（50%）。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>(a) 选 A、C：</strong>Epoch 9 验证损失最低，应早停恢复该处权重（A）并加入图像增广或 Dropout 抑制过拟合（C）；B 会加剧过拟合，D 会引发深层梯度消失。</li>
        <li><strong>(b) 选 B：</strong>模型学到了“有 <code>PORTABLE</code> 角标 $\\approx$ 重症肺炎”的伪相关捷径（Shortcut learning），医院 A 随机切分出的测试集同样包含该伪相关，因此无法发现泛化失败。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q11: Matching — Hyperparameter Direction -> More vs. Less Complex (5 pts)
  // =========================================================================
  {
    id: 11,
    section: "Short questions",
    topic: "Matching: Hyperparameter direction -> More vs. Less complex",
    week: "W6 + W7 + W8 + W10",
    points: 5,
    type: "matching",
    promptHtml: `
      <p>If you <strong>increase</strong> the value of each tunable hyperparameter below (holding everything else fixed), does it lead to a model that learns <strong>MORE complex</strong> functions (lower bias, higher variance) or <strong>LESS complex</strong> functions (higher bias, lower variance)?</p>
    `,
    choices: [
      { value: "more", label: "More complex model (lower bias, higher variance)" },
      { value: "less", label: "Less complex model (higher bias, lower variance)" }
    ],
    items: [
      { id: "h1", text: "1. Number of neighbors K in K-Nearest Neighbors (KNeighborsClassifier(n_neighbors=K))", answer: "less" },
      { id: "h2", text: "2. Cost-complexity pruning weight α in Decision Trees (ccp_alpha)", answer: "less" },
      { id: "h3", text: "3. Total slack budget K (∑ ξ_i ≤ K) in the lecture soft-margin SVM formulation", answer: "less" },
      { id: "h4", text: "4. Penalty parameter C in scikit-learn's Support Vector Classifier (SVC(C=...))", answer: "more" },
      { id: "h5", text: "5. Kernel bandwidth parameter γ in RBF kernel K(x, z) = exp(−γ ||x − z||²)", answer: "more" },
      { id: "h6", text: "6. Drop probability p in PyTorch Dropout (nn.Dropout(p=...))", answer: "less" }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>当<strong>增大</strong>下列每个超参数（其余不变）时，模型会变得<strong>更复杂（More complex，低偏差高方差）</strong>还是<strong>更简单（Less complex，高偏差低方差）</strong>？（本题是期中真题 E1 Q15 的期末升级版！）</p>
    `,
    conceptHtml: `
      <h4>对应课件必背方向表（W6–W10 最易混考点大集合！）</h4>
      <ul>
        <li><strong>最容易搞反的一对（课件版 SVM $K$ vs. <code>sklearn</code> 版 $C$）：</strong>
          <ul>
            <li>课件软间隔约束 $\\sum \\xi_i \\le K$：<strong>允许违背预算 $K$ 越大 $\\implies$ 容忍更多松弛、间隔更宽 $\\implies$ 更简单（Less complex）</strong>！</li>
            <li><code>sklearn</code> 目标 $\\frac{1}{2}\\|w\\|^2 + C\\sum \\xi_i$：<strong>违背罚款 $C$ 越大 $\\implies$ 越不敢违背、间隔越窄 $\\implies$ 更复杂（More complex）</strong>！</li>
          </ul>
        </li>
        <li>其余四个：KNN 的 $K$ 越大平均邻域越广（更平滑简单）；树剪枝 <code>ccp_alpha</code> 越大剪得越狠（更简单）；RBF 核 $\\gamma$ 越大核越尖窄（更复杂）；Dropout 丢弃率 $p$ 越大正则化越强（更简单）。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>1 (KNN $K$) $\\to$ Less complex</strong>（$K=1$ 最曲折，$K=N$ 退化为常数预测）。</li>
        <li><strong>2 (<code>ccp_alpha</code>) $\\to$ Less complex</strong>（对叶子数 $|T|$ 惩罚越重，树越小）。</li>
        <li><strong>3 (课件版松弛预算 $K$) $\\to$ Less complex</strong>（预算越多，margin 越宽，模型越平滑）。</li>
        <li><strong>4 (<code>sklearn</code> $C$) $\\to$ More complex</strong>（对 $\\xi_i$ 惩罚越重，margin 越窄，越贴合训练点）。</li>
        <li><strong>5 (RBF $\\gamma$) $\\to$ More complex</strong>（$\\gamma$ 越大，每个支持向量影响半径越小，边界越曲折）。</li>
        <li><strong>6 (Dropout $p$) $\\to$ Less complex</strong>（随机丢弃神经元比例越高，正则约束越强）。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q12: Computation — Soft-Margin Linear SVM Margin & Slack (4 pts)
  // =========================================================================
  {
    id: 12,
    section: "Short questions",
    topic: "Computation: Soft-margin linear SVM margin & slack variable",
    week: "W8",
    points: 4,
    type: "multi_numeric",
    promptHtml: `
      <p>A fitted binary linear Support Vector Classifier (with labels $y_i \\in \\{-1, +1\\}$) has weight vector $\\mathbf{w} = [3, -4]^T$ and intercept $b = -2$, giving decision boundary $3x_1 - 4x_2 - 2 = 0$.</p>
      <p>Recall from lecture that the one-sided geometric margin is $\\gamma = \\frac{1}{\\|\\mathbf{w}\\|_2}$, the full slab width between the margin hyperplanes $\\mathbf{w}^T\\mathbf{x} + b = \\pm 1$ is $2\\gamma$, and the hinge slack variable is $\\xi_i = \\max\\big(0, \\; 1 - y_i(\\mathbf{w}^T\\mathbf{x}_i + b)\\big)$.</p>
    `,
    fields: [
      { id: "gamma", label: "(a) One-sided geometric margin $\\gamma =$", answer: 0.2, tol: 0.002, points: 1.25 },
      { id: "slab", label: "(b) Full margin slab width $2\\gamma =$", answer: 0.4, tol: 0.002, points: 1.25 },
      { id: "xi", label: "(c) Slack $\\xi_i$ for sample $\\mathbf{x}_i = [2, 0.9]^T$ with label $y_i = +1$:", answer: 0.6, tol: 0.005, points: 1.5 }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>二分类线性 SVM（标签 $y_i \\in \\{-1, +1\\}$）权重为 $\\mathbf{w}=[3, -4]^T$，偏置 $b=-2$。求：(a) 单侧几何间隔 $\\gamma = \\frac{1}{\\|\\mathbf{w}\\|_2}$；(b) 两条间隔边界之间的完整间隔带总宽度 $2\\gamma$；(c) 样本 $\\mathbf{x}_i = [2, 0.9]^T, y_i = +1$ 的松弛变量 $\\xi_i$。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>7-svm.pdf</code> pp.7–15）</h4>
      <ul>
        <li><strong>审题看清问单侧 $\\gamma$ 还是总宽 $2\\gamma$：</strong>$\\|\\mathbf{w}\\|_2 = \\sqrt{w_1^2 + w_2^2}$，单侧距离 $\\gamma = 1/\\|\\mathbf{w}\\|_2$，总宽 $2/\\|\\mathbf{w}\\|_2$。</li>
        <li><strong>松弛变量 $\\xi_i$ 的三种几何位置：</strong>$\\xi_i = 0$ 在间隔外正确侧；$0 &lt; \\xi_i &lt; 1$ 落在间隔带内但仍分类正确；$\\xi_i &gt; 1$ 越过决策边界被误分类！</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li>$\\|\\mathbf{w}\\|_2 = \\sqrt{3^2 + (-4)^2} = 5$。</li>
        <li><strong>(a)</strong> 单侧间隔 $\\gamma = 1 / 5 = \\mathbf{0.2}$。</li>
        <li><strong>(b)</strong> 完整间隔带宽度 $2\\gamma = 2 / 5 = \\mathbf{0.4}$。</li>
        <li><strong>(c)</strong> 先算线性得分 $\\mathbf{w}^T\\mathbf{x}_i + b = 3(2) - 4(0.9) - 2 = 6 - 3.6 - 2 = +0.4$；代入 $\\xi_i = \\max(0, 1 - (+1)(0.4)) = \\mathbf{0.6}$（该点分类正确但位于 margin 内部）。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q13: Computation — CNN Spatial Shape & BatchNorm Parameter Count (4 pts)
  // =========================================================================
  {
    id: 13,
    section: "Short questions",
    topic: "Computation: CNN spatial output shape & BatchNorm parameter count",
    week: "W10",
    points: 4,
    type: "multi_numeric",
    promptHtml: `
      <p>Consider the following PyTorch convolutional block applied to an input batch of shape <code>(N, 3, 32, 32)</code>:</p>
      <pre class="code-readonly">block = nn.Sequential(
    nn.Conv2d(in_channels=3, out_channels=8, kernel_size=5, stride=1, padding=0, bias=True),
    nn.BatchNorm2d(num_features=8),
    nn.ReLU(),
    nn.MaxPool2d(kernel_size=2, stride=2)
)</pre>
    `,
    fields: [
      { id: "hout", label: "(a) Output spatial height $H_{\\text{out}}$ after MaxPool2d =", answer: 14, tol: 0.01, points: 2 },
      { id: "params", label: "(b) Total number of TRAINABLE parameters in block =", answer: 624, tol: 0.01, points: 2 }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>将上方 PyTorch 卷积模块作用于形状为 <code>(N, 3, 32, 32)</code> 的输入图像批次。请计算：(a) 经过 <code>MaxPool2d</code> 后的输出特征图高度 $H_{\\text{out}}$；(b) 整个 <code>block</code> 中<strong>可训练参数（trainable parameters）</strong>的总数。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>9-deep-neural-nets.pdf</code> pp.9–22）</h4>
      <ul>
        <li><strong>尺寸公式：</strong>$H_{\\text{out}} = \\lfloor \\frac{H_{\\text{in}} - K + 2P}{S} \\rfloor + 1$（分别对 <code>Conv2d</code> 和 <code>MaxPool2d</code> 各算一次！）。</li>
        <li><strong>参数量口诀：</strong>
          <ul>
            <li><code>Conv2d(C_in, C_out, K, bias=True)</code>：$C_{\\text{out}} \\times (C_{\\text{in}} \\times K \\times K + 1)$。</li>
            <li><code>BatchNorm2d(C_out)</code>：每个通道有缩放 $\\gamma$ 和平移 $\\beta$ 共 <strong>$2 \\times C_{\\text{out}}$ 个可训练参数</strong>（注意 <code>running_mean</code> 和 <code>running_var</code> 是统计 buffer，不是可训练梯度参数！）；<code>ReLU</code> 和 <code>MaxPool2d</code> 为 0 参数。</li>
          </ul>
        </li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>(a) 输出高度：</strong>过 <code>Conv2d</code> 后为 $\\frac{32 - 5 + 0}{1} + 1 = 28$；再过 <code>MaxPool2d(2, stride=2)</code> 后为 $\\frac{28 - 2}{2} + 1 = \\mathbf{14}$（输出形状为 <code>(N, 8, 14, 14)</code>）。</li>
        <li><strong>(b) 可训练参数总数：</strong>
          <ul>
            <li><code>Conv2d</code>：$8 \\times (3 \\times 5 \\times 5) + 8 = 600 + 8 = 608$。</li>
            <li><code>BatchNorm2d(8)</code>：$2 \\times 8 = 16$（$\\gamma$ 和 $\\beta$）。</li>
            <li>总计：$608 + 16 = \\mathbf{624}$。</li>
          </ul>
        </li>
      </ul>
    `
  },

  // =========================================================================
  // Q14: Multi-select — Trees, Random Forests & Gradient Boosting (4 pts)
  // =========================================================================
  {
    id: 14,
    section: "Short questions",
    topic: "Multi-select: Decision trees, Random Forests & Gradient Boosting",
    week: "W7",
    points: 4,
    type: "checkbox",
    promptHtml: `
      <p><strong>Select ALL statements that are TRUE regarding Decision Trees, Random Forests, and Gradient Boosting:</strong></p>
    `,
    options: [
      { id: "A", text: "A. In Random Forests, randomly restricting each split to m < d candidate features decorrelates the trees, allowing ensemble averaging to reduce variance further than standard Bagging when strong predictors dominate." },
      { id: "B", text: "B. In Gradient Boosting for binary classification with differentiable log-loss, each stage fits a regression tree to the negative gradient (pseudo-residuals) −∂L / ∂f(x_i), rather than a majority-vote classification tree." },
      { id: "C", text: "C. Increasing the number of trees B to a very large number causes severe overfitting in Random Forests at the same rate as in unregularized Gradient Boosting." },
      { id: "D", text: "D. When evaluating a candidate split in a classification tree via Information Gain, child entropies are combined as a sample-count weighted average (N_L / N) H(L) + (N_R / N) H(R)." }
    ],
    answers: ["A", "B", "D"],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>选出关于决策树、随机森林（Random Forests）与梯度提升（Gradient Boosting）中<strong>所有正确</strong>的陈述。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>6-tree.pdf</code> pp.6–9 &amp; <code>7-ensemble.pdf</code> pp.4–12 + <code>H7.13</code>）</h4>
      <ul>
        <li><strong>Bagging vs. Random Forest：</strong>$B$ 棵方差为 $\\sigma^2$、两两相关系数为 $\\rho$ 的树取平均，总方差为 $\\rho\\sigma^2 + \\frac{1-\\rho}{B}\\sigma^2$。就算 $B\\to\\infty$ 也消除不掉第一项 $\\rho\\sigma^2$！Random Forest 每次分裂随机抽 $m &lt; d$ 个特征就是为了<strong>降低树间相关性 $\\rho$</strong>，且增大 $B$ 不会导致过拟合。</li>
        <li><strong>Gradient Boosting 易错点：</strong>即使做的是二分类（log-loss），伪残差 $-\\partial L / \\partial f(x_i) = y_i - p_i$ 也是连续实数，所以每一步拟合的弱学习器都是<strong>回归树（Regression Tree）</strong>！且 $B$ 过大会过拟合。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>正确选项：A、B、D。</strong></li>
        <li><strong>C 错误：</strong>Random Forest 增大树数 $B$ 只会让方差收敛到平台值而不会过拟合；只有 Boosting 在 $B$ 过大时才会不断拟合噪声导致过拟合。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q15: Multi-select — Logistic MLE/MAP, Sigmoid+L2 Backprop & Frozen BN (4 pts)
  // =========================================================================
  {
    id: 15,
    section: "Short questions",
    topic: "Multi-select: Logistic MLE/MAP, Backprop loss & frozen BatchNorm",
    week: "W5 + W9 + W10",
    points: 4,
    type: "checkbox",
    promptHtml: `
      <p><strong>Select ALL statements that are TRUE regarding Logistic Regression and Neural Networks:</strong></p>
    `,
    options: [
      { id: "A", text: "A. On linearly separable data, unregularized logistic regression has no finite MLE weight vector (||w|| → ∞), whereas MAP estimation with a zero-mean Gaussian prior on non-bias weights adds an L2 penalty and yields a finite solution." },
      { id: "B", text: "B. If a single-output neural network uses a sigmoid activation ŷ = σ(z_O) trained with squared error loss L = ½(ŷ − y)², the output gradient simplifies to ∂L / ∂z_O = ŷ − y." },
      { id: "C", text: "C. Setting param.requires_grad = False on a pretrained backbone freezes its learnable weights, but does NOT stop its BatchNorm2d layers from updating running_mean and running_var during forward passes unless .eval() is set." },
      { id: "D", text: "D. PyTorch's nn.Dropout(p) uses inverted dropout: during training it scales surviving activations by 1 / (1 − p), so during model.eval() activations pass through unchanged." }
    ],
    answers: ["A", "C", "D"],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>选出关于逻辑回归与神经网络中<strong>所有正确</strong>的陈述（串联 W5.1(d) + H9.9 + H10.9 三大核心细节）。</p>
    `,
    conceptHtml: `
      <h4>对应课件与作业核心陷阱（<code>5-logistic-regression.pdf</code> p.19/32 + <code>H9.9</code> + <code>H10.9</code>）</h4>
      <ul>
        <li><strong>陷阱 B（H9.9 必考区分）：</strong>只有 <strong>Sigmoid + Binary Cross-Entropy</strong> 时，$\\frac{\\partial L}{\\partial z_O}$ 才会神奇约分变成 $\\hat{y} - y$；如果题目用的是 <strong>Sigmoid + Squared Error（L2 损失）</strong>，链式法则是 $\\frac{\\partial L}{\\partial z_O} = (\\hat{y} - y)\\hat{y}(1 - \\hat{y})$，千万不能乱用约分捷径！</li>
        <li><strong>陷阱 C（H10.9 迁移学习细节）：</strong><code>requires_grad = False</code> 只关掉梯度计算，但 <code>BatchNorm2d</code> 的滑动均值/方差是在前向传播里直接动量更新的，只有调用 <code>.eval()</code> 才会冻结统计量。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>正确选项：A、C、D。</strong></li>
        <li><strong>A 正确：</strong>线性可分时无正则 MLE 会把 $\\|\\mathbf{w}\\|$ 推向无穷大以令概率趋于 0/1；高斯先验对应 L2 惩罚从而保证有限解。</li>
        <li><strong>B 错误：</strong>平方损失配 Sigmoid 的导数是 $(\\hat{y}-y)\\hat{y}(1-\\hat{y})$，多乘了饱和项 $\\hat{y}(1-\\hat{y})$。</li>
        <li><strong>C、D 正确：</strong>均为 PyTorch <code>BatchNorm2d</code> 与 Inverted Dropout 的标准机制。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q16: Multi-select — Unsupervised & Self-Supervised Learning (4 pts)
  // =========================================================================
  {
    id: 16,
    section: "Short questions",
    topic: "Multi-select: PCA, K-means, Word2Vec & GANs",
    week: "W11",
    points: 4,
    type: "checkbox",
    promptHtml: `
      <p><strong>Select ALL statements that are TRUE regarding Unsupervised and Self-Supervised Learning (Week 11):</strong></p>
    `,
    options: [
      { id: "A", text: "A. Standard PCA requires mean-centering each feature first, and its top k principal directions are mutually orthogonal unit eigenvectors corresponding to the k largest eigenvalues of the sample covariance matrix." },
      { id: "B", text: "B. K-means clustering is guaranteed to converge to the global minimum of within-cluster sum of squares regardless of initialization, and is invariant to feature rescaling." },
      { id: "C", text: "C. Word2Vec is a self-supervised method that learns dense word representations by solving a pretext task constructed automatically from raw text (e.g., predicting surrounding context words) without human-annotated labels." },
      { id: "D", text: "D. In a Generative Adversarial Network (GAN), the Discriminator learns to distinguish real samples from generated ones, while the Generator learns to map random noise z to samples that fool the Discriminator." }
    ],
    answers: ["A", "C", "D"],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>选出关于第 11 周无监督与自监督学习（PCA、K-means、Word2Vec、GAN）中<strong>所有正确</strong>的陈述。</p>
    `,
    conceptHtml: `
      <h4>对应课件知识点（<code>10-unsupervised.pdf</code> pp.3–20）</h4>
      <ul>
        <li><strong>PCA：</strong>必须先减均值中心化（centering），主成分方向是协方差矩阵前 $k$ 大特征值对应的两两正交单位特征向量（等价于最大化投影方差 / 最小化线性重构误差）。</li>
        <li><strong>K-means 两大局限：</strong>交替优化非凸目标，<strong>只保证收敛到局部最优</strong>（对初始质心敏感，需多次随机重启或 K-means++）；且基于欧氏距离，<strong>对特征缩放敏感</strong>。</li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准分步解析</h4>
      <ul>
        <li><strong>正确选项：A、C、D。</strong></li>
        <li><strong>B 错误：</strong>K-means 既不保证全局最优（仅收敛至局部极小），也不对特征尺度缩放保持不变。</li>
      </ul>
    `
  },

  // =========================================================================
  // Q17: Large 4-Part Coding Question — GroupKFold + Fold-Local FS + One-SE (20 pts)
  // =========================================================================
  {
    id: 17,
    section: "Large coding question",
    topic: "4-part coding: Wind turbine GroupKFold + fold-local FS + One-SE",
    week: "W1–W8 Comprehensive",
    points: 20,
    type: "coding",
    codingId: "Q17",
    notebookPath: "./assets/workspace/Q17_turbine_pipeline/Workbook.ipynb",
    csvPaths: [
      "./assets/workspace/Q17_turbine_pipeline/train.csv",
      "./assets/workspace/Q17_turbine_pipeline/test.csv"
    ],
    promptHtml: `
      <p>An offshore wind energy operator monitors wind turbines to predict <strong>gearbox faults</strong> within the next 7 days from SCADA vibration and thermal sensors. Telemetry from 50 turbines is pre-loaded into <code>df_tr</code> (35 turbines) and <code>df_ts</code> (15 distinct turbines). Because samples from the same turbine share mechanical resonance characteristics — and the model will be deployed on <strong>newly installed turbines</strong> — cross-validation must group by <code>turbine_id</code> via <code>GroupKFold</code>.</p>
      <ul>
        <li><code>turbine_id</code>: turbine group identifier (use <strong>ONLY</strong> as <code>groups</code> in <code>GroupKFold</code>, NOT as a feature!)</li>
        <li><code>post_inspection_downtime_hr</code>: hours offline after inspection (<strong>exclude</strong> — post-event leakage!)</li>
        <li><code>bearing_temp_c, rms_vibration, rotor_rpm, oil_particle_ppm, ambient_wind_ms</code> + <code>aux_sensor_01 ... aux_sensor_45</code>: numeric sensors</li>
        <li><code>cooling_mode</code>: ordinal (<code>'passive': 0, 'standard': 1, 'active': 2</code> via <code>.map</code>)</li>
        <li><code>coastal_sector</code>: nominal (<code>'north', 'central', 'south'</code> via <code>pd.get_dummies(..., columns=['coastal_sector'], dtype=int)</code> + align <code>X_ts</code> to <code>X_tr</code>)</li>
        <li><code>gearbox_fault</code>: binary target (<code>0</code> or <code>1</code>)</li>
      </ul>
      <p><strong>4 Graded Parts:</strong></p>
      <ul>
        <li><strong>Part 1 (5 pts):</strong> Create clean encoded <code>X_tr, X_ts, y_tr, y_ts</code>, standardize with <code>StandardScaler</code> fit on <code>X_tr</code>, fit baseline <code>LogisticRegression(C=10.0, max_iter=1000, random_state=20)</code>, and compute <code>y_ts_hat_base</code> &amp; <code>bal_acc_base</code> (<code>balanced_accuracy_score</code>).</li>
        <li><strong>Part 2 (7 pts):</strong> Over <code>C_grid = [0.005, 0.02, 0.1, 0.5, 5.0]</code> and <code>GroupKFold(n_splits=5)</code> grouped by <code>df_tr['turbine_id']</code>, inside <strong>every fold</strong> fit <code>StandardScaler()</code> and <code>SelectPercentile(f_classif, percentile=15)</code> strictly on that fold's training split, fit <code>LogisticRegression(C=c_val, max_iter=1000, random_state=20)</code>, and store validation Balanced Accuracy in 2D array <code>val_scores</code> of shape <code>(5, 5)</code>.</li>
        <li><strong>Part 3 (4 pts):</strong> Using <code>se_scores = np.std(val_scores, axis=1, ddof=0) / np.sqrt(n_splits - 1)</code>, compute floats <code>C_best</code>, <code>score_target</code>, and <code>C_one_se</code> (smallest $C$ meeting <code>mean_scores &gt;= score_target</code>).</li>
        <li><strong>Part 4 (4 pts):</strong> Refit <code>StandardScaler()</code> + <code>SelectPercentile(f_classif, percentile=15)</code> + <code>LogisticRegression(C=C_one_se, max_iter=1000, random_state=20)</code> on full <code>X_tr, y_tr</code> and evaluate <code>y_ts_prob_final</code>, <code>y_ts_hat_final</code>, and <code>bal_acc_final</code> on <code>X_ts, y_ts</code>.</li>
      </ul>
    `,
    readonlySetup: `import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import GroupKFold\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.feature_selection import SelectPercentile, f_classif\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import balanced_accuracy_score\n\ndf_tr = pd.read_csv('train.csv')  # Pre-loaded! Do NOT re-read CSVs in #grade\ndf_ts = pd.read_csv('test.csv')`,
    starterCells: [
      {
        id: "p1",
        title: "#grade Part 1 (5 pts) — Slicing, Ordinal + One-Hot Encoding & Baseline",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\n\n# Create X_tr, X_ts, y_tr, y_ts, y_ts_hat_base, bal_acc_base\n`
      },
      {
        id: "p2",
        title: "#grade Part 2 (7 pts) — GroupKFold with Fold-Local Scaling & SelectPercentile",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\nC_grid = [0.005, 0.02, 0.1, 0.5, 5.0]\nn_splits = 5\n\n# Compute val_scores of shape (len(C_grid), n_splits)\n`
      },
      {
        id: "p3",
        title: "#grade Part 3 (4 pts) — Best C & One-SE Rule Selection",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\n\n# Compute C_best, score_target, C_one_se\n`
      },
      {
        id: "p4",
        title: "#grade Part 4 (4 pts) — Full Training Refit & Final Test Evaluation",
        code: `#grade (write your code in this cell and DO NOT DELETE THIS LINE)\n\n# Compute y_ts_prob_final, y_ts_hat_final, bal_acc_final\n`
      }
    ],
    rubricChecks: [
      { label: "Part 1: Excludes turbine_id & post_inspection_downtime_hr; encodes cooling_mode (.map) & coastal_sector (get_dummies + reindex)", pts: 5, mustMatch: /\.map\s*\(.*get_dummies\s*\(.*reindex/s, mustNotMatch: /read_csv\s*\(/ },
      { label: "Part 2: GroupKFold(n_splits=5) with groups=df_tr['turbine_id'] and fold-local StandardScaler + SelectPercentile(f_classif, percentile=15)", pts: 7, mustMatch: /GroupKFold\s*\(.*groups\s*=.*SelectPercentile\s*\(\s*f_classif\s*,\s*percentile\s*=\s*15\s*\)/s },
      { label: "Part 3: Computes ddof=0 / sqrt(n_splits - 1), C_best, score_target (mean - se), and C_one_se = min C", pts: 4, mustMatch: /sqrt\s*\(\s*n_splits\s*-\s*1\s*\).*score_target.*min\s*\(/s },
      { label: "Part 4: Refits scaler + SelectPercentile + LogisticRegression(C=C_one_se) on full X_tr and computes y_ts_prob_final, y_ts_hat_final, bal_acc_final", pts: 4, mustMatch: /C\s*=\s*C_one_se.*predict_proba.*balanced_accuracy_score/s }
    ],
    zhHtml: `
      <h4>原题中文直译</h4>
      <p>海上风电运营商根据振动与温度传感器预测风机未来 7 天内是否发生齿轮箱故障（<code>gearbox_fault</code>）。<code>df_tr</code>（35 台风机）和 <code>df_ts</code>（15 台全新风机）已加载完毕。因为同一台风机样本高度相关且模型用于新风机，交叉验证必须用 <code>GroupKFold</code> 按 <code>turbine_id</code> 分组。请按 4 个部分依次完成：(1) 剔除 ID 和事后停机时长泄漏列，完成有序映射 + 独热编码对齐 + 基线测试；(2) 5 折 <code>GroupKFold</code> 内独立拟合标准化与前 15% F 检验特征选择；(3) 计算标准误并用 One-SE 规则选出最小 $C$；(4) 全量训练集重拟合并评估测试集。</p>
    `,
    conceptHtml: `
      <h4>对应期中压轴题模板（PE1 Q15 + E1 Q17 + H8.6 三合一黄金骨架！）</h4>
      <ul>
        <li><strong>可直接抄进你 4 页纸质 Cheat Sheet 的万能大题四步骨架：</strong>
          <ol>
            <li><code>get_dummies</code> 后永远跟一句 <code>X_ts = X_ts.reindex(columns=X_tr.columns, fill_value=0)</code>（防测试集缺某个类别导致列数不等！）。</li>
            <li><code>for j, (tr_idx, val_idx) in enumerate(gkf.split(X_tr, y_tr, groups=df_tr['turbine_id'])):</code> 循环内部新建 <code>StandardScaler()</code> 和变换器，对 <code>X_tr.iloc[tr_idx]</code> 做 <code>fit_transform</code>，对 <code>X_tr.iloc[val_idx]</code> 只做 <code>transform</code>！</li>
            <li>Fraida 课程固定标准误公式：<code>se = np.std(val_scores, axis=1, ddof=0) / np.sqrt(n_splits - 1)</code>。</li>
            <li>最后别忘了在<strong>完整 <code>X_tr, y_tr</code></strong> 上重新 <code>fit</code> 整套变换器 + 最终模型再测 <code>X_ts</code>！</li>
          </ol>
        </li>
      </ul>
    `,
    solutionHtml: `
      <h4>标准满分参考代码（在本地判分中实测将测试集 Balanced Accuracy 从 0.6558 提升至 0.6935！）</h4>
      <pre class="code-readonly"># Part 1
drop_cols = ['turbine_id', 'post_inspection_downtime_hr', 'gearbox_fault']
X_tr = df_tr.drop(columns=drop_cols).copy()
X_ts = df_ts.drop(columns=drop_cols).copy()
y_tr = df_tr['gearbox_fault'].copy()
y_ts = df_ts['gearbox_fault'].copy()

cool_map = {'passive': 0, 'standard': 1, 'active': 2}
X_tr['cooling_mode'] = X_tr['cooling_mode'].map(cool_map)
X_ts['cooling_mode'] = X_ts['cooling_mode'].map(cool_map)

X_tr = pd.get_dummies(X_tr, columns=['coastal_sector'], dtype=int)
X_ts = pd.get_dummies(X_ts, columns=['coastal_sector'], dtype=int)
X_ts = X_ts.reindex(columns=X_tr.columns, fill_value=0)

sc_base = StandardScaler()
X_tr_b = sc_base.fit_transform(X_tr)
X_ts_b = sc_base.transform(X_ts)
clf_base = LogisticRegression(C=10.0, max_iter=1000, random_state=20).fit(X_tr_b, y_tr)
y_ts_hat_base = clf_base.predict(X_ts_b)
bal_acc_base = float(balanced_accuracy_score(y_ts, y_ts_hat_base))

# Part 2
C_grid = [0.005, 0.02, 0.1, 0.5, 5.0]
n_splits = 5
gkf = GroupKFold(n_splits=n_splits)
groups_tr = df_tr['turbine_id']
val_scores = np.zeros((len(C_grid), n_splits))

for i, c_val in enumerate(C_grid):
    for j, (tr_idx, val_idx) in enumerate(gkf.split(X_tr, y_tr, groups=groups_tr)):
        sc = StandardScaler()
        X_f_tr = sc.fit_transform(X_tr.iloc[tr_idx])
        X_f_val = sc.transform(X_tr.iloc[val_idx])
        sel = SelectPercentile(f_classif, percentile=15)
        X_f_tr_s = sel.fit_transform(X_f_tr, y_tr.iloc[tr_idx])
        X_f_val_s = sel.transform(X_f_val)
        clf = LogisticRegression(C=c_val, max_iter=1000, random_state=20)
        clf.fit(X_f_tr_s, y_tr.iloc[tr_idx])
        val_scores[i, j] = balanced_accuracy_score(y_tr.iloc[val_idx], clf.predict(X_f_val_s))

# Part 3
mean_scores = np.mean(val_scores, axis=1)
se_scores = np.std(val_scores, axis=1, ddof=0) / np.sqrt(n_splits - 1)
best_idx = int(np.argmax(mean_scores))
C_best = float(C_grid[best_idx])
score_target = float(mean_scores[best_idx] - se_scores[best_idx])
C_arr = np.array(C_grid, dtype=float)
C_one_se = float(np.min(C_arr[mean_scores >= score_target]))

# Part 4
sc_f = StandardScaler()
X_tr_f = sc_f.fit_transform(X_tr)
X_ts_f = sc_f.transform(X_ts)
sel_f = SelectPercentile(f_classif, percentile=15)
X_tr_fs = sel_f.fit_transform(X_tr_f, y_tr)
X_ts_fs = sel_f.transform(X_ts_f)
clf_f = LogisticRegression(C=C_one_se, max_iter=1000, random_state=20).fit(X_tr_fs, y_tr)
y_ts_prob_final = clf_f.predict_proba(X_ts_fs)[:, 1]
y_ts_hat_final = clf_f.predict(X_ts_fs)
bal_acc_final = float(balanced_accuracy_score(y_ts, y_ts_hat_final))</pre>
    `
  }
];
