const form = document.getElementById("briefForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  plan: document.getElementById("plan"),
  ask: document.getElementById("ask"),
  risk: document.getElementById("risk"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Retention design sprint",
  blocker: "Client feedback is split across three channels",
  items: [
    "Approve homepage hero",
    "Confirm offer headline",
    "Lock testimonial selection",
    "Sign off mobile layout",
  ].join("\n"),
  decision: "Choose one final reviewer and one feedback thread",
  impact: "Launch timing slips and revision cycles stack up",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildBrief(values) {
  const items = toItems(values.items);
  const nowItems = items.slice(0, 3);
  const laterItems = items.slice(3);

  outputs.plan.textContent = [
    `Blocker: ${values.blocker || "No blocker entered yet."}`,
    `Immediate move: ${values.decision || "No decision request entered yet."}`,
    `First items to unblock: ${nowItems.join(", ") || "no open items yet"}.`,
    laterItems.length > 0 ? `Handle later: ${laterItems.join(", ")}.` : "Handle later: nothing deferred yet.",
  ].join("\n");

  outputs.ask.textContent = [
    `Decision needed: ${values.decision || "No decision request entered yet."}`,
    `Reason: the current blocker keeps execution fragmented.`,
    `Once decided, work can move through one clear lane instead of scattered approvals.`,
  ].join("\n");

  outputs.risk.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `If unresolved, ${values.impact || "delivery quality will degrade"}.`,
    `Recommendation: centralize the decision path before adding more revisions or new requests.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, the current blocker is ${values.blocker || "not defined yet"}.`,
    ``,
    `To unblock cleanly, I need one decision: ${values.decision || "not defined yet"}.`,
    `The first items that should move once this is resolved are: ${nowItems.join(", ") || "no items entered yet"}.`,
    ``,
    `If this stays unresolved, ${values.impact || "delivery will slow down"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    blocker: String(data.get("blocker") || "").trim(),
    items: String(data.get("items") || "").trim(),
    decision: String(data.get("decision") || "").trim(),
    impact: String(data.get("impact") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildBrief(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildBrief(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildBrief(sampleData);
