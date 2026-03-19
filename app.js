/**
 * @param {number} amount
 * @param {string} from
 * @param {string} to
 * @returns {number|null}
 */
function convertCurrency(amount, from, to) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return null;
  if (typeof from !== "string" || typeof to !== "string") return null;

  const normalizeCurrency = (value) => {
    const v = value.trim().toUpperCase();
    const aliases = {
      RUB: "RUB",
      РУБ: "RUB",
      "РУБ.": "RUB",
      "₽": "RUB",
      USD: "USD",
      $: "USD",
      ДОЛЛАР: "USD",
      ДОЛЛАРЫ: "USD",
      EUR: "EUR",
      "€": "EUR",
      ЕВРО: "EUR",
    };
    return aliases[v] ?? null;
  };

  const base = normalizeCurrency(from);
  const target = normalizeCurrency(to);
  if (!base || !target) return null;
  if (base === target) return amount;

  // Курсы лежат внутри функции.
  // Формат: rates[A][B] = сколько B за 1 A
  const rates = {
    RUB: { USD: 1 / 90, EUR: 1 / 98 },
    USD: { RUB: 90, EUR: 90 / 98 },
    EUR: { RUB: 98, USD: 98 / 90 },
  };

  const rate = rates?.[base]?.[target];
  if (typeof rate !== "number") return null;

  return amount * rate;
}
