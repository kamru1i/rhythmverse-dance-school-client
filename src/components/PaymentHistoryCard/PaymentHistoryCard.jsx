import { FaFileInvoiceDollar } from "react-icons/fa";

const PaymentHistoryCard = ({ payment, index, onOpenReceipt }) => {
  const { name, price, date, transactionId } = payment;

  return (
    <tr>
      <th>{index + 1}</th>
      <td className="font-semibold">{name}</td>
      <td>${Number(price) || 0}</td>
      <td className="text-xs lg:text-sm">{date}</td>
      <td className="font-mono text-xs">{transactionId}</td>
      <td>
        <button
          type="button"
          onClick={() => onOpenReceipt?.(payment)}
          className="btn btn-xs btn-outline btn-primary rounded-full gap-1"
        >
          <FaFileInvoiceDollar /> Receipt
        </button>
      </td>
    </tr>
  );
};

export default PaymentHistoryCard;
