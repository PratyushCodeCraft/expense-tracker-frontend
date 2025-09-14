const TransactionList = ({ transactions }) => {
  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <h3 style={{ textAlign: "center" }}>History</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {transactions.map((t) => (
          <li key={t.id} style={{
            background: "#f4f4f4",
            margin: "10px 0",
            padding: "10px",
            borderLeft: t.amount > 0 ? "5px solid green" : "5px solid red"
          }}>
            {t.desc} <span style={{ float: "right" }}>{t.amount > 0 ? `+$${t.amount}` : `-$${Math.abs(t.amount)}`}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
