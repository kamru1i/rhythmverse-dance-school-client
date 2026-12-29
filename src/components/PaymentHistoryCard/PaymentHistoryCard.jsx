const PaymentHistoryCard = ({ payment, index }) => {
  const { name, email, price, date, transactionId } = payment;

  return (
    <tr>
      <th>{index + 1}</th>
      <td>{name}</td>
      <td>{email}</td>
      <td>${Number(price) || 0}</td>
      <td>{date}</td>
      <td className="font-mono text-sm">{transactionId}</td>
    </tr>
  );
};

export default PaymentHistoryCard;
