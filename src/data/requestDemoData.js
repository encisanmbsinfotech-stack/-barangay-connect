/* ========================================
   BARANGAYCONNECT - SIMULATED REQUEST
   Academic UI demonstration only.
======================================== */

export const DEMO_REQUEST_REFERENCE = "REQ-DEMO-009";

export function createRequestPreview(
  selectedDocument,
  formData,
  formattedTotalFee
) {
  const requestPurpose =
    formData.purpose === "Other"
      ? formData.otherPurpose.trim()
      : formData.purpose;

  return {
    id: DEMO_REQUEST_REFERENCE,

    documentId: selectedDocument.id,

    document: selectedDocument.title,

    category: selectedDocument.category,

    purpose: requestPurpose,

    copies: Number(formData.copies),

    additionalInformation:
      formData.additionalInformation.trim(),

    feePerCopy: selectedDocument.fee,

    estimatedFee: formattedTotalFee,

    processingTime: selectedDocument.processingTime,

    dateRequested: "2026-12-19",

    status: "Pending Review",

    isSimulation: true,
  };
}