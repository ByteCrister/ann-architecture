/* ======================================================
   GLOSSARY / CONCEPTS DATA
====================================================== */
const CONCEPTS = [
  {
    cat: "basics", emoji: "🔵",
    term: "Perceptron / Neuron",
    def: "The basic unit of a neural network. It takes multiple inputs, multiplies each by a weight, sums them up, adds a bias, then passes the result through an activation function.",
    formula: "output = activation(Σ wᵢxᵢ + b)"
  },
  {
    cat: "basics", emoji: "⚖️",
    term: "Weight (w)",
    def: "A learnable scalar on each connection. Represents how much influence an input has on the neuron's output. Positive = amplify, Negative = inhibit. Updated by backpropagation.",
    formula: "z = w₁x₁ + w₂x₂ + ... + wₙxₙ + b"
  },
  {
    cat: "basics", emoji: "🎯",
    term: "Bias (b)",
    def: "A learnable offset added to the weighted sum. Shifts the activation threshold, letting neurons fire even when all inputs are zero. Every neuron has its own bias.",
    formula: "z = Σwᵢxᵢ + b   →  think: b moves the 'centre' of activation"
  },
  {
    cat: "basics", emoji: "📥",
    term: "Input Layer",
    def: "The first layer — it simply passes raw feature values (x₁, x₂, …) into the network without any transformation. Each node equals one feature.",
    formula: "a⁽⁰⁾ = x"
  },
  {
    cat: "basics", emoji: "🧱",
    term: "Hidden Layer",
    def: "Intermediate layers between input and output. They apply non-linear transformations to extract abstract features. More hidden neurons → more capacity to learn complex patterns.",
    formula: "a⁽¹⁾ = f(W⁽¹⁾a⁽⁰⁾ + b⁽¹⁾)"
  },
  {
    cat: "basics", emoji: "📤",
    term: "Output Layer",
    def: "The final layer. Its activation matches the task: linear for regression, sigmoid for binary classification, softmax for multi-class.",
    formula: "ŷ = activation_out(W⁽²⁾a⁽¹⁾ + b⁽²⁾)"
  },
  {
    cat: "activation", emoji: "🌊",
    term: "Sigmoid σ(z)",
    def: "Squashes any input to (0, 1). Useful for binary classification outputs. Suffers from vanishing gradients at extremes (saturates near 0 or 1).",
    formula: "σ(z) = 1/(1+e⁻ᶻ)   |   σ'(z) = σ(z)(1-σ(z))"
  },
  {
    cat: "activation", emoji: "🔧",
    term: "ReLU max(0,z)",
    def: "Rectified Linear Unit. Returns 0 for negative inputs, z for positive. Fast and avoids vanishing gradients — but neurons can 'die' (stuck at 0 permanently) with bad learning rates.",
    formula: "f(z) = max(0,z)   |   f'(z) = 1 if z>0 else 0"
  },
  {
    cat: "activation", emoji: "〰️",
    term: "Tanh tanh(z)",
    def: "Hyperbolic tangent. Squashes input to (-1, 1). Zero-centred — better than sigmoid for hidden layers in many tasks, as gradients don't all push in the same direction.",
    formula: "tanh(z) = (eᶻ-e⁻ᶻ)/(eᶻ+e⁻ᶻ)   |   tanh'(z) = 1-tanh²(z)"
  },
  {
    cat: "activation", emoji: "🎲",
    term: "Softmax",
    def: "Converts a raw score vector (logits) to probabilities that sum to exactly 1. Used in multi-class output layers so you can interpret outputs as class probabilities.",
    formula: "softmax(zᵢ) = e^zᵢ / Σⱼe^zⱼ   |   all outputs sum to 1"
  },
  {
    cat: "loss", emoji: "📐",
    term: "MSE Loss (Regression)",
    def: "Mean Squared Error. Penalises the squared difference between prediction and truth. The ½ factor makes the derivative clean. Used for continuous output (regression).",
    formula: "L = ½(ŷ - y)²   |   ∂L/∂ŷ = (ŷ - y)"
  },
  {
    cat: "loss", emoji: "⚡",
    term: "Binary Cross-Entropy",
    def: "Loss for binary classification. Heavily penalises confident wrong predictions (log goes to −∞). The combined BCE+Sigmoid gradient simplifies to just ŷ − y.",
    formula: "L = -y·log(ŷ) - (1-y)·log(1-ŷ)   |   δ = ŷ - y"
  },
  {
    cat: "loss", emoji: "🎨",
    term: "Categorical Cross-Entropy",
    def: "Loss for multi-class classification with softmax. Measures how different the predicted probability distribution is from the true one-hot label.",
    formula: "L = -Σ yᵢlog(ŷᵢ)   |   δ_out = ŷ - y  (via chain rule)"
  },
  {
    cat: "prop", emoji: "➡️",
    term: "Forward Propagation",
    def: "Computing the network output by passing inputs through each layer left-to-right. At each layer: compute weighted sum z, apply activation f(z). Final output is the prediction ŷ.",
    formula: "a⁽ˡ⁾ = f(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)  for each layer l"
  },
  {
    cat: "prop", emoji: "⬅️",
    term: "Backward Propagation",
    def: "Computing gradients by applying the chain rule from output back to input. Determines exactly how much each weight contributed to the error so we know how to adjust it.",
    formula: "δ⁽ˡ⁾ = (W⁽ˡ⁺¹⁾ᵀ δ⁽ˡ⁺¹⁾) ⊙ f'(z⁽ˡ⁾)"
  },
  {
    cat: "prop", emoji: "🔗",
    term: "Chain Rule",
    def: "The mathematical rule that makes backprop possible. Lets us compute how the loss changes w.r.t. any weight, even deep in the network, by chaining local derivatives.",
    formula: "∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂w   (chain rule applied)"
  },
  {
    cat: "optim", emoji: "🏃",
    term: "SGD (Stochastic Gradient Descent)",
    def: "Simplest optimiser. Subtracts a fraction (η) of the gradient from each weight. Fast but can oscillate and get stuck in poor local minima.",
    formula: "w ← w − η · ∂L/∂w"
  },
  {
    cat: "optim", emoji: "🎳",
    term: "Momentum",
    def: "SGD with a velocity term. Accumulates past gradients to build up 'momentum' — smooths oscillations and helps escape shallow local minima.",
    formula: "v = β·v + (1-β)·g   |   w ← w - η·v"
  },
  {
    cat: "optim", emoji: "🧠",
    term: "Adam (Adaptive Moment Estimation)",
    def: "Maintains per-parameter learning rates using both first moment (mean) and second moment (variance) of gradients. Usually converges faster and with less tuning than SGD.",
    formula: "m=β₁m+(1-β₁)g   v=β₂v+(1-β₂)g²   w←w-η·m̂/(√v̂+ε)"
  },
];

