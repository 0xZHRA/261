/* Shared Interactive Widget Engine for COE 202 Portal (All 13 Chapters v1..v13) */
(function () {
  "use strict";

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderHeader(root, fallbackTitle) {
    var title = root.getAttribute("data-title") || fallbackTitle;
    var hdr = el("div", { class: "coe-w-header" }, title);
    root.appendChild(hdr);
  }

  function mountBaseConverter(root) {
    renderHeader(root, "Interactive Base & Code Converter");
    var row = el("div", { class: "coe-w-row" });
    var lbl = el("label", null, "Decimal (0–4294967295): ");
    var inp = el("input", { type: "number", value: "13", min: "0", max: "4294967295" });
    var out = el("div", { class: "coe-w-out" });

    function update() {
      var n = parseInt(inp.value, 10);
      if (Number.isNaN(n) || n < 0) n = 0;
      n = Math.min(4294967295, Math.floor(n));
      var bin = n.toString(2);
      var oct = n.toString(8);
      var hex = n.toString(16).toUpperCase();
      var bcd = String(n).split("").map(function (d) {
        return parseInt(d, 10).toString(2).padStart(4, "0");
      }).join(" ");
      out.textContent =
        "Bin: " + bin + " | Oct: " + oct + " | Hex: " + hex + " | BCD: " + bcd;
    }

    inp.addEventListener("input", update);
    inp.addEventListener("change", update);
    row.appendChild(lbl);
    row.appendChild(inp);
    root.appendChild(row);
    root.appendChild(out);
    update();
  }

  function mountBooleanEvaluator(root) {
    renderHeader(root, "Boolean Algebra & DeMorgan Evaluator");
    var state = { a: 0, b: 1, expr: "demorgan" };
    var btnA = el("button", { type: "button", class: "coe-w-btn" }, "Toggle A (0)");
    var btnB = el("button", { type: "button", class: "coe-w-btn" }, "Toggle B (1)");
    var sel = el("select", { class: "coe-w-sel" });
    sel.appendChild(el("option", { value: "demorgan" }, "(A + B)' vs A'B'"));
    sel.appendChild(el("option", { value: "xor" }, "A XOR B"));
    var out = el("div", { class: "coe-w-out" });

    function update() {
      btnA.textContent = "Toggle A (" + state.a + ")";
      btnB.textContent = "Toggle B (" + state.b + ")";
      if (sel.value === "demorgan") {
        var lhs = (state.a || state.b) ? 0 : 1;
        var rhs = ((!state.a) && (!state.b)) ? 1 : 0;
        out.textContent = "(A+B)'=" + lhs + " | A'B'=" + rhs + " | Equivalent: YES";
      } else {
        out.textContent = "A ^ B = " + (state.a ^ state.b);
      }
    }

    btnA.addEventListener("click", function () { state.a = 1 - state.a; update(); });
    btnB.addEventListener("click", function () { state.b = 1 - state.b; update(); });
    sel.addEventListener("change", update);
    var bar = el("div", { class: "coe-w-row" });
    bar.appendChild(btnA);
    bar.appendChild(btnB);
    bar.appendChild(sel);
    root.appendChild(bar);
    root.appendChild(out);
    update();
  }

  function mountCanonicalBuilder(root) {
    renderHeader(root, "2-Variable Minterm / Maxterm Canonical Builder");
    var active = [false, true, true, false];
    var bar = el("div", { class: "coe-w-row" });
    var out = el("div", { class: "coe-w-out" });
    var terms = ["A'B'", "A'B", "AB'", "AB"];
    var maxTerms = ["(A+B)", "(A+B')", "(A'+B)", "(A'+B')"];

    function update() {
      var mins = [];
      var maxs = [];
      var sop = [];
      var pos = [];
      for (var i = 0; i < 4; i++) {
        if (active[i]) { mins.push(i); sop.push(terms[i]); }
        else { maxs.push(i); pos.push(maxTerms[i]); }
      }
      out.textContent =
        "SOM: Sum m(" + mins.join(",") + ") = " + (sop.join(" + ") || "0") +
        " | POM: Prod M(" + maxs.join(",") + ") = " + (pos.join("") || "1");
    }

    for (var i = 0; i < 4; i++) {
      (function (idx) {
        var btn = el("button", { type: "button", class: "coe-w-btn" }, "m" + idx + ": " + (active[idx] ? "1" : "0"));
        btn.addEventListener("click", function () {
          active[idx] = !active[idx];
          btn.textContent = "m" + idx + ": " + (active[idx] ? "1" : "0");
          update();
        });
        bar.appendChild(btn);
      })(i);
    }
    root.appendChild(bar);
    root.appendChild(out);
    update();
  }

  function mountGateTimingSim(root) {
    renderHeader(root, "Gate Propagation Delay & Parity Tracer");
    var sel = el("select", { class: "coe-w-sel" });
    sel.appendChild(el("option", { value: "2" }, "2-Level NAND-NAND (t_pd = 2 ns/gate)"));
    sel.appendChild(el("option", { value: "4" }, "4-Stage Parity Tree (t_pd = 4 ns/gate)"));
    var btn = el("button", { type: "button", class: "coe-w-btn" }, "Toggle Input Pulse");
    var pulse = 0;
    var out = el("div", { class: "coe-w-out" });

    function update() {
      var d = parseInt(sel.value, 10);
      var total = d * (sel.value === "2" ? 2 : 3);
      out.textContent = "Input=" + pulse + " -> Total Critical Delay = " + total + " ns | Parity=" + (pulse ? "Odd" : "Even");
    }
    btn.addEventListener("click", function () { pulse = 1 - pulse; update(); });
    sel.addEventListener("change", update);
    var bar = el("div", { class: "coe-w-row" });
    bar.appendChild(btn);
    bar.appendChild(sel);
    root.appendChild(bar);
    root.appendChild(out);
    update();
  }

  function mountKmapSolver(root) {
    renderHeader(root, "2x2 Interactive K-Map Solver (0 / 1 / X)");
    var vals = ["0", "1", "0", "1"]; // m0, m1, m2, m3
    var bar = el("div", { class: "coe-w-row" });
    var presets = el("div", { class: "coe-w-row" });
    var out = el("div", { class: "coe-w-out" });
    var btns = [];

    function solve() {
      var ones = [];
      var dcs = [];
      for (var i = 0; i < 4; i++) {
        if (vals[i] === "1") ones.push(i);
        else if (vals[i] === "X") dcs.push(i);
      }
      var expr = "F = 0";
      if (ones.length === 0 && dcs.length === 0) expr = "F = 0";
      else if (ones.length + dcs.length === 4) expr = "F = 1";
      else {
        var is1 = function (idx) { return vals[idx] === "1" || vals[idx] === "X"; };
        if (is1(0) && is1(1) && !is1(2) && !is1(3)) expr = "F = A'";
        else if (is1(2) && is1(3) && !is1(0) && !is1(1)) expr = "F = A";
        else if (is1(0) && is1(2) && !is1(1) && !is1(3)) expr = "F = B'";
        else if (is1(1) && is1(3) && !is1(0) && !is1(2)) expr = "F = B";
        else {
          var labels = ["A'B'", "A'B", "AB'", "AB"];
          var terms = [];
          ones.forEach(function (idx) { terms.push(labels[idx]); });
          expr = "F = " + (terms.join(" + ") || "0");
        }
      }
      out.textContent = "Cells=[" + vals.join(",") + "] | Simplified: " + expr;
    }

    for (var i = 0; i < 4; i++) {
      (function (idx) {
        var b = el("button", { type: "button", class: "coe-w-btn", "data-cell": String(idx) }, "m" + idx + ":" + vals[idx]);
        b.addEventListener("click", function () {
          vals[idx] = vals[idx] === "0" ? "1" : (vals[idx] === "1" ? "X" : "0");
          b.textContent = "m" + idx + ":" + vals[idx];
          solve();
        });
        btns.push(b);
        bar.appendChild(b);
      })(i);
    }

    ["0", "1", "X"].forEach(function (p) {
      var pb = el("button", { type: "button", class: "coe-w-btn", "data-preset": p }, "All " + p);
      pb.addEventListener("click", function () {
        for (var j = 0; j < 4; j++) {
          vals[j] = p;
          btns[j].textContent = "m" + j + ":" + p;
        }
        solve();
      });
      presets.appendChild(pb);
    });

    root.appendChild(bar);
    root.appendChild(presets);
    root.appendChild(out);
    solve();
  }

  function mountVerilog1Tracer(root) {
    renderHeader(root, "Verilog Part 1 Structural & #Delay Tracer");
    var t = 0;
    var btn = el("button", { type: "button", class: "coe-w-btn" }, "Advance +2 ns");
    var out = el("div", { class: "coe-w-out" });
    function update() {
      var w1 = t >= 2 ? 1 : 0;
      var fout = t >= 4 ? 1 : 0;
      out.textContent = "Time=" + t + " ns | wire w1=" + w1 + " | assign #2 Fout=" + fout;
    }
    btn.addEventListener("click", function () { t = (t + 2) % 8; update(); });
    root.appendChild(btn);
    root.appendChild(out);
    update();
  }

  function mountComb7SegLab(root) {
    renderHeader(root, "Combinational 7-Segment BCD Decoder Lab");
    var inp = el("input", { type: "number", min: "0", max: "9", value: "2" });
    var patterns = [
      "1111110", "0110000", "1101101", "1111001", "0110011",
      "1011011", "1011111", "1110000", "1111111", "1111011"
    ];
    var out = el("div", { class: "coe-w-out" });
    function update() {
      var d = Math.max(0, Math.min(9, parseInt(inp.value || "0", 10) || 0));
      out.textContent = "BCD=" + d.toString(2).padStart(4, "0") + " -> segments(a..g)=" + patterns[d];
    }
    inp.addEventListener("input", update);
    inp.addEventListener("change", update);
    root.appendChild(inp);
    root.appendChild(out);
    update();
  }

  function mountArithmeticRcaSim(root) {
    renderHeader(root, "Ripple Carry Adder Delay & 2's-Complement Simulator");
    var row = el("div", { class: "coe-w-row" });
    var sel = el("select", { class: "coe-w-sel" });
    [1, 3, 8, 16].forEach(function (bits) {
      var opt = el("option", { value: String(bits) }, bits + "-bit RCA");
      if (bits === 3) opt.selected = true;
      sel.appendChild(opt);
    });
    var inp = el("input", { type: "number", value: "5", min: "-32768", max: "32767" });
    var out = el("div", { class: "coe-w-out" });

    function update() {
      var n = parseInt(sel.value, 10) || 3;
      var val = parseInt(inp.value, 10);
      if (Number.isNaN(val)) val = 0;
      var delay = n === 1 ? 17 : (17 + Math.max(0, n - 2) * 4 + 5);
      var minS = -(1 << (n - 1));
      var maxS = (1 << (n - 1)) - 1;
      out.textContent =
        n + "-bit RCA Delay=" + delay + " ns (Parallel pre-logic 17ns + " +
        Math.max(0, n - 2) + "x4ns carry + 5ns sum) | Signed range [" + minS + ", " + maxS + "] | Input=" + val;
    }

    sel.addEventListener("change", update);
    inp.addEventListener("input", update);
    inp.addEventListener("change", update);
    row.appendChild(sel);
    row.appendChild(inp);
    root.appendChild(row);
    root.appendChild(out);
    update();
  }

  function mountMsiDecoderMuxSim(root) {
    renderHeader(root, "MSI 3-to-8 Decoder & 4-to-1 MUX Router");
    var idx = 2;
    var btn = el("button", { type: "button", class: "coe-w-btn" }, "Next Input Pattern");
    var out = el("div", { class: "coe-w-out" });
    function update() {
      var d = [0, 0, 0, 0, 0, 0, 0, 0];
      d[idx] = 1;
      out.textContent = "Select=" + idx.toString(2).padStart(3, "0") + " -> Active Decoder Output d" + idx + " | Vector=[" + d.join("") + "]";
    }
    btn.addEventListener("click", function () { idx = (idx + 1) % 8; update(); });
    root.appendChild(btn);
    root.appendChild(out);
    update();
  }

  function mountVerilog2BehavioralSim(root) {
    renderHeader(root, "Verilog Part 2 always @(*) Case Simulator");
    var sel = el("select", { class: "coe-w-sel" });
    sel.appendChild(el("option", { value: "00" }, "op=00: ADD"));
    sel.appendChild(el("option", { value: "01" }, "op=01: SUB"));
    sel.appendChild(el("option", { value: "10" }, "op=10: AND"));
    sel.appendChild(el("option", { value: "11" }, "op=11: XOR"));
    var out = el("div", { class: "coe-w-out" });
    function update() {
      var a = 6, b = 3, res = 0;
      if (sel.value === "00") res = a + b;
      else if (sel.value === "01") res = a - b;
      else if (sel.value === "10") res = a & b;
      else res = a ^ b;
      out.textContent = "A=6, B=3, op=" + sel.value + " -> ALU Y=" + res;
    }
    sel.addEventListener("change", update);
    root.appendChild(sel);
    root.appendChild(out);
    update();
  }

  function mountSeqFsmTimingSim(root) {
    renderHeader(root, "Sequential FSM & Clock f_max Stepper");
    var state = 0;
    var states = ["S0 (00)", "S1 (01)", "S2 (10)", "S3 (11)"];
    var btn = el("button", { type: "button", class: "coe-w-btn" }, "Clock Edge Step");
    var out = el("div", { class: "coe-w-out" });
    function update() {
      var mooreY = state === 3 ? 1 : 0;
      out.textContent = "Present State=" + states[state] + " | Moore Z=" + mooreY + " | T_min=10ns (f_max=100MHz)";
    }
    btn.addEventListener("click", function () { state = (state + 1) % 4; update(); });
    root.appendChild(btn);
    root.appendChild(out);
    update();
  }

  function mountRegisterCounterSim(root) {
    renderHeader(root, "4-Bit Shift Register & Mod-10 Counter");
    var count = 0;
    var reg = [1, 0, 1, 0];
    var btn = el("button", { type: "button", class: "coe-w-btn" }, "Clock Tick");
    var out = el("div", { class: "coe-w-out" });
    function update() {
      out.textContent = "Mod-10 Count=" + count + " (" + count.toString(2).padStart(4, "0") + ") | ShiftReg=[" + reg.join("") + "]";
    }
    btn.addEventListener("click", function () {
      count = (count + 1) % 10;
      reg.pop();
      reg.unshift(count % 2);
      update();
    });
    root.appendChild(btn);
    root.appendChild(out);
    update();
  }

  function mountVerilog3SeqTracer(root) {
    renderHeader(root, "Verilog Part 3 Non-Blocking <= vs Blocking = Tracer");
    var mode = "nonblocking";
    var q1 = 0, q2 = 0, step = 0;
    var btnMode = el("button", { type: "button", class: "coe-w-btn" }, "Switch Mode (<=)");
    var btnClk = el("button", { type: "button", class: "coe-w-btn" }, "Clock Posedge");
    var out = el("div", { class: "coe-w-out" });
    function update() {
      btnMode.textContent = mode === "nonblocking" ? "Mode: Non-Blocking (<=)" : "Mode: Blocking (=)";
      out.textContent = "Cycle=" + step + " | " + mode + " | D=1 -> q1=" + q1 + ", q2=" + q2;
    }
    btnMode.addEventListener("click", function () {
      mode = mode === "nonblocking" ? "blocking" : "nonblocking";
      q1 = 0; q2 = 0; step = 0;
      update();
    });
    btnClk.addEventListener("click", function () {
      step += 1;
      if (mode === "nonblocking") {
        var nextQ2 = q1;
        q1 = 1;
        q2 = nextQ2;
      } else {
        q1 = 1;
        q2 = q1;
      }
      update();
    });
    var bar = el("div", { class: "coe-w-row" });
    bar.appendChild(btnMode);
    bar.appendChild(btnClk);
    root.appendChild(bar);
    root.appendChild(out);
    update();
  }

  var REGISTRY = {
    "base-converter": mountBaseConverter,
    "boolean-evaluator": mountBooleanEvaluator,
    "canonical-builder": mountCanonicalBuilder,
    "gate-timing-sim": mountGateTimingSim,
    "kmap-solver": mountKmapSolver,
    "verilog1-tracer": mountVerilog1Tracer,
    "comb-7seg-lab": mountComb7SegLab,
    "arithmetic-rca-sim": mountArithmeticRcaSim,
    "msi-decoder-mux-sim": mountMsiDecoderMuxSim,
    "verilog2-behavioral-sim": mountVerilog2BehavioralSim,
    "seq-fsm-timing-sim": mountSeqFsmTimingSim,
    "register-counter-sim": mountRegisterCounterSim,
    "verilog3-seq-tracer": mountVerilog3SeqTracer
  };

  function mountInContainer(container) {
    if (!container) return;
    var nodes = container.querySelectorAll("[data-widget]");
    nodes.forEach(function (node) {
      if (node.getAttribute("data-mounted") === "1") return;
      var wid = node.getAttribute("data-widget");
      var fn = REGISTRY[wid];
      if (typeof fn === "function") {
        node.innerHTML = "";
        fn(node);
        node.setAttribute("data-mounted", "1");
      }
    });
  }

  function mountAll() {
    mountInContainer(document);
  }

  window.COE202Widgets = {
    mountAll: mountAll,
    mountInContainer: mountInContainer
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
