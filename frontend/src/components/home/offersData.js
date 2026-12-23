// Edit this file to control the offers on the home page.

// Replace these samples with your real offers. While "sample" is true the card
// shows a SAMPLE tag. Set offers to [] to hide the section.
//   search: what the button searches for in the catalog
//   endsAt: optional, e.g. "2027-01-15T23:59:59+05:30" (shows a countdown,
//           and the offer disappears once it has passed)
export const offers = [
  { id: 1, tag: "Printer offer", title: "Your printer deal here", text: "Describe the discount and any conditions.", search: "printer", endsAt: "", sample: true },
  { id: 2, tag: "Toner offer", title: "Your toner deal here", text: "For example, a combo or multi-buy price.", search: "toner", endsAt: "", sample: true },
  // { id: 3, tag: "Ink offer", title: "Your ink deal here", text: "For example, a seasonal price.", search: "ink", endsAt: "", sample: true },
];

// Products priced at or below this appear under "Budget picks"
export const BUDGET_LIMIT = 5000;

// Only list what your store really provides
export const highlights = [
  { title: "Printers and supplies", text: "Machines, ink, toner and parts in one store" },
  { title: "Easy search", text: "Filter by category or search by model" },
  { title: "Printer finder", text: "Get a suggestion for home or business" },
  { title: "Stock status", text: "See availability on each product" },
  // { title: "Free delivery", text: "On orders above ₹___" },
  // { title: "Cash on delivery", text: "Pay when it arrives" },
  // { title: "Easy returns", text: "Within ___ days" },
  // { title: "EMI options", text: "On selected cards" },
];
