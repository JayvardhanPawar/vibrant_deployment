// Single source of truth for product classification.
// Used by AdminDashboard (form dropdowns) AND Products (customer filters),
// so the values saved by admin are exactly the values customers filter by.
// Place this file in src/services/ (or adjust the import paths).

export const CATEGORIES = [
  "Printers",
  "Toner Cartridges",
  "Ink Cartridges",
  "Drum Units",
  "Printer Parts",
  "Printer Accessories",
  "Labels & Ribbons",
];

export const BRANDS = [
  "Canon", "HP", "Epson", "Brother", "Ricoh",
  "Kyocera", "Xerox", "Pantum", "Zebra", "TSC",
];

export const TECHNOLOGIES = ["Laser", "Inkjet", "Barcode"];

// value is what is stored; label is what is shown
export const PRINTER_TYPES = [
  { value: "Colour", label: "Colour" },
  { value: "Mono", label: "Mono / Monochrome" },
];

export const PAPER_FORMATS = ["A3", "A4", "A3 / A4"];

export const FUNCTION_TYPES = ["Single Function", "Multifunction"];

// Spec labels written by the admin form (kept in one place)
export const CLASSIFICATION_LABELS = {
  technology: "Technology",
  printer_type: "Printer Type",
  paper_format: "Paper Format",
  function_type: "Function",
};

export function getSpecValue(product, label) {
  const sections = product?.specifications?.sections || [];
  for (const section of sections) {
    const field = (section.fields || []).find(
      (item) => String(item.label || "").toLowerCase() === label.toLowerCase()
    );
    if (field?.value != null && String(field.value).trim() !== "") {
      return String(field.value);
    }
  }
  return "";
}

const norm = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Does a product's stored value satisfy the selected filter value?
// Exact on the classification field, with A3 / A4 treated as matching
// both A3 and A4 searches.
export function matchesClassification(stored, selected, kind) {
  if (!selected) return true;
  if (!stored) return false;
  const s = norm(stored);
  const f = norm(selected);
  if (kind === "paper_format") {
    if (f === "a3a4") return s === "a3a4";
    return s === f || s === "a3a4";
  }
  if (kind === "printer_type") {
    // accept legacy "Color" / "Monochrome" spellings
    const alias = { color: "colour", monochrome: "mono" };
    return (alias[s] || s) === (alias[f] || f);
  }
  if (kind === "function_type") {
    const alias = { multifunctional: "multifunction", multifunction: "multifunction", multi: "multifunction" };
    return (alias[s] || s) === (alias[f] || f);
  }
  return s === f;
}