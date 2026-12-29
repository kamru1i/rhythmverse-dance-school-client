import { FaAward, FaDownload, FaPrint, FaTimes } from "react-icons/fa";

const CertificateModal = ({ enrollment, studentName, isOpen, onClose }) => {
  if (!isOpen || !enrollment) {
    return null;
  }

  const displayName = studentName || enrollment.email || "RhythmVerse Dancer";
  const courseName = enrollment.name || "Dance Mastery Program";
  const dateLabel = enrollment.date || new Date().toLocaleDateString("en-US");
  const certId = String(enrollment.transactionId || enrollment._id || "RV-CERT")
    .slice(-10)
    .toUpperCase();

  const handleDownloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Ivory backdrop
    ctx.fillStyle = "#fffdfb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ornate double border
    ctx.strokeStyle = "#be185d";
    ctx.lineWidth = 10;
    ctx.strokeRect(32, 32, 1136, 786);

    ctx.strokeStyle = "#fdd8d6";
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 1096, 746);

    ctx.textAlign = "center";
    ctx.fillStyle = "#be185d";
    ctx.font = "bold 22px Arial, sans-serif";
    ctx.fillText("RHYTHMVERSE DANCE SCHOOL", 600, 145);

    ctx.fillStyle = "#1e1720";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText("Certificate of Enrollment", 600, 235);

    ctx.fillStyle = "#6b5a63";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText("This proudly certifies that", 600, 320);

    ctx.fillStyle = "#be185d";
    ctx.font = "bold 50px Georgia, serif";
    ctx.fillText(displayName, 600, 405);

    ctx.fillStyle = "#1e1720";
    ctx.font = "24px Arial, sans-serif";
    ctx.fillText("has successfully enrolled in the studio course", 600, 480);

    ctx.font = "bold 36px Georgia, serif";
    ctx.fillText(courseName, 600, 545);

    ctx.fillStyle = "#6b5a63";
    ctx.font = "18px Arial, sans-serif";
    ctx.fillText(`Date: ${dateLabel}   •   Certificate ID: RV-${certId}`, 600, 630);

    // Signature lines
    ctx.strokeStyle = "#1e1720";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, 720);
    ctx.lineTo(460, 720);
    ctx.moveTo(740, 720);
    ctx.lineTo(980, 720);
    ctx.stroke();

    ctx.fillStyle = "#1e1720";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText("Academy Director", 340, 705);
    ctx.fillText("Lead Choreographer", 860, 705);

    ctx.font = "14px Arial, sans-serif";
    ctx.fillStyle = "#6b5a63";
    ctx.fillText("RhythmVerse Dance School", 340, 745);
    ctx.fillText("Authorized Signatory", 860, 745);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `rhythmverse-certificate-${certId}.png`;
    a.click();
  };

  return (
    <div className="modal modal-open z-50" role="dialog" aria-modal="true">
      <div className="modal-box max-w-3xl p-0 overflow-hidden printable-document bg-[#fffdfb] text-[#1e1720]">
        <div className="relative p-8 lg:p-12 border-[10px] border-primary/90 m-3 rounded-lg">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate modal"
            className="btn btn-sm btn-ghost btn-circle absolute top-3 right-3 no-print text-gray-700"
          >
            <FaTimes />
          </button>

          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#fdd8d6] text-primary mx-auto">
              <FaAward size={32} />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              RhythmVerse Dance School
            </p>
            <h3 className="font-display text-3xl lg:text-5xl font-bold text-[#1e1720]">
              Certificate of Enrollment
            </h3>
            <p className="italic text-gray-600 font-display text-lg">
              This proudly certifies that
            </p>
            <p className="font-display text-3xl lg:text-4xl font-bold text-primary border-b-2 border-[#fdd8d6] inline-block px-8 pb-2">
              {displayName}
            </p>
            <p className="text-base text-gray-700 pt-2">
              has successfully enrolled in the studio course
            </p>
            <p className="font-display text-2xl lg:text-3xl font-bold text-[#1e1720]">
              {courseName}
            </p>
            <p className="text-xs text-gray-500 pt-2">
              Issued: {dateLabel} &middot; Verification ID: RV-{certId}
            </p>

            <div className="grid grid-cols-2 gap-8 max-w-md mx-auto pt-8 text-xs text-gray-600">
              <div>
                <p className="font-display italic text-lg text-[#1e1720] border-b border-gray-400 pb-1">
                  Academy Director
                </p>
                <p className="mt-1">RhythmVerse Academy</p>
              </div>
              <div>
                <p className="font-display italic text-lg text-[#1e1720] border-b border-gray-400 pb-1">
                  Lead Choreographer
                </p>
                <p className="mt-1">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 pb-5 no-print">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="btn btn-outline btn-sm text-gray-900 border-gray-400 gap-2"
          >
            <FaDownload /> Download PNG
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

export default CertificateModal;
