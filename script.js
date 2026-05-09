/* ======================================================
    GLOSSARY DATA
====================================================== */
const GLOSSARY = [
  {
    term: "Perceptron / Neuron",
    def: "The basic unit of a neural network. Computes a weighted sum of inputs, adds a bias, then passes the result through an activation function.",
    formula: "output = activation(Σ wᵢxᵢ + b)",
  },
  {
    term: "Weight (w)",
    def: "A learnable scalar parameter on each connection. Represents how much influence an input has on a neuron's output. Updated during backpropagation.",
    formula: "z = w₁x₁ + w₂x₂ + ... + b",
  },
  {
    term: "Bias (b)",
    def: "A learnable offset added to the weighted sum. Shifts the activation function, allowing the network to fit data not passing through the origin.",
    formula: "z = Σwᵢxᵢ + b",
  },
  {
    term: "Input Layer",
    def: "The first layer. Passes raw feature values (x₁, x₂, …) directly forward without any transformation.",
    formula: "a⁽⁰⁾ = x",
  },
  {
    term: "Hidden Layer",
    def: "Intermediate layer(s) between input and output. Apply non-linear transformations to extract features. More hidden neurons → more expressive model.",
    formula: "a⁽¹⁾ = activation(W⁽¹⁾a⁽⁰⁾ + b⁽¹⁾)",
  },
  {
    term: "Output Layer",
    def: "The final layer. Its activation matches the task: linear for regression, sigmoid for binary classification, softmax for multi-class.",
    formula: "ŷ = activation_out(W⁽²⁾a⁽¹⁾ + b⁽²⁾)",
  },
  {
    term: "Sigmoid σ(z)",
    def: "Squashes input to (0,1). Used for binary classification outputs. Vanishing gradient problem at extremes.",
    formula: "σ(z) = 1/(1+e⁻ᶻ)  |  σ'(z) = σ(z)(1-σ(z))",
  },
  {
    term: "ReLU",
    def: "Rectified Linear Unit. Returns 0 for negative inputs, z for positive. Fast, avoids vanishing gradients, but can 'die' (stay 0 forever).",
    formula: "f(z) = max(0,z)  |  f'(z) = 1 if z>0 else 0",
  },
  {
    term: "Tanh",
    def: "Hyperbolic tangent. Squashes input to (-1,1). Zero-centred, better than sigmoid for hidden layers in some cases.",
    formula: "tanh(z) = (eᶻ-e⁻ᶻ)/(eᶻ+e⁻ᶻ)  |  tanh'(z) = 1-tanh²(z)",
  },
  {
    term: "Softmax",
    def: "Converts a vector of scores to probabilities summing to 1. Used in multi-class output layers.",
    formula: "softmax(zᵢ) = e^zᵢ / Σⱼe^zⱼ",
  },
  {
    term: "MSE Loss",
    def: "Mean Squared Error. Average of squared differences between prediction and true value. Used for regression.",
    formula: "L = ½(ŷ - y)²  |  ∂L/∂ŷ = (ŷ - y)",
  },
  {
    term: "Binary Cross-Entropy",
    def: "Loss for binary classification. Penalises confident wrong predictions heavily.",
    formula: "L = -y·log(ŷ)-(1-y)·log(1-ŷ)  |  δ_out = ŷ-y",
  },
  {
    term: "Categorical Cross-Entropy",
    def: "Loss for multi-class classification with softmax. Combined gradient simplifies to ŷ-y.",
    formula: "L = -Σyᵢlog(ŷᵢ)  |  δ_out = ŷ - y",
  },
  {
    term: "Forward Propagation",
    def: "Computing the network output by passing inputs through each layer sequentially from left to right.",
    formula: "a⁽ˡ⁾ = activation(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)",
  },
  {
    term: "Backward Propagation",
    def: "Computing gradients by applying the chain rule from output to input. Determines how each weight contributes to the error.",
    formula: "δ⁽ˡ⁾ = (W⁽ˡ⁺¹⁾ᵀδ⁽ˡ⁺¹⁾) ⊙ f'(z⁽ˡ⁾)",
  },
  {
    term: "SGD",
    def: "Stochastic Gradient Descent. Simplest optimiser. Updates weights by subtracting a fraction of the gradient.",
    formula: "w ← w - η·∂L/∂w",
  },
  {
    term: "Momentum",
    def: "SGD with velocity. Accumulates past gradients to smooth oscillations and speed up convergence.",
    formula: "v = β·v + (1-β)·g  |  w ← w - η·v",
  },
  {
    term: "Adam",
    def: "Adaptive Moment Estimation. Maintains per-parameter learning rates using first (mean) and second (variance) moment estimates.",
    formula: "m=β₁m+(1-β₁)g  v=β₂v+(1-β₂)g²  w←w-η·m̂/√v̂+ε",
  },
];

/* Build glossary HTML */
function buildGlossary() {
  const container = document.getElementById("glossary-items");
  container.innerHTML = GLOSSARY.map(
    (g, i) => `
    <div class="glossary-item" id="gi-${i}">
      <div class="term" onclick="toggleGlossaryItem(${i})">
        ${g.term}
        <span class="toggle-icon">▼</span>
      </div>
      <div class="definition">
        ${g.def}
        <div class="formula-block">${g.formula}</div>
      </div>
    </div>
  `,
  ).join("");
}

function toggleGlossary() {
  document.getElementById("glossary-panel").classList.toggle("open");
}

function toggleGlossaryItem(i) {
  document.getElementById("gi-" + i).classList.toggle("open");
}

/* ======================================================
           DATASETS
           ====================================================== */
const DATASETS = {
  linear: {
    name: "Linear Regression",
    inputs: 2,
    outputSize: 1,
    outputActivation: "linear",
    lossType: "mse",
    data: [
      { x: [1, 2], y: 8 },
      { x: [2, 1], y: 7 },
      { x: [3, 3], y: 15 },
      { x: [4, 2], y: 14 },
      { x: [2, 4], y: 16 },
      { x: [5, 1], y: 13 },
    ],
    classColors: null,
  },
  binary: {
    name: "Binary Classification (XOR)",
    inputs: 2,
    outputSize: 1,
    outputActivation: "sigmoid",
    lossType: "bce",
    data: [
      { x: [0, 0], y: 0 },
      { x: [0, 1], y: 1 },
      { x: [1, 0], y: 1 },
      { x: [1, 1], y: 0 },
    ],
    classColors: ["#49B6E5", "#DC2626"],
  },
  categorical: {
    name: "Multi-class (3 Classes)",
    inputs: 2,
    outputSize: 3,
    outputActivation: "softmax",
    lossType: "cce",
    data: [
      { x: [1.0, 1.0], y: [1, 0, 0] },
      { x: [1.5, 1.0], y: [1, 0, 0] },
      { x: [3.0, 3.0], y: [0, 1, 0] },
      { x: [3.5, 3.0], y: [0, 1, 0] },
      { x: [5.0, 1.0], y: [0, 0, 1] },
      { x: [5.5, 1.5], y: [0, 0, 1] },
    ],
    classColors: ["#49B6E5", "#D97706", "#DC2626"],
  },
};