function buildConcepts() {
  const grid = document.getElementById("concepts-grid");
  grid.innerHTML = CONCEPTS.map((c, i) => `
    <div class="concept-card cat-${c.cat}" id="cc-${i}">
      <div class="concept-head" onclick="toggleConcept(${i})">
        <span class="term">${c.emoji} ${c.term}</span>
        <span class="toggle">▼</span>
      </div>
      <div class="concept-body">
        <p>${c.def}</p>
        <div class="formula-chip">${c.formula}</div>
      </div>
    </div>
  `).join("");
}

function toggleConcept(i) {
  document.getElementById("cc-" + i).classList.toggle("open");
}

/* ======================================================
   DATASETS
====================================================== */
const DATASETS = {
  linear: {
    name: "Linear Regression",
    inputs: 2, outputSize: 1, outputActivation: "linear", lossType: "mse",
    data: [
      { x:[1,2], y:8 }, { x:[2,1], y:7 }, { x:[3,3], y:15 },
      { x:[4,2], y:14 }, { x:[2,4], y:16 }, { x:[5,1], y:13 },
    ],
    classColors: null,
  },
  binary: {
    name: "Binary Classification (XOR)",
    inputs: 2, outputSize: 1, outputActivation: "sigmoid", lossType: "bce",
    data: [
      { x:[0,0], y:0 }, { x:[0,1], y:1 },
      { x:[1,0], y:1 }, { x:[1,1], y:0 },
    ],
    classColors: ["#49B6E5", "#DC2626"],
  },
  categorical: {
    name: "Multi-class (3 Classes)",
    inputs: 2, outputSize: 3, outputActivation: "softmax", lossType: "cce",
    data: [
      { x:[1.0,1.0], y:[1,0,0] }, { x:[1.5,1.0], y:[1,0,0] },
      { x:[3.0,3.0], y:[0,1,0] }, { x:[3.5,3.0], y:[0,1,0] },
      { x:[5.0,1.0], y:[0,0,1] }, { x:[5.5,1.5], y:[0,0,1] },
    ],
    classColors: ["#49B6E5", "#D97706", "#DC2626"],
  },
};

/* ======================================================
   NEURAL NETWORK STATE
====================================================== */
let nn = {}, config = {}, stepState = {}, trainHandle = null;

/* ======================================================
   ACTIVATION FUNCTIONS
====================================================== */
const ACT = {
  sigmoid: {
    f:  z => 1/(1+Math.exp(-Math.max(-500, Math.min(500,z)))),
    df: a => a*(1-a),
    name: "σ(z) = 1/(1+e⁻ᶻ)", dfName: "σ'= σ(1-σ)"
  },
  relu: {
    f:  z => Math.max(0,z),
    df: a => (a>0 ? 1 : 0),
    name: "max(0,z)", dfName: "f'= 1 if a>0 else 0"
  },
  tanh: {
    f:  z => Math.tanh(z),
    df: a => 1-a*a,
    name: "tanh(z)", dfName: "f'= 1-tanh²(z)"
  },
  linear: {
    f:  z => z,
    df: () => 1,
    name: "z (identity)", dfName: "f'= 1"
  },
  softmax: {
    fVec: z => {
      const mx = Math.max(...z);
      const ex = z.map(v => Math.exp(v-mx));
      const s  = ex.reduce((a,b)=>a+b,0);
      return ex.map(e=>e/s);
    },
    name: "softmax(z)", dfName: "δ = ŷ-y (combined w/ CCE)"
  },
};

/* ======================================================
   INIT / REINIT
====================================================== */
function initNetwork() {
  const ds = DATASETS[config.dataset];
  const nIn=ds.inputs, nH=config.hiddenSize, nOut=ds.outputSize;
  const rand = () => Math.random()*1.6-0.8;
  const mat  = (r,c) => Array.from({length:r},()=>Array.from({length:c},rand));
  const vec  = n => Array.from({length:n},rand);

  nn = {
    W1:mat(nH,nIn), b1:vec(nH),
    W2:mat(nOut,nH), b2:vec(nOut),
    mW1:Array.from({length:nH},()=>Array(nIn).fill(0)),
    vW1:Array.from({length:nH},()=>Array(nIn).fill(0)),
    mb1:Array(nH).fill(0), vb1:Array(nH).fill(0),
    mW2:Array.from({length:nOut},()=>Array(nH).fill(0)),
    vW2:Array.from({length:nOut},()=>Array(nH).fill(0)),
    mb2:Array(nOut).fill(0), vb2:Array(nOut).fill(0),
    t:0, nIn, nH, nOut,
  };

  stepState = { phase:"idle", microStep:0, fwd:null, bwd:null };
  populateSampleSelect();
  drawNetwork("network-svg", null, null, null);
  drawNetwork("step-network-svg", null, null, null, true);
}

function reinitWeights() { stopTraining(); clearCharts(); initNetwork(); resetSteps(); }
function resetAll() { stopTraining(); clearCharts(); initNetwork(); resetSteps(); }

/* ======================================================
   CONFIG
====================================================== */
function getConfig() {
  return {
    dataset:     document.querySelector('input[name="dataset"]:checked').value,
    hiddenSize:  parseInt(document.getElementById("hidden-size").value),
    activation:  document.getElementById("activation").value,
    optimiser:   document.getElementById("optimiser").value,
    lr:          Math.pow(10, parseFloat(document.getElementById("lr").value)),
    momentumBeta:parseFloat(document.getElementById("momentum-beta").value),
    adamB1:      parseFloat(document.getElementById("adam-b1").value),
    adamB2:      parseFloat(document.getElementById("adam-b2").value),
    adamEps:     parseFloat(document.getElementById("adam-eps").value),
    epochs:      parseInt(document.getElementById("epochs").value),
  };
}
function updateConfig() { config = getConfig(); }

function updateHiddenSize(v) {
  document.getElementById("hidden-size-display").textContent = "N = " + v;
  stopTraining(); config = getConfig();
  initNetwork(); resetSteps(); clearCharts(); updateArchBadge();
}
function updateLR(v) {
  const lr = Math.pow(10,parseFloat(v));
  document.getElementById("lr-display").textContent = "η = " + lr.toFixed(4);
  config = getConfig();
}
function updateOptimiser() {
  const opt = document.getElementById("optimiser").value;
  document.getElementById("adam-params").style.display   = opt==="adam" ? "block" : "none";
  document.getElementById("beta-param").style.display    = ["momentum","adam"].includes(opt) ? "block" : "none";
  config = getConfig();
}
function updateArchBadge() {
  const ds = DATASETS[config.dataset];
  document.getElementById("arch-badge").textContent = `${ds.inputs} → ${config.hiddenSize} → ${ds.outputSize}`;
}

