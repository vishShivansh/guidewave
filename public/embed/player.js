/**
 * Minimal embed player with a hard-coded demo flow.
 * Renders a tooltip over the first matching element.
 * Fires PostHog events if available.
 */

(function(){
  var DEMO_FLOW = {
    id: "demo-flow-1",
    steps: [
      {
        order: 1,
        selectorCandidates: [
          { type: "css", value: "button" },
          { type: "text", value: "Click" }
        ],
        action: { type: "tooltip", text: "Click this button to begin!" },
        copy: { title: "Getting started", body: "We guide you step by step." }
      }
    ]
  };

  function capture(name, props){
    try{ window.posthog && window.posthog.capture(name, props || {}); } catch(e){}
  }

  function qs(selector){
    try{ return document.querySelector(selector); } catch(_){ return null; }
  }

  function findTarget(candidates){
    for (var i=0;i<candidates.length;i++){
      var c = candidates[i];
      if (c.type === "css"){
        var el = qs(c.value);
        if (el) return el;
      }
      if (c.type === "text"){
        var nodes = Array.from(document.querySelectorAll("button,a,span,div"));
        var el2 = nodes.find(function(n){ return (n.textContent||"").includes(c.value); });
        if (el2) return el2;
      }
    }
    return null;
  }

  function showTooltip(target, step){
    var tip = document.createElement("div");
    tip.setAttribute("data-guidewave", "tooltip");
    tip.style.position = "absolute";
    tip.style.padding = "10px 12px";
    tip.style.borderRadius = "10px";
    tip.style.boxShadow = "0 6px 24px rgba(0,0,0,0.2)";
    tip.style.background = "white";
    tip.style.maxWidth = "260px";
    tip.style.zIndex = 999999;
    tip.style.fontFamily = "system-ui, sans-serif";

    var title = document.createElement("div");
    title.style.fontWeight = "600";
    title.style.marginBottom = "6px";
    title.textContent = (step.copy && step.copy.title) || "Step";
    var body = document.createElement("div");
    body.style.fontSize = "13px";
    body.textContent = (step.action && step.action.text) || (step.copy && step.copy.body) || "";

    var close = document.createElement("button");
    close.textContent = "Got it";
    close.style.marginTop = "8px";
    close.style.padding = "6px 10px";
    close.style.borderRadius = "8px";
    close.style.border = "1px solid #ddd";
    close.style.background = "#f8f8f8";
    close.style.cursor = "pointer";

    tip.appendChild(title); tip.appendChild(body); tip.appendChild(close);
    document.body.appendChild(tip);

    var rect = target.getBoundingClientRect();
    tip.style.left = (window.scrollX + rect.left + rect.width + 12) + "px";
    tip.style.top = (window.scrollY + rect.top) + "px";

    capture("step_shown", { flow_id: DEMO_FLOW.id, step_order: step.order });

    close.addEventListener("click", function(){
      capture("step_completed", { flow_id: DEMO_FLOW.id, step_order: step.order });
      tip.remove();
    }, { passive: true });
  }

  function run(){
    if (!DEMO_FLOW.steps || !DEMO_FLOW.steps.length) return;
    var step = DEMO_FLOW.steps[0];
    var el = findTarget(step.selectorCandidates || []);
    if (!el) return;
    showTooltip(el, step);
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(run, 50);
  } else {
    document.addEventListener("DOMContentLoaded", run, { once: true, passive: true });
  }
})();