/* ======================================================
           NEURAL NETWORK STATE
           ====================================================== */
let nn = {}; // network params
let config = {}; // user config
let stepState = {}; // step-by-step state
let trainHandle = null;

/* ======================================================
           ACTIVATION FUNCTIONS
           ====================================================== */
const ACT = {
  sigmoid: {
    f: (z) => 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, z)))),
    df: (a) => a * (1 - a),
    name: "σ(z) = 1/(1+e⁻ᶻ)",
    dfName: "σ'(z) = σ(1-σ)",
  },
  relu: {
    f: (z) => Math.max(0, z),
    df: (a) => (a > 0 ? 1 : 0),
    name: "max(0,z)",
    dfName: "f'(z) = 1 if a>0 else 0",
  },
  tanh: {
    f: (z) => Math.tanh(z),
    df: (a) => 1 - a * a,
    name: "tanh(z)",
    dfName: "f'(z) = 1 - tanh²(z)",
  },
  linear: {
    f: (z) => z,
    df: () => 1,
    name: "z (identity)",
    dfName: "f'(z) = 1",
  },
  softmax: {
    // Applied vector-wise; derivative handled via combined gradient
    fVec: (z) => {
      const max = Math.max(...z);
      const exps = z.map((v) => Math.exp(v - max));
      const sum = exps.reduce((a, b) => a + b, 0);
      return exps.map((e) => e / sum);
    },
    name: "softmax(z)",
    dfName: "δ = ŷ - y (combined with CCE)",
  },
};

/* ======================================================
           INIT / REINIT
           ====================================================== */
function initNetwork() {
  const ds = DATASETS[config.dataset];
  const nIn = ds.inputs;
  const nH = config.hiddenSize;
  const nOut = ds.outputSize;

  // Xavier-ish init: uniform [-0.8, 0.8]
  const rand = () => Math.random() * 1.6 - 0.8;
  const mat = (r, c) =>
    Array.from({ length: r }, () => Array.from({ length: c }, rand));
  const vec = (n) => Array.from({ length: n }, rand);

  nn = {
    // input→hidden: shape [nH][nIn]
    W1: mat(nH, nIn),
    b1: vec(nH),
    // hidden→output: shape [nOut][nH]
    W2: mat(nOut, nH),
    b2: vec(nOut),
    // Adam / Momentum moments
    mW1: Array.from({ length: nH }, () => Array(nIn).fill(0)),
    vW1: Array.from({ length: nH }, () => Array(nIn).fill(0)),
    mb1: Array(nH).fill(0),
    vb1: Array(nH).fill(0),
    mW2: Array.from({ length: nOut }, () => Array(nH).fill(0)),
    vW2: Array.from({ length: nOut }, () => Array(nH).fill(0)),
    mb2: Array(nOut).fill(0),
    vb2: Array(nOut).fill(0),
    t: 0,
    nIn,
    nH,
    nOut,
  };

  stepState = { phase: "idle", microStep: 0, fwd: null, bwd: null };
  populateSampleSelect();
  drawNetwork();
}

function reinitWeights() {
  stopTraining();
  clearCharts();
  initNetwork();
  resetSteps();
}

function resetAll() {
  stopTraining();
  clearCharts();
  initNetwork();
  resetSteps();
  document.getElementById("step-content").innerHTML =
    '<div class="step-placeholder">Select a sample and click <strong>Forward</strong> to begin.</div>';
}

/* ======================================================
           CONFIG MANAGEMENT
           ====================================================== */
function getConfig() {
  return {
    dataset: document.querySelector('input[name="dataset"]:checked').value,
    hiddenSize: parseInt(document.getElementById("hidden-size").value),
    activation: document.getElementById("activation").value,
    optimiser: document.getElementById("optimiser").value,
    lr: Math.pow(10, parseFloat(document.getElementById("lr").value)),
    momentumBeta: parseFloat(document.getElementById("momentum-beta").value),
    adamB1: parseFloat(document.getElementById("adam-b1").value),
    adamB2: parseFloat(document.getElementById("adam-b2").value),
    adamEps: parseFloat(document.getElementById("adam-eps").value),
    epochs: parseInt(document.getElementById("epochs").value),
  };
}

function updateConfig() {
  config = getConfig();
}

function updateHiddenSize(v) {
  document.getElementById("hidden-size-display").textContent = "N = " + v;
  stopTraining();
  config = getConfig();
  initNetwork();
  resetSteps();
  clearCharts();
  updateArchBadge();
}

function updateLR(v) {
  const lr = Math.pow(10, parseFloat(v));
  document.getElementById("lr-display").textContent = "η = " + lr.toFixed(4);
  config = getConfig();
}

function updateOptimiser() {
  const opt = document.getElementById("optimiser").value;
  document.getElementById("adam-params").className =
    "adam-params" + (opt === "adam" ? " visible" : "");
  document.getElementById("beta-param").className =
    "control-group momentum-param" +
    (["momentum", "adam"].includes(opt) ? " visible" : "");
  config = getConfig();
}

function updateArchBadge() {
  const ds = DATASETS[config.dataset];
  document.getElementById("arch-badge").textContent =
    `${ds.inputs} → ${config.hiddenSize} → ${ds.outputSize}`;
}

/* ======================================================
           FORWARD PASS (returns cache)
           ====================================================== */
