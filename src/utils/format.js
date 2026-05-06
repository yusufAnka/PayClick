export function formatNGN(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG", { minimumFractionDigits: 0 });
}

export function groupByDay(transactions) {
  return transactions.reduce((groups, tx) => {
    if (!groups[tx.day]) groups[tx.day] = [];
    groups[tx.day].push(tx);
    return groups;
  }, {});
}

export function maskNumber(number) {
  return number.slice(0, 4) + " ••• " + number.slice(-4);
}