/* ======================================================
   FORWARD PASS
====================================================== */
function forwardPass(x) {
  const ds  = DATASETS[config.dataset];
  const act = ACT[config.activation];
  const z1  = nn.W1.map((wRow,j)=>wRow.reduce((s,w,i)=>s+w*x[i],0)+nn.b1[j]);
  const a1  = z1.map(z=>act.f(z));
  const z2  = nn.W2.map((wRow,k)=>wRow.reduce((s,w,j)=>s+w*a1[j],0)+nn.b2[k]);
  let a2;
  if (ds.outputActivation==="softmax")   a2 = ACT.softmax.fVec(z2);
  else if (ds.outputActivation==="sigmoid") a2 = z2.map(z=>ACT.sigmoid.f(z));
  else a2 = z2.slice();
  return {x,z1,a1,z2,a2};
}

/* ======================================================
   LOSS
====================================================== */
function computeLoss(pred,yTrue) {
  const ds = DATASETS[config.dataset];
  const ys = Array.isArray(yTrue)?yTrue:[yTrue];
  const ps = Array.isArray(pred)?pred:[pred];
  if (ds.lossType==="mse")
    return 0.5*ps.reduce((s,p,i)=>s+Math.pow(p-ys[i],2),0);
  if (ds.lossType==="bce") {
    const eps=1e-12;
    return -ys.reduce((s,y,i)=>s+y*Math.log(ps[i]+eps)+(1-y)*Math.log(1-ps[i]+eps),0);
  }
  const eps=1e-12;
  return -ys.reduce((s,y,i)=>s+y*Math.log(ps[i]+eps),0);
}

/* ======================================================
   BACKWARD + UPDATE
====================================================== */
function backwardAndUpdate(cache, yTrue) {
  const {x,z1,a1,z2,a2} = cache;
  const ds  = DATASETS[config.dataset];
  const ys  = Array.isArray(yTrue)?yTrue:[yTrue];
  const act = ACT[config.activation];

  const delta2 = a2.map((a,i)=>a-ys[i]);
  const dW2    = delta2.map(d=>a1.map(h=>d*h));
  const db2    = delta2.slice();

  const delta1 = a1.map((a,j)=>{
    const sum = delta2.reduce((s,d,k)=>s+d*nn.W2[k][j],0);
    return sum*act.df(a);
  });
  const dW1 = delta1.map(d=>x.map(xi=>d*xi));
  const db1 = delta1.slice();

  nn.t++;
  applyUpdate(nn.W1,dW1,nn.mW1,nn.vW1,"matrix");
  applyUpdate(nn.b1,db1,nn.mb1,nn.vb1,"vector");
  applyUpdate(nn.W2,dW2,nn.mW2,nn.vW2,"matrix");
  applyUpdate(nn.b2,db2,nn.mb2,nn.vb2,"vector");
  return {delta2,delta1,dW2,db2,dW1,db1};
}

function applyUpdate(param,grad,m,v,type) {
  const lr=config.lr, opt=config.optimiser, t=nn.t;
  if (type==="matrix") {
    param.forEach((row,i)=>row.forEach((_,j)=>{
      const g=clampGrad(grad[i][j]);
      if (opt==="sgd") { row[j]-=lr*g; }
      else if (opt==="momentum") {
        const beta=config.momentumBeta;
        m[i][j]=beta*m[i][j]+(1-beta)*g; row[j]-=lr*m[i][j];
      } else {
        const b1=config.adamB1,b2=config.adamB2,eps=config.adamEps;
        m[i][j]=b1*m[i][j]+(1-b1)*g; v[i][j]=b2*v[i][j]+(1-b2)*g*g;
        const mH=m[i][j]/(1-Math.pow(b1,t)), vH=v[i][j]/(1-Math.pow(b2,t));
        row[j]-=(lr*mH)/(Math.sqrt(vH)+eps);
      }
    }));
  } else {
    param.forEach((_,i)=>{
      const g=clampGrad(grad[i]);
      if (opt==="sgd") { param[i]-=lr*g; }
      else if (opt==="momentum") {
        const beta=config.momentumBeta;
        m[i]=beta*m[i]+(1-beta)*g; param[i]-=lr*m[i];
      } else {
        const b1=config.adamB1,b2=config.adamB2,eps=config.adamEps;
        m[i]=b1*m[i]+(1-b1)*g; v[i]=b2*v[i]+(1-b2)*g*g;
        const mH=m[i]/(1-Math.pow(b1,t)), vH=v[i]/(1-Math.pow(b2,t));
        param[i]-=(lr*mH)/(Math.sqrt(vH)+eps);
      }
    });
  }
}
function clampGrad(g) { return Math.max(-5,Math.min(5,g)); }

/* ======================================================
   TRAINING
====================================================== */
let lossHistory=[], accHistory=[], currentEpoch=0, totalEpochs=0, isTraining=false;

function startTraining() {
  if (isTraining) stopTraining();
  config=getConfig(); lossHistory=[]; accHistory=[];
  currentEpoch=0; totalEpochs=config.epochs; isTraining=true;
  clearCharts(); initCharts(); runEpoch();
}
function stopTraining() {
  isTraining=false; if (trainHandle){ clearTimeout(trainHandle); trainHandle=null; }
}
function runEpoch() {
  if (!isTraining||currentEpoch>=totalEpochs) {
    isTraining=false;
    document.getElementById("epoch-display").textContent=`Done! (${totalEpochs} epochs)`;
    updateDecisionBoundary(); return;
  }
  const ds=DATASETS[config.dataset]; let totalLoss=0, correct=0;
  ds.data.forEach(sample=>{
    const cache=forwardPass(sample.x);
    totalLoss+=computeLoss(cache.a2.length===1?cache.a2[0]:cache.a2, sample.y);
    if (ds.lossType!=="mse") {
      if (getPredClass(cache.a2,ds)===getTrueClass(sample.y,ds)) correct++;
    }
    backwardAndUpdate(cache,sample.y);
  });
  const avgLoss=totalLoss/ds.data.length;
  lossHistory.push(avgLoss);
  currentEpoch++;
  const pct=(currentEpoch/totalEpochs)*100;
  document.getElementById("train-progress").style.width=pct+"%";
  document.getElementById("epoch-display").textContent=`Epoch ${currentEpoch} / ${totalEpochs}`;
  document.getElementById("metric-loss").textContent=avgLoss.toFixed(5);
  document.getElementById("loss-badge").textContent="Loss: "+avgLoss.toFixed(4);
  if (ds.lossType!=="mse") {
    const acc=((correct/ds.data.length)*100).toFixed(1);
    accHistory.push(parseFloat(acc));
    document.getElementById("metric-acc").textContent=acc+"%";
    document.getElementById("acc-badge").textContent="Acc: "+acc+"%";
  }
  updateLossChart();
  if (currentEpoch%20===0||currentEpoch===totalEpochs) {
    drawNetwork("network-svg",null,null,null);
    updateDecisionBoundary();
    updateMetrics();
  }
  trainHandle=setTimeout(runEpoch,0);
}
function getPredClass(a2,ds) { return ds.outputSize===1 ? (a2[0]>=0.5?1:0) : a2.indexOf(Math.max(...a2)); }
function getTrueClass(y,ds)  { if (!Array.isArray(y)) return y; return y.indexOf(Math.max(...y)); }