function forwardPass(x) {
  const ds = DATASETS[config.dataset];
  const act = ACT[config.activation];

  // Hidden layer
  const z1 = nn.W1.map(
    (wRow, j) => wRow.reduce((s, w, i) => s + w * x[i], 0) + nn.b1[j],
  );
  const a1 = z1.map((z) => act.f(z));

  // Output layer
  let a2;
  const z2 = nn.W2.map(
    (wRow, k) => wRow.reduce((s, w, j) => s + w * a1[j], 0) + nn.b2[k],
  );

  if (ds.outputActivation === "softmax") {
    a2 = ACT.softmax.fVec(z2);
  } else if (ds.outputActivation === "sigmoid") {
    a2 = z2.map((z) => ACT.sigmoid.f(z));
  } else {
    a2 = z2.map((z) => z); // linear
  }

  return { x, z1, a1, z2, a2 };
}

/* ======================================================
           LOSS
           ====================================================== */
function computeLoss(pred, yTrue) {
  const ds = DATASETS[config.dataset];
  const ys = Array.isArray(yTrue) ? yTrue : [yTrue];
  const ps = Array.isArray(pred) ? pred : [pred];

  if (ds.lossType === "mse") {
    return 0.5 * ps.reduce((s, p, i) => s + Math.pow(p - ys[i], 2), 0);
  } else if (ds.lossType === "bce") {
    const eps = 1e-12;
    return -ys.reduce(
      (s, y, i) =>
        s + y * Math.log(ps[i] + eps) + (1 - y) * Math.log(1 - ps[i] + eps),
      0,
    );
  } else {
    const eps = 1e-12;
    return -ys.reduce((s, y, i) => s + y * Math.log(ps[i] + eps), 0);
  }
}

/* ======================================================
           BACKWARD PASS + UPDATE
           ====================================================== */
function backwardAndUpdate(cache, yTrue) {
  const { x, z1, a1, z2, a2 } = cache;
  const ds = DATASETS[config.dataset];
  const ys = Array.isArray(yTrue) ? yTrue : [yTrue];
  const act = ACT[config.activation];

  // Output deltas (combined loss+activation gradient)
  // For MSE+linear: δ = a - y; BCE+sigmoid: δ = a - y; CCE+softmax: δ = a - y
  const delta2 = a2.map((a, i) => a - ys[i]);

  // Gradients for W2, b2
  const dW2 = delta2.map((d) => a1.map((h) => d * h));
  const db2 = delta2.slice();

  // Hidden layer deltas
  const delta1 = a1.map((a, j) => {
    const sum = delta2.reduce((s, d, k) => s + d * nn.W2[k][j], 0);
    const deriv = act.df(a);
    return sum * deriv;
  });

  const dW1 = delta1.map((d) => x.map((xi) => d * xi));
  const db1 = delta1.slice();

  // Apply optimiser updates
  nn.t++;
  applyUpdate(nn.W1, dW1, nn.mW1, nn.vW1, "matrix");
  applyUpdate(nn.b1, db1, nn.mb1, nn.vb1, "vector");
  applyUpdate(nn.W2, dW2, nn.mW2, nn.vW2, "matrix");
  applyUpdate(nn.b2, db2, nn.mb2, nn.vb2, "vector");

  return { delta2, delta1, dW2, db2, dW1, db1 };
}

function applyUpdate(param, grad, m, v, type) {
  const lr = config.lr;
  const opt = config.optimiser;
  const t = nn.t;

  if (type === "matrix") {
    param.forEach((row, i) => {
      row.forEach((_, j) => {
        const g = clampGrad(grad[i][j]);
        if (opt === "sgd") {
          row[j] -= lr * g;
        } else if (opt === "momentum") {
          const beta = config.momentumBeta;
          m[i][j] = beta * m[i][j] + (1 - beta) * g;
          row[j] -= lr * m[i][j];
        } else {
          // adam
          const b1 = config.adamB1,
            b2 = config.adamB2,
            eps = config.adamEps;
          m[i][j] = b1 * m[i][j] + (1 - b1) * g;
          v[i][j] = b2 * v[i][j] + (1 - b2) * g * g;
          const mHat = m[i][j] / (1 - Math.pow(b1, t));
          const vHat = v[i][j] / (1 - Math.pow(b2, t));
          row[j] -= (lr * mHat) / (Math.sqrt(vHat) + eps);
        }
      });
    });
  } else {
    param.forEach((_, i) => {
      const g = clampGrad(grad[i]);
      if (opt === "sgd") {
        param[i] -= lr * g;
      } else if (opt === "momentum") {
        const beta = config.momentumBeta;
        m[i] = beta * m[i] + (1 - beta) * g;
        param[i] -= lr * m[i];
      } else {
        const b1 = config.adamB1,
          b2 = config.adamB2,
          eps = config.adamEps;
        m[i] = b1 * m[i] + (1 - b1) * g;
        v[i] = b2 * v[i] + (1 - b2) * g * g;
        const mHat = m[i] / (1 - Math.pow(b1, t));
        const vHat = v[i] / (1 - Math.pow(b2, t));
        param[i] -= (lr * mHat) / (Math.sqrt(vHat) + eps);
      }
    });
  }
}

function clampGrad(g) {
  return Math.max(-5, Math.min(5, g));
}

/* ======================================================
           TRAINING LOOP
           ====================================================== */
let lossHistory = [];
let accHistory = [];
let currentEpoch = 0;
let totalEpochs = 0;
let isTraining = false;

function startTraining() {
  if (isTraining) stopTraining();
  config = getConfig();
  lossHistory = [];
  accHistory = [];
  currentEpoch = 0;
  totalEpochs = config.epochs;
  isTraining = true;
  clearCharts();
  initCharts();
  runEpoch();
}

function stopTraining() {
  isTraining = false;
  if (trainHandle) {
    clearTimeout(trainHandle);
    trainHandle = null;
  }
}

