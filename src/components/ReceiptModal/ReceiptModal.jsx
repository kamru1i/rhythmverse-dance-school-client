import { FaDownload, FaPrint, FaTimes, FaCheckCircle } from "react-icons/fa";

const ReceiptModal = ({ payment, isOpen, onClose }) => {
  if (!isOpen || !payment) {
    return null;
  }

  const price = Number(payment.price) || 0;
  const invoiceNo = String(payment.transactionId || payment._id || "RV-INV")
    .slice(-12)
    .toUpperCase();

  const handleDownloadHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>RhythmVerse Receipt - ${invoiceNo}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f8f1f2; padding: 40px; color: #1e1720; }
    .card { max-width: 680px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 40px; border: 1px solid #ebdadc; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #fdd8d6; padding-bottom: 20px; margin-bottom: 24px; }
    h1 { margin: 0; font-size: 26px; color: #be185d; }
    table { width: 100%; border-collapse: collapse; margin: 24px 0; }
    th, td { text-align: left; padding: 12px; border-bottom: 1px solid #ebdadc; }
    .total { font-size: 20px; font-weight: 700; text-align: right; margin-top: 16px; }
    .badge { display: inline-block; padding: 4px 12px; background: #d1fae5; color: #065f46; border-radius: 999px; font-weight: 700; font-size: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <h1>RhythmVerse Dance School</h1>
        <p style="margin:6px 0 0;opacity:0.7;">Official Tuition Payment Receipt</p>
      </div>
      <div style="text-align:right;">
        <div class="badge">PAID</div>
        <p style="margin:8px 0 0;font-size:13px;">Invoice #${invoiceNo}</p>
      </div>
    </div>
    <p><strong>Student Email:</strong> ${payment.email || "—"}</p>
    <p><strong>Payment Date:</strong> ${payment.date || "—"}</p>
    <p><strong>Transaction ID:</strong> <code>${payment.transactionId || "—"}</code></p>
    <p><strong>Method:</strong> ${payment.paymentMethod === "demo" ? "Demo Sandbox Checkout" : "Card (Stripe)"}</p>
    <table>
      <thead><tr><th>Course</th><th>Instructor</th><th style="text-align:right;">Amount</th></tr></thead>
      <tbody>
        <tr><td>${payment.name || "Dance Course"}</td><td>${payment.instructorName || "RhythmVerse Mentor"}</td><td style="text-align:right;">$${price.toFixed(2)}</td></tr>
      </tbody>
    </table>
    <div class="total">Total Paid: $${price.toFixed(2)} USD</div>
    <p style="margin-top:32px;font-size:12px;opacity:0.6;text-align:center;">Thank you for dancing with RhythmVerse Academy · contact@rhythmversedance.com</p>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rhythmverse-receipt-${invoiceNo}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal modal-open z-50" role="dialog" aria-modal="true">
      <div className="modal-box max-w-2xl p-8 printable-document border border-base-300">
        <div className="flex items-start justify-between border-b border-base-300 pb-5 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              RhythmVerse Academy
            </p>
            <h3 className="font-display text-3xl font-bold mt-1">
              Payment Receipt
            </h3>
            <p className="text-sm opacity-70 mt-1">Invoice #{invoiceNo}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge badge-success text-white font-semibold gap-1 p-3">
              <FaCheckCircle /> Paid
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt modal"
              className="btn btn-sm btn-ghost btn-circle no-print"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-6">
          <div>
            <p className="opacity-60 font-semibold uppercase text-xs">
              Billed To
            </p>
            <p className="font-semibold mt-1 break-all">{payment.email}</p>
          </div>
          <div>
            <p className="opacity-60 font-semibold uppercase text-xs">
              Payment Date
            </p>
            <p className="font-semibold mt-1">{payment.date}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="opacity-60 font-semibold uppercase text-xs">
              Transaction ID
            </p>
            <p className="font-mono text-xs bg-base-200 px-3 py-2 rounded mt-1 break-all">
              {payment.transactionId}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto border border-base-300 rounded-xl">
          <table className="table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Payment Method</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">{payment.name}</td>
                <td className="capitalize">
                  {payment.paymentMethod === "demo"
                    ? "Demo Sandbox"
                    : "Stripe Card"}
                </td>
                <td className="text-right font-bold">${price.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-6 pt-4 border-t border-base-300">
          <span className="text-sm opacity-70">USD — Paid in Full</span>
          <span className="text-2xl font-extrabold text-primary">
            ${price.toFixed(2)}
          </span>
        </div>

        <div className="modal-action no-print">
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="btn btn-outline btn-sm gap-2"
          >
            <FaDownload /> Download Receipt
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-primary btn-sm gap-2"
          >
            <FaPrint /> Print / Save PDF
          </button>
        </div>
      </div>
      <div className="modal-backdrop no-print" onClick={onClose} />
    </div>
  );
};

export default ReceiptModal;
