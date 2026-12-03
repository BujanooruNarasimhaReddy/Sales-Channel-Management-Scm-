const isBlank = (v) =>
  v === null ||
  v === undefined ||
  (typeof v === "string" && v.trim() === "") ||
  (typeof v === "number" && !Number.isFinite(v));

const toNum = (v) => {
  if (isBlank(v)) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export const val = (v) => (isBlank(v) ? "0" : v);

export const rs = (v) => {
  const n = toNum(v);
  return n === null ? "₹0.00" : `₹${n.toFixed(2)}`;
};

export const rsNum = (v) => {
  const n = toNum(v);
  return n === null ? "0.00" : n.toFixed(2);
};

const group = (n) =>
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const rsGroup = (v) => {
  const n = toNum(v);
  return n === null ? "₹0.00" : `₹${group(n)}`;
};

export const rsGroupNum = (v) => {
  const n = toNum(v);
  return n === null ? "0.00" : group(n);
};

export const pct = (v) => {
  const stripped = typeof v === "string" ? v.replace("%", "").trim() : v;
  const n = toNum(stripped);
  return n === null ? "0.00%" : `${n.toFixed(2)}%`;
};