function runEpoch() {
  if (!isTraining || currentEpoch >= totalEpochs) {
    isTraining = false;
    document.getElementById("epoch-display").textContent =
      `Done! (${totalEpochs} epochs)`;
    updateDecisionBoundary();
    return;
  }

  const ds = DATASETS[config.dataset];
  let totalLoss = 0;
  let correct = 0;

  // Full-batch gradient descent: accumulate gradients over all samples, average
  // For simplicity: run stochastic (one sample at a time), full pass = one epoch
  ds.data.forEach((sample) => {
    const cache = forwardPass(sample.x);
    totalLoss += computeLoss(
      cache.a2.length === 1 ? cache.a2[0] : cache.a2,
      sample.y,
    );
    if (ds.lossType !== "mse") {
      const pred = getPredClass(cache.a2, ds);
      const truth = getTrueClass(sample.y, ds);
      if (pred === truth) correct++;
    }
    backwardAndUpdate(cache, sample.y);
  });

  const avgLoss = totalLoss / ds.data.length;
  lossHistory.push(avgLoss);

  currentEpoch++;
  const progress = (currentEpoch / totalEpochs) * 100;
  document.getElementById("train-progress").style.width = progress + "%";
  document.getElementById("epoch-display").textContent =
    `Epoch ${currentEpoch} / ${totalEpochs}`;
  document.getElementById("metric-loss").textContent = avgLoss.toFixed(5);
  document.getElementById("loss-badge").textContent =
    "Loss: " + avgLoss.toFixed(4);

  if (ds.lossType !== "mse") {
    const acc = ((correct / ds.data.length) * 100).toFixed(1);
    accHistory.push(parseFloat(acc));
    document.getElementById("metric-acc").textContent = acc + "%";
    document.getElementById("acc-badge").textContent = "Acc: " + acc + "%";
  }

  updateLossChart();
  if (currentEpoch % 20 === 0 || currentEpoch === totalEpochs) {
    drawNetwork();
    updateDecisionBoundary();
  }

  trainHandle = setTimeout(runEpoch, 0);
}

function getPredClass(a2, ds) {
  if (ds.outputSize === 1) return a2[0] >= 0.5 ? 1 : 0;
  return a2.indexOf(Math.max(...a2));
}

function getTrueClass(y, ds) {
  if (!Array.isArray(y)) return y;
  return y.indexOf(Math.max(...y));
}

/* ======================================================
           STEP-BY-STEP
           ====================================================== */
function populateSampleSelect() {
  const ds = DATASETS[config.dataset];
  const sel = document.getElementById("step-sample");
  sel.innerHTML = ds.data
    .map((d, i) => {
      const yStr = Array.isArray(d.y) ? "[" + d.y.join(",") + "]" : d.y;
      return `<option value="${i}">Sample ${i + 1}: x=[${d.x.join(",")}] y=${yStr}</option>`;
    })
    .join("");
}

function resetSteps() {
  stepState = {
    phase: "idle",
    microStep: 0,
    fwd: null,
    bwd: null,
    steps: [],
    stepIdx: 0,
  };
  document.getElementById("btn-forward").disabled = false;
  document.getElementById("btn-backward").disabled = true;
  document.getElementById("step-hint").textContent = "Click Forward to start ▶";
  document.getElementById("step-counter").style.display = "none";
  document.getElementById("step-title").textContent = "🔢 Calculation Steps";
  document.getElementById("step-content").innerHTML =
    '<div class="step-placeholder">Select a sample and click <strong>Forward</strong>.</div>';
  drawNetwork(null, null);
}

