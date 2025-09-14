const Balance = ({ transactions }) => {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <h3>Your Balance</h3>
      <h1>${total}</h1>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: "10px" }}>
        <div>
          <h4>Income</h4>
          <p style={{ color: "green" }}>+${income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p style={{ color: "red" }}>-${expense}</p>
        </div>
      </div>
    </div>
  );
};

export default Balance;