/* ======================================================
   STEP-BY-STEP
====================================================== */
function populateSampleSelect() {
  const ds=DATASETS[config.dataset];
  const sel=document.getElementById("step-sample");
  sel.innerHTML=ds.data.map((d,i)=>{
    const yStr=Array.isArray(d.y)?"["+d.y.join(",")+"]":d.y;
    return `<option value="${i}">Sample ${i+1}: x=[${d.x.join(",")}] y=${yStr}</option>`;
  }).join("");
}

function resetSteps() {
  stepState={phase:"idle",microStep:0,fwd:null,bwd:null,steps:[],stepIdx:0};
  document.getElementById("btn-forward").disabled=false;
  document.getElementById("btn-forward").textContent="⏩ Next Step";
  document.getElementById("step-hint").textContent="Click Next Step to start ▶";
  document.getElementById("step-counter").style.display="none";
  document.getElementById("step-title").textContent="🔢 Calculation Steps";
  document.getElementById("step-content").innerHTML=`
    <div class="step-placeholder">
      <div class="placeholder-icon">🧮</div>
      <p>Select a sample and click <strong>Next Step</strong> to begin.</p>
      <p class="placeholder-sub">Each click reveals one computation with full formula breakdown.</p>
    </div>`;
  document.getElementById("step-dots").innerHTML="";
  drawNetwork("step-network-svg",null,null,null,true);
}