// Build all forward + backward steps for one sample
function buildSteps(sampleIdx) {
  const ds = DATASETS[config.dataset];
  const sample = ds.data[sampleIdx];
  const x = sample.x;
  const yTrue = sample.y;
  const act = ACT[config.activation];

  const steps = [];
  const fwd = forwardPass(x);

  // ---- FORWARD STEPS ----
  // Step 0: Set inputs
  steps.push({
    title: "Forward: Set Inputs",
    phase: "fwd",
    highlights: { neurons: [0, 1], connections: [] },
    render: () => `<span class="formula">Input features:</span>
x₁ = ${x[0]}
x₂ = ${x[1]}

These values are passed to each hidden neuron.`,
  });

  // Steps for each hidden neuron
  for (let j = 0; j < nn.nH; j++) {
    const terms = nn.W1[j].map((w, i) => `${f4(w)}×${x[i]}`).join(" + ");
    const z = fwd.z1[j];
    const a = fwd.a1[j];
    steps.push({
      title: `Forward: Hidden Neuron h${j + 1}`,
      phase: "fwd",
      highlights: { neurons: [0, 1, 2 + j], connections: [j] }, // input connections to this hidden
      render: () => `<span class="formula">Weighted sum z[h${j + 1}]:</span>
z[h${j + 1}] = ${nn.W1[j].map((w, i) => `w${j + 1}${i + 1}·x${i + 1}`).join(" + ")} + b[h${j + 1}]
       = ${terms} + ${f4(nn.b1[j])}
<span class="highlight">z[h${j + 1}] = ${f4(z)}</span>

<span class="formula">Activation (${config.activation}):</span>
a[h${j + 1}] = ${act.name.replace("z", `(${f4(z)})`)}
<span class="result">a[h${j + 1}] = ${f4(a)}</span>`,
    });
  }

  // Output neuron(s)
  const outActName = ds.outputActivation;
  for (let k = 0; k < nn.nOut; k++) {
    const terms = nn.W2[k]
      .map((w, j) => `${f4(w)}×${f4(fwd.a1[j])}`)
      .join(" + ");
    const z = fwd.z2[k];
    const a = fwd.a2[k];
    steps.push({
      title: `Forward: Output Neuron o${k + 1}`,
      phase: "fwd",
      highlights: { neurons: [2 + nn.nH + k], connections: [] },
      render: () => {
        let actLine = "";
        if (outActName === "softmax") {
          actLine = `\n<span class="formula">Softmax applied to all z2 values → probabilities</span>\n<span class="result">a[o${k + 1}] = ${f4(a)}</span>`;
        } else if (outActName === "sigmoid") {
          actLine = `\nActivation (sigmoid): σ(${f4(z)})\n<span class="result">a[o${k + 1}] = ${f4(a)}</span>`;
        } else {
          actLine = `\nActivation (linear): z = ${f4(z)}\n<span class="result">a[o${k + 1}] = ${f4(a)}</span>`;
        }
        return `<span class="formula">Output neuron o${k + 1} weighted sum:</span>
z[o${k + 1}] = ${nn.W2[k].map((_, j) => `w_h${j + 1}o${k + 1}·a[h${j + 1}]`).join(" + ")} + b[o${k + 1}]
       = ${terms} + ${f4(nn.b2[k])}
<span class="highlight">z[o${k + 1}] = ${f4(z)}</span>${actLine}`;
      },
    });
  }

  // Loss
  const ys = Array.isArray(yTrue) ? yTrue : [yTrue];
  const loss = computeLoss(fwd.a2.length === 1 ? fwd.a2[0] : fwd.a2, yTrue);
  steps.push({
    title: "Forward: Compute Loss",
    phase: "fwd",
    highlights: { neurons: [], connections: [] },
    render: () => {
      let lossLine = "";
      if (ds.lossType === "mse") {
        lossLine = `L = ½(ŷ - y)² = ½(${f4(fwd.a2[0])} - ${ys[0]})²`;
      } else if (ds.lossType === "bce") {
        lossLine = `L = -y·log(ŷ) - (1-y)·log(1-ŷ)\n  = -${ys[0]}·log(${f4(fwd.a2[0])}) - ${1 - ys[0]}·log(${f4(1 - fwd.a2[0])})`;
      } else {
        lossLine = `L = -Σ yᵢ·log(ŷᵢ)\n  = ${ys.map((y, i) => `-${y}·log(${f4(fwd.a2[i])})`).join(" + ")}`;
      }
      return `<span class="formula">Loss function (${ds.lossType.toUpperCase()}):</span>
${lossLine}
<span class="highlight">Loss = ${f4(loss)}</span>

Prediction: ŷ = ${fwd.a2.map(f4).join(", ")}
True:       y = ${ys.join(", ")}`;
    },
  });

  // ---- BACKWARD STEPS ----
  // Run backward computation (but don't apply yet — show formulas)
  const delta2 = fwd.a2.map((a, i) => a - ys[i]);
  const dW2 = delta2.map((d) => fwd.a1.map((h) => d * h));
  const db2 = delta2.slice();

  const actFn = ACT[config.activation];
  const delta1 = fwd.a1.map((a, j) => {
    const sum = delta2.reduce((s, d, k) => s + d * nn.W2[k][j], 0);
    return sum * actFn.df(a);
  });

  const dW1 = delta1.map((d) => x.map((xi) => d * xi));
  const db1 = delta1.slice();

  // Backward: output layer delta
  steps.push({
    title: "Backward: Output Layer δ",
    phase: "bwd",
    highlights: {
      neurons: Array.from({ length: nn.nOut }, (_, k) => 2 + nn.nH + k),
      connections: [],
    },
    render: () => {
      const note =
        ds.lossType === "mse"
          ? "∂L/∂ŷ = ŷ - y  (from ½(ŷ-y)²)\nFor linear output: ∂ŷ/∂z = 1\nδ = (ŷ-y) × 1 = ŷ - y"
          : ds.lossType === "bce"
            ? "BCE+sigmoid combined: ∂L/∂z = ŷ - y\n(∂L/∂ŷ × ∂ŷ/∂z simplifies beautifully!)"
            : "CCE+softmax combined: ∂L/∂z = ŷᵢ - yᵢ\n(gradient of softmax cross-entropy is ŷ - y)";
      return `<span class="formula">Output delta (combined gradient):</span>
${note}

δ_out = ŷ - y:
${delta2.map((d, k) => `<span class="grad">δ[o${k + 1}] = ${f4(fwd.a2[k])} - ${ys[k]} = ${f4(d)}</span>`).join("\n")}`;
    },
  });

  // Backward: output weight gradients
  steps.push({
    title: "Backward: Output Weight Gradients",
    phase: "bwd",
    highlights: { neurons: [], connections: [] },
    render: () => {
      let lines = "∂L/∂W₂[k,j] = δ[ok] × a[hj]\n∂L/∂b₂[k] = δ[ok]\n\n";
      delta2.forEach((d, k) => {
        fwd.a1.forEach((h, j) => {
          lines += `dW₂[o${k + 1},h${j + 1}] = ${f4(d)} × ${f4(h)} = <span class="grad">${f4(dW2[k][j])}</span>\n`;
        });
        lines += `db₂[o${k + 1}] = <span class="grad">${f4(db2[k])}</span>\n\n`;
      });
      return `<span class="formula">Output layer weight & bias gradients:</span>\n${lines}`;
    },
  });

  // Backward: hidden deltas
  steps.push({
    title: "Backward: Hidden Layer δ",
    phase: "bwd",
    highlights: {
      neurons: Array.from({ length: nn.nH }, (_, j) => 2 + j),
      connections: [],
    },
    render: () => {
      let lines = "δ[hj] = (Σₖ δ[ok] × W₂[k,j]) × f'(z[hj])\n\n";
      fwd.a1.forEach((a, j) => {
        const backsum = delta2.reduce((s, d, k) => s + d * nn.W2[k][j], 0);
        const deriv = actFn.df(a);
        lines += `h${j + 1}: backprop sum = ${f4(backsum)}\n`;
        lines += `     f'(${f4(fwd.z1[j])}) = ${f4(deriv)} (${config.activation})\n`;
        lines += `<span class="grad">δ[h${j + 1}] = ${f4(backsum)} × ${f4(deriv)} = ${f4(delta1[j])}</span>\n\n`;
      });
      return `<span class="formula">Hidden layer delta (chain rule):</span>\n${lines}`;
    },
  });

  // Backward: hidden weight gradients
  steps.push({
    title: "Backward: Hidden Weight Gradients",
    phase: "bwd",
    highlights: { neurons: [], connections: [] },
    render: () => {
      let lines = "∂L/∂W₁[j,i] = δ[hj] × xᵢ\n∂L/∂b₁[j] = δ[hj]\n\n";
      delta1.forEach((d, j) => {
        x.forEach((xi, i) => {
          lines += `dW₁[h${j + 1},x${i + 1}] = ${f4(d)} × ${xi} = <span class="grad">${f4(dW1[j][i])}</span>\n`;
        });
        lines += `db₁[h${j + 1}] = <span class="grad">${f4(db1[j])}</span>\n\n`;
      });
      return `<span class="formula">Hidden layer weight & bias gradients:</span>\n${lines}`;
    },
  });

  // Optimiser update step
  steps.push({
    title: "Update: Apply Optimiser",
    phase: "update",
    highlights: { neurons: [], connections: [] },
    render: () => {
      const opt = config.optimiser;
      let formula = "";
      if (opt === "sgd") {
        formula = `SGD update rule:\nw ← w - η × ∂L/∂w\nb ← b - η × ∂L/∂b\n\nη = ${config.lr}`;
      } else if (opt === "momentum") {
        formula = `Momentum update:\nv = β×v + (1-β)×g\nw ← w - η×v\n\nβ = ${config.momentumBeta}, η = ${config.lr}`;
      } else {
        formula = `Adam update:\nm_t = β₁×m + (1-β₁)×g   β₁=${config.adamB1}\nv_t = β₂×v + (1-β₂)×g²  β₂=${config.adamB2}\nm̂ = m_t/(1-β₁ᵗ)  (bias correction)\nv̂ = v_t/(1-β₂ᵗ)\nw ← w - η×m̂/(√v̂+ε)  ε=${config.adamEps}\n\nη = ${config.lr}, t = ${nn.t + 1}`;
      }

      // Show a couple sample updates
      const g = dW1[0][0];
      const w_old = nn.W1[0][0];
      let updateEx = "";
      if (opt === "sgd") {
        updateEx = `Example: W₁[h1,x1]\n  w_old = ${f4(w_old)}\n  g = ${f4(g)}\n  w_new = ${f4(w_old)} - ${config.lr} × ${f4(g)} = <span class="result">${f4(w_old - config.lr * g)}</span>`;
      } else {
        updateEx = `(Optimiser state updated for all weights)\nAll weights & biases now updated.`;
      }

      return `<span class="formula">Optimiser: ${opt.toUpperCase()}</span>\n${formula}\n\n<span class="formula">Sample update (W₁[h1,x1]):</span>\n${updateEx}`;
    },
  });

  return { steps, fwd, delta2, delta1, dW2, db2, dW1, db1 };
}

