// src/index.ts
async function init(ctx) {
  const root = document.createElement("div");
  root.className = "jon-pom";
  const label = document.createElement("span");
  label.textContent = "25:00";
  root.append(label);
  if (ctx && ctx.mount) ctx.mount(root);
}
export {
  init as default
};