/* Build all steps */
function buildSteps(sampleIdx) {
  const ds=DATASETS[config.dataset];
  const sample=ds.data[sampleIdx];
  const x=sample.x, yTrue=sample.y;
  const act=ACT[config.activation];
  const steps=[];
  const fwd=forwardPass(x);

  /* ── FORWARD ── */
  steps.push({
    title:"➡️ Forward: Set Inputs", phase:"fwd",
    highlights:{neurons:[0,1],connections:[]},
    render:()=>`<span class="phase-banner fwd">FORWARD PASS</span>
<span class="formula">Step 1 — Feed input features into the network</span>

x₁ = <span class="highlight">${x[0]}</span>
x₂ = <span class="highlight">${x[1]}</span>

Each input neuron passes its raw value (no computation) 
directly to all neurons in the hidden layer.`
  });

  for (let j=0;j<nn.nH;j++) {
    const terms=nn.W1[j].map((w,i)=>`${f4(w)}×${x[i]}`).join(" + ");
    const z=fwd.z1[j], a=fwd.a1[j];
    steps.push({
      title:`➡️ Hidden Neuron h${j+1}`, phase:"fwd",
      highlights:{neurons:[0,1,2+j],connections:[j]},
      render:()=>`<span class="phase-banner fwd">FORWARD PASS — Hidden Layer</span>
<span class="formula">Weighted Sum z[h${j+1}]  (dot product + bias)</span>

z[h${j+1}] = ${nn.W1[j].map((_,i)=>`w${j+1}${i+1}·x${i+1}`).join(" + ")} + b${j+1}
       = ${terms} + ${f4(nn.b1[j])}
<span class="highlight">z[h${j+1}] = ${f4(z)}</span>

<span class="formula">Activation function: ${config.activation}</span>
a[h${j+1}] = ${act.name.replace("z","("+f4(z)+")")}
<span class="result">a[h${j+1}] = ${f4(a)}</span>

💡 The weight controls HOW MUCH each input influences this neuron.
   The bias shifts the activation threshold.`
    });
  }

  const outActName=ds.outputActivation;
  for (let k=0;k<nn.nOut;k++) {
    const terms=nn.W2[k].map((w,j)=>`${f4(w)}×${f4(fwd.a1[j])}`).join(" + ");
    const z=fwd.z2[k], a=fwd.a2[k];
    steps.push({
      title:`➡️ Output Neuron o${k+1}`, phase:"fwd",
      highlights:{neurons:[2+nn.nH+k],connections:[]},
      render:()=>{
        let actLine="";
        if (outActName==="softmax")
          actLine=`\n<span class="formula">Softmax converts all z2 scores to probabilities</span>\n<span class="result">a[o${k+1}] = ${f4(a)}  (probability)</span>`;
        else if (outActName==="sigmoid")
          actLine=`\nActivation (sigmoid): σ(${f4(z)})\n<span class="result">a[o${k+1}] = ${f4(a)}  (0–1 probability)</span>`;
        else
          actLine=`\nActivation (linear): output = z\n<span class="result">ŷ = ${f4(a)}</span>`;
        return `<span class="phase-banner fwd">FORWARD PASS — Output Layer</span>
<span class="formula">Weighted Sum z[o${k+1}]</span>

z[o${k+1}] = ${nn.W2[k].map((_,j)=>`w_h${j+1}o${k+1}·a[h${j+1}]`).join(" + ")} + b_o${k+1}
       = ${terms} + ${f4(nn.b2[k])}
<span class="highlight">z[o${k+1}] = ${f4(z)}</span>
${actLine}`;
      }
    });
  }

  // Loss
  const ys=Array.isArray(yTrue)?yTrue:[yTrue];
  const loss=computeLoss(fwd.a2.length===1?fwd.a2[0]:fwd.a2,yTrue);
  steps.push({
    title:"📉 Compute Loss", phase:"fwd",
    highlights:{neurons:[],connections:[]},
    render:()=>{
      let lossLine="";
      if (ds.lossType==="mse")
        lossLine=`L = ½(ŷ − y)²\n  = ½(${f4(fwd.a2[0])} − ${ys[0]})²`;
      else if (ds.lossType==="bce")
        lossLine=`L = −y·log(ŷ) − (1−y)·log(1−ŷ)\n  = −${ys[0]}·log(${f4(fwd.a2[0])}) − ${1-ys[0]}·log(${f4(1-fwd.a2[0])})`;
      else
        lossLine=`L = −Σ yᵢ·log(ŷᵢ)\n  = ${ys.map((y,i)=>`−${y}·log(${f4(fwd.a2[i])})`)  .join(" + ")}`;
      return `<span class="phase-banner fwd">FORWARD PASS — Loss</span>
<span class="formula">Loss function: ${ds.lossType.toUpperCase()}</span>

${lossLine}
<span class="highlight">Loss L = ${f4(loss)}</span>

Prediction ŷ = [${fwd.a2.map(f4).join(", ")}]
True label y = [${ys.join(", ")}]

💡 The loss measures HOW WRONG the prediction is.
   Backprop will compute how to change each weight to reduce it.`;
    }
  });

  /* ── BACKWARD ── */
  const delta2=fwd.a2.map((a,i)=>a-ys[i]);
  const dW2=delta2.map(d=>fwd.a1.map(h=>d*h));
  const db2=delta2.slice();
  const actFn=ACT[config.activation];
  const delta1=fwd.a1.map((a,j)=>{
    const sum=delta2.reduce((s,d,k)=>s+d*nn.W2[k][j],0);
    return sum*actFn.df(a);
  });
  const dW1=delta1.map(d=>x.map(xi=>d*xi));
  const db1=delta1.slice();

  steps.push({
    title:"⬅️ Backward: Output δ", phase:"bwd",
    highlights:{neurons:Array.from({length:nn.nOut},(_,k)=>2+nn.nH+k),connections:[]},
    render:()=>{
      const note=ds.lossType==="mse"
        ? "∂L/∂ŷ = (ŷ−y)  and  ∂ŷ/∂z = 1  (linear)\n→ δ = ŷ − y"
        : ds.lossType==="bce"
          ? "BCE + Sigmoid combined gradient simplifies to:\n→ δ = ŷ − y  (no need to multiply separately!)"
          : "CCE + Softmax combined gradient simplifies to:\n→ δ = ŷ − y  (elegant result from chain rule!)";
      return `<span class="phase-banner bwd">BACKWARD PASS — Output Layer</span>
<span class="formula">Output delta δ (error signal at output)</span>

${note}

${delta2.map((d,k)=>`<span class="grad">δ[o${k+1}] = ŷ − y = ${f4(fwd.a2[k])} − ${ys[k]} = ${f4(d)}</span>`).join("\n")}

💡 δ is the "blame" — how much is the output neuron 
   responsible for the error? We'll propagate this backward.`;
    }
  });

  steps.push({
    title:"⬅️ Output Weight Gradients", phase:"bwd",
    highlights:{neurons:[],connections:[]},
    render:()=>{
      let lines="∂L/∂W₂[k,j] = δ[ok] × a[hj]  (chain rule)\n∂L/∂b₂[k]   = δ[ok]\n\n";
      delta2.forEach((d,k)=>{
        fwd.a1.forEach((h,j)=>{
          lines+=`dW₂[o${k+1},h${j+1}] = ${f4(d)} × ${f4(h)} = <span class="grad">${f4(dW2[k][j])}</span>\n`;
        });
        lines+=`db₂[o${k+1}] = <span class="grad">${f4(db2[k])}</span>\n\n`;
      });
      return `<span class="phase-banner bwd">BACKWARD PASS — Output Gradients</span>
<span class="formula">How much does each W₂ weight affect the loss?</span>

${lines}💡 Positive gradient → weight currently too large (should decrease).
   Negative gradient → weight too small (should increase).`;
    }
  });

  steps.push({
    title:"⬅️ Hidden Layer δ", phase:"bwd",
    highlights:{neurons:Array.from({length:nn.nH},(_,j)=>2+j),connections:[]},
    render:()=>{
      let lines="δ[hj] = (Σₖ δ[ok] × W₂[k,j]) × f'(z[hj])\n\n";
      fwd.a1.forEach((a,j)=>{
        const backsum=delta2.reduce((s,d,k)=>s+d*nn.W2[k][j],0);
        const deriv=actFn.df(a);
        lines+=`h${j+1}: back-propagated sum = Σ(δ·w) = ${f4(backsum)}\n`;
        lines+=`     activation derivative f'(z[h${j+1}]) = ${f4(deriv)} [${config.activation}]\n`;
        lines+=`<span class="grad">δ[h${j+1}] = ${f4(backsum)} × ${f4(deriv)} = ${f4(delta1[j])}</span>\n\n`;
      });
      return `<span class="phase-banner bwd">BACKWARD PASS — Hidden Layer</span>
<span class="formula">Chain rule: propagate error backward through hidden layer</span>

${lines}💡 This is the CHAIN RULE in action — error flows backward
   through the activation function's derivative.`;
    }
  });

  steps.push({
    title:"⬅️ Hidden Weight Gradients", phase:"bwd",
    highlights:{neurons:[],connections:[]},
    render:()=>{
      let lines="∂L/∂W₁[j,i] = δ[hj] × xᵢ\n∂L/∂b₁[j]   = δ[hj]\n\n";
      delta1.forEach((d,j)=>{
        x.forEach((xi,i)=>{
          lines+=`dW₁[h${j+1},x${i+1}] = ${f4(d)} × ${xi} = <span class="grad">${f4(dW1[j][i])}</span>\n`;
        });
        lines+=`db₁[h${j+1}] = <span class="grad">${f4(db1[j])}</span>\n\n`;
      });
      return `<span class="phase-banner bwd">BACKWARD PASS — Hidden Gradients</span>
<span class="formula">How much does each W₁ weight affect the loss?</span>

${lines}💡 Every single weight now has a gradient — its personal 
   instruction: "increase me" or "decrease me" to reduce loss.`;
    }
  });

  // Update step
  steps.push({
    title:"✅ Apply Weight Update", phase:"update",
    highlights:{neurons:[],connections:[]},
    render:()=>{
      const opt=config.optimiser;
      let formula="";
      if (opt==="sgd")
        formula=`w ← w − η × ∂L/∂w\nb ← b − η × ∂L/∂b\n\nη (learning rate) = ${config.lr}`;
      else if (opt==="momentum")
        formula=`v  = β·v + (1−β)·g       [β=${config.momentumBeta}]\nw ← w − η·v\n\nη = ${config.lr}`;
      else
        formula=`m = β₁m + (1−β₁)g       [β₁=${config.adamB1}]\nv = β₂v + (1−β₂)g²     [β₂=${config.adamB2}]\nm̂ = m/(1−β₁ᵗ)  ← bias correction\nv̂ = v/(1−β₂ᵗ)\nw ← w − η·m̂/(√v̂+ε)   [ε=${config.adamEps}]\n\nη = ${config.lr},  t = ${nn.t+1}`;

      const g=dW1[0][0], w_old=nn.W1[0][0];
      let ex="";
      if (opt==="sgd") {
        ex=`Example: W₁[h1,x1]\n  w_old = ${f4(w_old)}\n  grad  = ${f4(g)}\n  w_new = ${f4(w_old)} − ${config.lr} × ${f4(g)} = <span class="result">${f4(w_old-config.lr*g)}</span>`;
      } else {
        ex=`Click "Next Step" one more time to apply the updates\nand see the network weights change in real time!`;
      }

      return `<span class="phase-banner upd">WEIGHT UPDATE — Optimiser: ${opt.toUpperCase()}</span>
<span class="formula">Apply gradient descent to all weights and biases</span>

${formula}

<span class="formula">Sample calculation (W₁[h1,x1]):</span>
${ex}

💡 After this step, ALL weights and biases are updated.
   Run another pass — the loss should be a little lower!`;
    }
  });

  return {steps, fwd, delta2, delta1, dW2, db2, dW1, db1};
}