let stepData = null;

function doForwardStep() {
  config = getConfig();
  const sampleIdx = parseInt(document.getElementById("step-sample").value);

  if (!stepData || stepState.phase === "done") {
    // Build fresh steps
    stepData = buildSteps(sampleIdx);
    stepState = { phase: "stepping", stepIdx: 0, sampleIdx };
  }

  if (stepState.stepIdx >= stepData.steps.length) {
    // Apply the update
    const sample = DATASETS[config.dataset].data[stepData.sampleIdx];
    backwardAndUpdate(stepData.fwd, sample.y);
    drawNetwork();
    stepState.phase = "done";
    document.getElementById("step-hint").textContent =
      "✅ Full pass done! Click Forward for next pass with updated weights.";
    stepData = null;
    return;
  }

  const step = stepData.steps[stepState.stepIdx];
  renderStepCard(step, stepState.stepIdx, stepData.steps.length);
  highlightNetworkStep(step.highlights, stepData.fwd, stepState.stepIdx);
  stepState.stepIdx++;

  const phaseDone = stepState.stepIdx >= stepData.steps.length;
  document.getElementById("btn-forward").textContent = phaseDone
    ? "✅ Apply Updates"
    : "⏩ Next Step";
  document.getElementById("step-hint").textContent = phaseDone
    ? "Click once more to apply weight updates."
    : `Step ${stepState.stepIdx}/${stepData.steps.length}`;
}

function doBackwardStep() {
  // Backward is integrated into forward steps now
}

function renderStepCard(step, idx, total) {
  document.getElementById("step-title").textContent = step.title;
  document.getElementById("step-counter").style.display = "inline-block";
  document.getElementById("step-counter").textContent = `${idx + 1}/${total}`;

  const html = `<div class="calc-block">${step.render()}</div>`;
  document.getElementById("step-content").innerHTML = html;
}

/* ======================================================
           NETWORK DRAWING (SVG)
           ====================================================== */
const SVG_W = 600,
  SVG_H = 350;
const NEURON_R = 22;

function getLayerPositions() {
  const ds = DATASETS[config.dataset];
  const layers = [
    { count: ds.inputs, x: 80, label: "Input" },
    { count: nn.nH, x: 280, label: "Hidden" },
    { count: ds.outputSize, x: 520, label: "Output" },
  ];

  layers.forEach((layer) => {
    const total = layer.count;
    const spacing = Math.min(70, (SVG_H - 60) / total);
    const startY = SVG_H / 2 - ((total - 1) * spacing) / 2;
    layer.positions = Array.from({ length: total }, (_, i) => ({
      x: layer.x,
      y: startY + i * spacing,
    }));
  });
  return layers;
}

function getWeightColor(w) {
  if (w > 0) {
    const intensity = Math.min(1, Math.abs(w) / 2);
    const g = Math.round(100 + 100 * intensity);
    return `rgb(0,${g},60)`;
  } else {
    const intensity = Math.min(1, Math.abs(w) / 2);
    const r = Math.round(150 + 100 * intensity);
    return `rgb(${r},0,40)`;
  }
}

function drawNetwork(
  highlightNeurons = null,
  highlightConnections = null,
  fwdCache = null,
) {
  const svg = document.getElementById("network-svg");
  const layers = getLayerPositions();
  const ds = DATASETS[config.dataset];

  let html = `<defs>
    <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;

  // Layer labels
  ["Input", "Hidden", "Output"].forEach((lbl, li) => {
    const x = layers[li].x;
    html += `<text x="${x}" y="18" text-anchor="middle" font-family="Delius Swash Caps, cursive" font-size="11" fill="#263D5B" font-weight="bold">${lbl}</text>`;
  });

  // Draw connections: input→hidden
  for (let j = 0; j < nn.nH; j++) {
    for (let i = 0; i < ds.inputs; i++) {
      const p1 = layers[0].positions[i];
      const p2 = layers[1].positions[j];
      const w = nn.W1[j][i];
      const col = getWeightColor(w);
      const isActive =
        highlightNeurons &&
        highlightNeurons.includes(i) &&
        highlightNeurons.includes(2 + j);
      const width = isActive ? 2.5 : 1.2;
      const opacity = isActive ? 1 : 0.5;
      html += `<line x1="${p1.x + NEURON_R}" y1="${p1.y}" x2="${p2.x - NEURON_R}" y2="${p2.y}" stroke="${col}" stroke-width="${width}" opacity="${opacity}"/>`;
      // Weight label at midpoint
      const mx = (p1.x + p2.x) / 2 + (j % 2 === 0 ? 4 : -4);
      const my = (p1.y + p2.y) / 2 + (i % 2 === 0 ? -5 : 5);
      html += `<text x="${mx}" y="${my}" class="weight-label" fill="${col}">${f2(w)}</text>`;
    }
  }

  // Draw connections: hidden→output
  for (let k = 0; k < ds.outputSize; k++) {
    for (let j = 0; j < nn.nH; j++) {
      const p1 = layers[1].positions[j];
      const p2 = layers[2].positions[k];
      const w = nn.W2[k][j];
      const col = getWeightColor(w);
      const isActive =
        highlightNeurons &&
        highlightNeurons.includes(2 + j) &&
        highlightNeurons.includes(2 + nn.nH + k);
      const width = isActive ? 2.5 : 1.2;
      const opacity = isActive ? 1 : 0.5;
      html += `<line x1="${p1.x + NEURON_R}" y1="${p1.y}" x2="${p2.x - NEURON_R}" y2="${p2.y}" stroke="${col}" stroke-width="${width}" opacity="${opacity}"/>`;
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2 - 4;
      html += `<text x="${mx}" y="${my}" class="weight-label" fill="${col}">${f2(w)}</text>`;
    }
  }

  // Neuron classes: 0..nIn-1 = input, nIn..nIn+nH-1 = hidden, rest = output
  const allNeuronCount = ds.inputs + nn.nH + ds.outputSize;
  let neuronIdx = 0;

  // Input neurons
  layers[0].positions.forEach((pos, i) => {
    const isActive = highlightNeurons && highlightNeurons.includes(neuronIdx);
    const cls = isActive ? "active" : "input-neuron";
    html += `<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="neuron-circle ${cls}" ${isActive ? 'filter="url(#glow)"' : ""}/>`;
    html += `<text x="${pos.x}" y="${pos.y - 6}" class="neuron-label">x${i + 1}</text>`;
    if (fwdCache) {
      html += `<text x="${pos.x}" y="${pos.y + 7}" class="neuron-label" font-family="JetBrains Mono,monospace" font-size="9" fill="#1d4ed8">${f2(fwdCache.x[i])}</text>`;
    }
    neuronIdx++;
  });

  // Hidden neurons
  layers[1].positions.forEach((pos, j) => {
    const isActive = highlightNeurons && highlightNeurons.includes(neuronIdx);
    const cls = isActive ? "active" : "hidden-neuron";
    html += `<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="neuron-circle ${cls}" ${isActive ? 'filter="url(#glow)"' : ""}/>`;
    html += `<text x="${pos.x}" y="${pos.y - 8}" class="neuron-label">h${j + 1}</text>`;
    // Bias in circle
    html += `<text x="${pos.x}" y="${pos.y + 4}" class="bias-label">b:${f2(nn.b1[j])}</text>`;
    if (fwdCache && isActive) {
      html += `<text x="${pos.x}" y="${pos.y + 30}" class="float-label">a=${f2(fwdCache.a1[j])}</text>`;
    }
    neuronIdx++;
  });

  // Output neurons
  layers[2].positions.forEach((pos, k) => {
    const isActive = highlightNeurons && highlightNeurons.includes(neuronIdx);
    const cls = isActive ? "active" : "output-neuron";
    html += `<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="neuron-circle ${cls}" ${isActive ? 'filter="url(#glow)"' : ""}/>`;
    html += `<text x="${pos.x}" y="${pos.y - 8}" class="neuron-label">o${k + 1}</text>`;
    html += `<text x="${pos.x}" y="${pos.y + 4}" class="bias-label">b:${f2(nn.b2[k])}</text>`;
    if (fwdCache && isActive) {
      html += `<text x="${pos.x}" y="${pos.y + 30}" class="float-label">a=${f2(fwdCache.a2[k])}</text>`;
    }
    neuronIdx++;
  });

  // Activation labels
  html += `<text x="280" y="${SVG_H - 8}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#6b7280">act: ${config.activation}</text>`;
  html += `<text x="520" y="${SVG_H - 8}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#6b7280">act: ${DATASETS[config.dataset].outputActivation}</text>`;

  svg.innerHTML = html;
  updateArchBadge();
}

function highlightNetworkStep(highlights, fwdCache, stepIdx) {
  if (!highlights) return;
  drawNetwork(highlights.neurons, highlights.connections, fwdCache);
}

/* ======================================================
           CHARTS
           ====================================================== */
let lossChart, accChart, scatterChart;

function initCharts() {
  const ds = DATASETS[config.dataset];
  const isClass = ds.lossType !== "mse";

  // Loss chart
  if (lossChart) lossChart.destroy();
  lossChart = new Chart(
    document.getElementById("loss-chart").getContext("2d"),
    {
      type: "line",
      data: {
        labels: [],
        datasets: [
          {
            label: "Loss",
            data: [],
            borderColor: "#DC2626",
            backgroundColor: "rgba(220,38,38,0.1)",
            borderWidth: 1.5,
            pointRadius: 0,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            title: {
              display: true,
              text: "Epoch",
              font: { family: "JetBrains Mono", size: 10 },
            },
            ticks: { maxTicksLimit: 8, font: { size: 9 } },
          },
          y: {
            title: {
              display: true,
              text: "Loss",
              font: { family: "JetBrains Mono", size: 10 },
            },
            ticks: { font: { size: 9 } },
          },
        },
      },
    },
  );

  // Accuracy chart
  document.getElementById("acc-chart-wrap").style.display = isClass
    ? "block"
    : "none";
  document.getElementById("metric-acc-row").style.display = isClass
    ? "flex"
    : "none";
  document.getElementById("acc-badge").style.display = isClass
    ? "inline-block"
    : "none";

  if (isClass) {
    if (accChart) accChart.destroy();
    accChart = new Chart(
      document.getElementById("acc-chart").getContext("2d"),
      {
        type: "line",
        data: {
          labels: [],
          datasets: [
            {
              label: "Accuracy %",
              data: [],
              borderColor: "#16A34A",
              backgroundColor: "rgba(22,163,74,0.1)",
              borderWidth: 1.5,
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          animation: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { maxTicksLimit: 6, font: { size: 9 } } },
            y: { min: 0, max: 100, ticks: { font: { size: 9 } } },
          },
        },
      },
    );
  }

  initScatterChart();
}

function initScatterChart() {
  if (scatterChart) scatterChart.destroy();
  const ds = DATASETS[config.dataset];

  let datasets = [];

  if (ds.lossType === "mse") {
    // Regression: colour by y value
    datasets.push({
      label: "Data",
      data: ds.data.map((d) => ({ x: d.x[0], y: d.x[1] })),
      backgroundColor: ds.data.map(
        (d) => `hsl(${Math.round((d.y / 20) * 120)}, 70%, 50%)`,
      ),
      pointRadius: 7,
      showLine: false,
      type: "scatter",
    });
  } else if (ds.lossType === "bce") {
    [0, 1].forEach((cls) => {
      datasets.push({
        label: `Class ${cls}`,
        data: ds.data
          .filter((d) => d.y === cls)
          .map((d) => ({ x: d.x[0], y: d.x[1] })),
        backgroundColor: ds.classColors[cls],
        pointRadius: 7,
        showLine: false,
      });
    });
  } else {
    [0, 1, 2].forEach((cls) => {
      datasets.push({
        label: `Class ${cls}`,
        data: ds.data
          .filter((d) => d.y[cls] === 1)
          .map((d) => ({ x: d.x[0], y: d.x[1] })),
        backgroundColor: ds.classColors[cls],
        pointRadius: 7,
        showLine: false,
      });
    });
  }

  scatterChart = new Chart(
    document.getElementById("scatter-chart").getContext("2d"),
    {
      type: "scatter",
      data: { datasets },
      options: {
        responsive: true,
        animation: false,
        plugins: {
          legend: {
            position: "top",
            labels: { font: { size: 9, family: "JetBrains Mono" } },
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "x₁",
              font: { family: "JetBrains Mono", size: 10 },
            },
            ticks: { font: { size: 9 } },
          },
          y: {
            title: {
              display: true,
              text: "x₂",
              font: { family: "JetBrains Mono", size: 10 },
            },
            ticks: { font: { size: 9 } },
          },
        },
      },
    },
  );
}

function updateLossChart() {
  if (!lossChart) return;
  lossChart.data.labels = Array.from(
    { length: lossHistory.length },
    (_, i) => i + 1,
  );
  lossChart.data.datasets[0].data = lossHistory;
  lossChart.update("none");

  if (accChart && accHistory.length > 0) {
    accChart.data.labels = Array.from(
      { length: accHistory.length },
      (_, i) => i + 1,
    );
    accChart.data.datasets[0].data = accHistory;
    accChart.update("none");
  }
}

function clearCharts() {
  lossHistory = [];
  accHistory = [];
  if (lossChart) {
    lossChart.data.labels = [];
    lossChart.data.datasets[0].data = [];
    lossChart.update("none");
  }
  if (accChart) {
    accChart.data.labels = [];
    accChart.data.datasets[0].data = [];
    accChart.update("none");
  }
  document.getElementById("train-progress").style.width = "0%";
  document.getElementById("epoch-display").textContent = "—";
  document.getElementById("metric-loss").textContent = "—";
  document.getElementById("metric-acc").textContent = "—";
}

function updateDecisionBoundary() {
  // Overlay decision boundary as background points in scatter chart
  const ds = DATASETS[config.dataset];
  if (ds.lossType === "mse") return; // skip for regression

  // Determine bounds
  const allX = ds.data.map((d) => d.x[0]);
  const allY = ds.data.map((d) => d.x[1]);
  const minX = Math.min(...allX) - 0.5,
    maxX = Math.max(...allX) + 0.5;
  const minY = Math.min(...allY) - 0.5,
    maxY = Math.max(...allY) + 0.5;

  const GRID = 15;
  const bdPoints = [];
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const xi = minX + ((maxX - minX) * i) / (GRID - 1);
      const xj = minY + ((maxY - minY) * j) / (GRID - 1);
      const cache = forwardPass([xi, xj]);
      const cls = getPredClass(cache.a2, ds);
      const alpha = "33";
      const col = (ds.classColors || ["#49B6E5", "#DC2626"])[cls] + alpha;
      bdPoints.push({ x: xi, y: xj, cls, col });
    }
  }

  // Remove existing boundary dataset if present
  const existingBd = scatterChart.data.datasets.findIndex(
    (d) => d.label === "__boundary__",
  );
  if (existingBd >= 0) scatterChart.data.datasets.splice(existingBd, 1);

  scatterChart.data.datasets.unshift({
    label: "__boundary__",
    data: bdPoints.map((p) => ({ x: p.x, y: p.y })),
    backgroundColor: bdPoints.map((p) => p.col),
    pointRadius: 6,
    showLine: false,
    type: "scatter",
  });

  scatterChart.update("none");
}

function updateMetrics() {
  const ds = DATASETS[config.dataset];
  let lines = "";
  ds.data.forEach((sample, i) => {
    const cache = forwardPass(sample.x);
    const pred = cache.a2.map(f4).join(", ");
    const truth = Array.isArray(sample.y) ? sample.y.join(", ") : sample.y;
    const loss = f4(
      computeLoss(cache.a2.length === 1 ? cache.a2[0] : cache.a2, sample.y),
    );
    lines += `S${i + 1}: ŷ=[${pred}] y=[${truth}] L=${loss}\n`;
  });
  document.getElementById("metrics-detail").innerHTML =
    `<pre style="font-size:10px;line-height:1.6">${lines}</pre>`;
}

/* ======================================================
           DATASET SWITCHING
           ====================================================== */
function switchDataset(val) {
  config.dataset = val;
  stopTraining();
  clearCharts();
  initNetwork();
  resetSteps();
  initCharts();
  drawNetwork();
  updateArchBadge();

  // Update radio UI
  ["linear", "binary", "categorical"].forEach((ds) => {
    document.getElementById("rb-" + ds).classList.toggle("active", ds === val);
  });

  document.getElementById("metric-acc-row").style.display =
    DATASETS[val].lossType !== "mse" ? "flex" : "none";
  document.getElementById("acc-badge").style.display =
    DATASETS[val].lossType !== "mse" ? "inline-block" : "none";
}

/* ======================================================
           HELPERS
           ====================================================== */
function f4(v) {
  return isFinite(v) ? v.toFixed(4) : "—";
}
function f2(v) {
  return isFinite(v) ? v.toFixed(2) : "—";
}

/* ======================================================
           KEYBOARD SHORTCUTS
           ====================================================== */
document.addEventListener("keydown", (e) => {
  if (
    (e.code === "Space" || e.code === "Enter") &&
    e.target.tagName !== "INPUT" &&
    e.target.tagName !== "SELECT"
  ) {
    e.preventDefault();
    doForwardStep();
  }
});

/* ======================================================
           EVENT LISTENERS
           ====================================================== */
document.querySelectorAll('input[name="dataset"]').forEach((radio) => {
  radio.addEventListener("change", (e) => switchDataset(e.target.value));
});

/* ======================================================
           INIT
           ====================================================== */
buildGlossary();
config = getConfig();
initNetwork();
initCharts();
drawNetwork();
updateArchBadge();