let stepData=null;

function buildDots(steps) {
  const container=document.getElementById("step-dots");
  container.innerHTML=steps.map((s,i)=>`
    <div class="step-dot" id="dot-${i}" title="${s.title}"></div>
  `).join("");
}

function updateDots(currentIdx, steps) {
  steps.forEach((_,i)=>{
    const dot=document.getElementById("dot-"+i);
    if (!dot) return;
    dot.className="step-dot";
    if (i<currentIdx) {
      const phase=steps[i].phase;
      dot.classList.add(phase==="fwd"?"fwd":phase==="bwd"?"bwd":"upd");
      dot.classList.add("done");
    } else if (i===currentIdx) {
      const phase=steps[i].phase;
      dot.classList.add(phase==="fwd"?"fwd":phase==="bwd"?"bwd":"upd");
    }
  });
}

function doForwardStep() {
  config=getConfig();
  const sampleIdx=parseInt(document.getElementById("step-sample").value);

  if (!stepData||stepState.phase==="done") {
    stepData=buildSteps(sampleIdx);
    stepState={phase:"stepping",stepIdx:0,sampleIdx};
    buildDots(stepData.steps);
  }

  if (stepState.stepIdx>=stepData.steps.length) {
    const sample=DATASETS[config.dataset].data[stepData.sampleIdx];
    backwardAndUpdate(stepData.fwd, sample.y);
    drawNetwork("network-svg",null,null,null);
    drawNetwork("step-network-svg",null,null,null,true);
    stepState.phase="done";
    document.getElementById("step-hint").textContent="✅ Full pass done! Weights updated. Click Next Step for another pass.";
    document.getElementById("btn-forward").textContent="⏩ New Pass";
    stepData=null;
    updateMetrics();
    return;
  }

  const step=stepData.steps[stepState.stepIdx];
  renderStepCard(step, stepState.stepIdx, stepData.steps.length);
  updateDots(stepState.stepIdx, stepData.steps);

  // Highlight in both SVGs
  const h=step.highlights;
  const isBackward=step.phase==="bwd";
  drawNetwork("network-svg",      h.neurons, h.connections, stepData.fwd, false, isBackward);
  drawNetwork("step-network-svg", h.neurons, h.connections, stepData.fwd, true,  isBackward);

  stepState.stepIdx++;
  const phaseDone=stepState.stepIdx>=stepData.steps.length;
  document.getElementById("btn-forward").textContent=phaseDone?"✅ Apply Updates":"⏩ Next Step";
  document.getElementById("step-hint").textContent=phaseDone
    ?"Click once more to apply weight updates and see them change!"
    :`Step ${stepState.stepIdx} / ${stepData.steps.length}`;
}

function renderStepCard(step,idx,total) {
  document.getElementById("step-title").textContent=step.title;
  const ctr=document.getElementById("step-counter");
  ctr.style.display="inline-block";
  ctr.textContent=`${idx+1}/${total}`;
  document.getElementById("step-content").innerHTML=`<div class="calc-block">${step.render()}</div>`;
}

/* ======================================================
   NETWORK DRAWING (SVG)
====================================================== */
const SVG_W=640, SVG_H=360, NEURON_R=22;

function getLayerPositions(svgH=SVG_H) {
  const ds=DATASETS[config.dataset];
  const layers=[
    {count:ds.inputs,  x:90,  label:"Input"},
    {count:nn.nH,      x:320, label:"Hidden"},
    {count:ds.outputSize,x:560,label:"Output"},
  ];
  layers.forEach(layer=>{
    const tot=layer.count;
    const spacing=Math.min(72,(svgH-60)/tot);
    const startY=svgH/2-((tot-1)*spacing)/2;
    layer.positions=Array.from({length:tot},(_,i)=>({x:layer.x,y:startY+i*spacing}));
  });
  return layers;
}

function getWeightColor(w) {
  if (w>0) {
    const i=Math.min(1,Math.abs(w)/2);
    return `rgb(0,${Math.round(100+100*i)},60)`;
  } else {
    const i=Math.min(1,Math.abs(w)/2);
    return `rgb(${Math.round(150+100*i)},0,40)`;
  }
}

function drawNetwork(svgId, highlightNeurons=null, highlightConnections=null, fwdCache=null, compact=false, isBackward=false) {
  const svg=document.getElementById(svgId);
  if (!svg) return;
  const svgH=compact?260:360;
  svg.setAttribute("viewBox",`0 0 ${SVG_W} ${svgH}`);
  const layers=getLayerPositions(svgH);
  const ds=DATASETS[config.dataset];

  let html=`<defs>
    <filter id="glow${svgId}">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;

  // Layer labels
  [["Input","#1d4ed8"],["Hidden","#78350f"],["Output","#14532d"]].forEach(([lbl,col],li)=>{
    const x=layers[li].x;
    html+=`<text x="${x}" y="18" text-anchor="middle" font-family="Delius Swash Caps,cursive" font-size="11" fill="${col}" font-weight="bold">${lbl}</text>`;
    // Count label
    html+=`<text x="${x}" y="30" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#9ca3af">(${layers[li].count} neuron${layers[li].count>1?"s":""})</text>`;
  });

  // Input → Hidden connections
  for (let j=0;j<nn.nH;j++) {
    for (let i=0;i<ds.inputs;i++) {
      const p1=layers[0].positions[i];
      const p2=layers[1].positions[j];
      const w=nn.W1[j][i];
      const col=getWeightColor(w);
      const active=highlightNeurons&&highlightNeurons.includes(i)&&highlightNeurons.includes(2+j);
      const strokeW=active?3:1.2, opacity=active?1:0.35;
      html+=`<line x1="${p1.x+NEURON_R}" y1="${p1.y}" x2="${p2.x-NEURON_R}" y2="${p2.y}" stroke="${col}" stroke-width="${strokeW}" opacity="${opacity}"/>`;
      if (!compact) {
        const mx=(p1.x+p2.x)/2+(j%2===0?5:-5);
        const my=(p1.y+p2.y)/2+(i%2===0?-5:5);
        html+=`<text x="${mx}" y="${my}" font-family="JetBrains Mono,monospace" font-size="8" fill="${col}" text-anchor="middle" opacity="${active?1:0.6}">${f2(w)}</text>`;
      }
    }
  }

  // Hidden → Output connections
  for (let k=0;k<ds.outputSize;k++) {
    for (let j=0;j<nn.nH;j++) {
      const p1=layers[1].positions[j];
      const p2=layers[2].positions[k];
      const w=nn.W2[k][j];
      const col=getWeightColor(w);
      const active=highlightNeurons&&highlightNeurons.includes(2+j)&&highlightNeurons.includes(2+nn.nH+k);
      const strokeW=active?3:1.2, opacity=active?1:0.35;
      html+=`<line x1="${p1.x+NEURON_R}" y1="${p1.y}" x2="${p2.x-NEURON_R}" y2="${p2.y}" stroke="${col}" stroke-width="${strokeW}" opacity="${opacity}"/>`;
      if (!compact) {
        const mx=(p1.x+p2.x)/2;
        const my=(p1.y+p2.y)/2-4;
        html+=`<text x="${mx}" y="${my}" font-family="JetBrains Mono,monospace" font-size="8" fill="${col}" text-anchor="middle" opacity="${active?1:0.6}">${f2(w)}</text>`;
      }
    }
  }

  let neuronIdx=0;

  // Input neurons
  layers[0].positions.forEach((pos,i)=>{
    const active=highlightNeurons&&highlightNeurons.includes(neuronIdx);
    const cls=active?(isBackward?"nc nc-bwd":"nc nc-active"):"nc nc-in";
    html+=`<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="${cls}" ${active?`filter="url(#glow${svgId})"`:""}/>`;
    html+=`<text x="${pos.x}" y="${pos.y-7}" text-anchor="middle" font-family="Delius Swash Caps,cursive" font-size="10" fill="#111827">x${i+1}</text>`;
    if (fwdCache) {
      html+=`<text x="${pos.x}" y="${pos.y+7}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#1d4ed8">${f2(fwdCache.x[i])}</text>`;
    } else {
      html+=`<text x="${pos.x}" y="${pos.y+7}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#6b7280">in</text>`;
    }
    neuronIdx++;
  });

  // Hidden neurons
  layers[1].positions.forEach((pos,j)=>{
    const active=highlightNeurons&&highlightNeurons.includes(neuronIdx);
    const cls=active?(isBackward?"nc nc-bwd":"nc nc-active"):"nc nc-hid";
    html+=`<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="${cls}" ${active?`filter="url(#glow${svgId})"`:""}/>`;
    html+=`<text x="${pos.x}" y="${pos.y-8}" text-anchor="middle" font-family="Delius Swash Caps,cursive" font-size="10" fill="#111827">h${j+1}</text>`;
    // Bias shown inside
    html+=`<text x="${pos.x}" y="${pos.y+5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#78350f" font-weight="700">b:${f2(nn.b1[j])}</text>`;
    if (fwdCache&&active) {
      html+=`<text x="${pos.x}" y="${pos.y+NEURON_R+12}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#dc2626" font-weight="700">a=${f2(fwdCache.a1[j])}</text>`;
    }
    neuronIdx++;
  });

  // Output neurons
  layers[2].positions.forEach((pos,k)=>{
    const active=highlightNeurons&&highlightNeurons.includes(neuronIdx);
    const cls=active?(isBackward?"nc nc-bwd":"nc nc-active"):"nc nc-out";
    html+=`<circle cx="${pos.x}" cy="${pos.y}" r="${NEURON_R}" class="${cls}" ${active?`filter="url(#glow${svgId})"`:""}/>`;
    html+=`<text x="${pos.x}" y="${pos.y-8}" text-anchor="middle" font-family="Delius Swash Caps,cursive" font-size="10" fill="#111827">o${k+1}</text>`;
    html+=`<text x="${pos.x}" y="${pos.y+5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#14532d" font-weight="700">b:${f2(nn.b2[k])}</text>`;
    if (fwdCache&&active) {
      html+=`<text x="${pos.x}" y="${pos.y+NEURON_R+12}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#dc2626" font-weight="700">ŷ=${f2(fwdCache.a2[k])}</text>`;
    }
    neuronIdx++;
  });

  // Activation function labels at bottom
  if (!compact) {
    html+=`<text x="${layers[1].x}" y="${svgH-10}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#6b7280">f: ${config.activation}</text>`;
    html+=`<text x="${layers[2].x}" y="${svgH-10}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#6b7280">f: ${ds.outputActivation}</text>`;
  }

  // Direction arrow indicator
  if (highlightNeurons&&highlightNeurons.length>0) {
    const arrow=isBackward?"⬅️ backward":"➡️ forward";
    const col=isBackward?"#d97706":"#49b6e5";
    html+=`<text x="${SVG_W/2}" y="${svgH-2}" text-anchor="middle" font-family="Delius Swash Caps,cursive" font-size="10" fill="${col}">${arrow}</text>`;
  }

  svg.innerHTML=html;
  updateArchBadge();
}

/* ======================================================
   CHARTS
====================================================== */
let lossChart, accChart, scatterChart;

function initCharts() {
  const ds=DATASETS[config.dataset];
  const isClass=ds.lossType!=="mse";

  if (lossChart) lossChart.destroy();
  lossChart=new Chart(document.getElementById("loss-chart").getContext("2d"),{
    type:"line",
    data:{labels:[],datasets:[{label:"Loss",data:[],borderColor:"#DC2626",backgroundColor:"rgba(220,38,38,.1)",borderWidth:1.5,pointRadius:0,tension:.3}]},
    options:{
      responsive:true,animation:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{title:{display:true,text:"Epoch",font:{family:"JetBrains Mono",size:10}},ticks:{maxTicksLimit:8,font:{size:9}}},
        y:{title:{display:true,text:"Loss", font:{family:"JetBrains Mono",size:10}},ticks:{font:{size:9}}},
      }
    }
  });

  document.getElementById("acc-chart-wrap").style.display=isClass?"block":"none";
  document.getElementById("metric-acc-row").style.display=isClass?"flex":"none";
  document.getElementById("acc-badge").style.display=isClass?"inline-block":"none";

  if (isClass) {
    if (accChart) accChart.destroy();
    accChart=new Chart(document.getElementById("acc-chart").getContext("2d"),{
      type:"line",
      data:{labels:[],datasets:[{label:"Accuracy %",data:[],borderColor:"#16A34A",backgroundColor:"rgba(22,163,74,.1)",borderWidth:1.5,pointRadius:0,tension:.3}]},
      options:{
        responsive:true,animation:false,
        plugins:{legend:{display:false}},
        scales:{
          x:{ticks:{maxTicksLimit:6,font:{size:9}}},
          y:{min:0,max:100,ticks:{font:{size:9}}},
        }
      }
    });
  }
  initScatterChart();
}

function initScatterChart() {
  if (scatterChart) scatterChart.destroy();
  const ds=DATASETS[config.dataset];
  let datasets=[];
  if (ds.lossType==="mse") {
    datasets.push({label:"Data",data:ds.data.map(d=>({x:d.x[0],y:d.x[1]})),
      backgroundColor:ds.data.map(d=>`hsl(${Math.round((d.y/20)*120)},70%,50%)`),pointRadius:7,showLine:false,type:"scatter"});
  } else if (ds.lossType==="bce") {
    [0,1].forEach(cls=>datasets.push({
      label:`Class ${cls}`,
      data:ds.data.filter(d=>d.y===cls).map(d=>({x:d.x[0],y:d.x[1]})),
      backgroundColor:ds.classColors[cls],pointRadius:7,showLine:false,
    }));
  } else {
    [0,1,2].forEach(cls=>datasets.push({
      label:`Class ${cls}`,
      data:ds.data.filter(d=>d.y[cls]===1).map(d=>({x:d.x[0],y:d.x[1]})),
      backgroundColor:ds.classColors[cls],pointRadius:7,showLine:false,
    }));
  }
  scatterChart=new Chart(document.getElementById("scatter-chart").getContext("2d"),{
    type:"scatter",data:{datasets},
    options:{responsive:true,animation:false,
      plugins:{legend:{position:"top",labels:{font:{size:9,family:"JetBrains Mono"}}}},
      scales:{
        x:{title:{display:true,text:"x₁",font:{family:"JetBrains Mono",size:10}},ticks:{font:{size:9}}},
        y:{title:{display:true,text:"x₂",font:{family:"JetBrains Mono",size:10}},ticks:{font:{size:9}}},
      }
    }
  });
}

function updateLossChart() {
  if (!lossChart) return;
  lossChart.data.labels=Array.from({length:lossHistory.length},(_,i)=>i+1);
  lossChart.data.datasets[0].data=lossHistory;
  lossChart.update("none");
  if (accChart&&accHistory.length>0) {
    accChart.data.labels=Array.from({length:accHistory.length},(_,i)=>i+1);
    accChart.data.datasets[0].data=accHistory;
    accChart.update("none");
  }
}

function clearCharts() {
  lossHistory=[]; accHistory=[];
  if (lossChart){lossChart.data.labels=[];lossChart.data.datasets[0].data=[];lossChart.update("none");}
  if (accChart){accChart.data.labels=[];accChart.data.datasets[0].data=[];accChart.update("none");}
  document.getElementById("train-progress").style.width="0%";
  document.getElementById("epoch-display").textContent="—";
  document.getElementById("metric-loss").textContent="—";
  document.getElementById("metric-acc").textContent="—";
}

function updateDecisionBoundary() {
  const ds=DATASETS[config.dataset];
  if (ds.lossType==="mse") return;
  const allX=ds.data.map(d=>d.x[0]), allY=ds.data.map(d=>d.x[1]);
  const minX=Math.min(...allX)-0.5, maxX=Math.max(...allX)+0.5;
  const minY=Math.min(...allY)-0.5, maxY=Math.max(...allY)+0.5;
  const GRID=15, bdPoints=[];
  for (let i=0;i<GRID;i++) for (let j=0;j<GRID;j++) {
    const xi=minX+((maxX-minX)*i)/(GRID-1);
    const xj=minY+((maxY-minY)*j)/(GRID-1);
    const cache=forwardPass([xi,xj]);
    const cls=getPredClass(cache.a2,ds);
    const col=(ds.classColors||["#49B6E5","#DC2626"])[cls]+"33";
    bdPoints.push({x:xi,y:xj,col});
  }
  const idx=scatterChart.data.datasets.findIndex(d=>d.label==="__boundary__");
  if (idx>=0) scatterChart.data.datasets.splice(idx,1);
  scatterChart.data.datasets.unshift({label:"__boundary__",
    data:bdPoints.map(p=>({x:p.x,y:p.y})),
    backgroundColor:bdPoints.map(p=>p.col),
    pointRadius:6,showLine:false,type:"scatter",
  });
  scatterChart.update("none");
}

function updateMetrics() {
  const ds=DATASETS[config.dataset];
  let lines="";
  ds.data.forEach((sample,i)=>{
    const cache=forwardPass(sample.x);
    const pred=cache.a2.map(f4).join(",");
    const truth=Array.isArray(sample.y)?sample.y.join(","):sample.y;
    const loss=f4(computeLoss(cache.a2.length===1?cache.a2[0]:cache.a2,sample.y));
    lines+=`S${i+1}: ŷ=[${pred}]  y=[${truth}]  L=${loss}\n`;
  });
  document.getElementById("metrics-detail").textContent=lines;
}

/* ======================================================
   DATASET SWITCHING
====================================================== */
function switchDataset(val) {
  config.dataset=val; stopTraining(); clearCharts();
  initNetwork(); resetSteps(); initCharts();
  drawNetwork("network-svg",null,null,null);
  drawNetwork("step-network-svg",null,null,null,true);
  updateArchBadge();
  ["linear","binary","categorical"].forEach(ds=>{
    document.getElementById("rb-"+ds).classList.toggle("active",ds===val);
  });
  document.getElementById("metric-acc-row").style.display=DATASETS[val].lossType!=="mse"?"flex":"none";
  document.getElementById("acc-badge").style.display=DATASETS[val].lossType!=="mse"?"inline-block":"none";
}

/* ======================================================
   TABS
====================================================== */
function switchTab(name) {
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
  document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));
  // Refresh charts when switching to charts tab
  if (name==="charts") { if(lossChart)lossChart.update(); if(accChart)accChart.update(); }
}

/* ======================================================
   HELPERS
====================================================== */
function f4(v) { return isFinite(v)?v.toFixed(4):"—"; }
function f2(v) { return isFinite(v)?v.toFixed(2):"—"; }

/* ======================================================
   KEYBOARD SHORTCUTS
====================================================== */
document.addEventListener("keydown",e=>{
  if ((e.code==="Space"||e.code==="ArrowRight")&&e.target.tagName!=="INPUT"&&e.target.tagName!=="SELECT") {
    e.preventDefault(); doForwardStep();
  }
});

/* ======================================================
   EVENT LISTENERS
====================================================== */
document.querySelectorAll('input[name="dataset"]').forEach(radio=>{
  radio.addEventListener("change",e=>switchDataset(e.target.value));
});

/* ======================================================
   INIT
====================================================== */
buildConcepts();
config=getConfig();
initNetwork();
initCharts();
drawNetwork("network-svg",null,null,null);
drawNetwork("step-network-svg",null,null,null,true);
updateArchBadge();
updateMetrics();