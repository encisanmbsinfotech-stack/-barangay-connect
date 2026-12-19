/* ========================================
   BARANGAYCONNECT - CONCERN SIMULATION
======================================== */

export const DEMO_CONCERN_REFERENCE =
  "CON-DEMO-007";

/* Create Temporary Concern Preview */

export function createConcernPreview(
  selectedCategory,
  formData
) {
  return {
    id: DEMO_CONCERN_REFERENCE,

    categoryId: selectedCategory.id,

    category: selectedCategory.title,

    title: formData.title.trim(),

    location: formData.location.trim(),

    description: formData.description.trim(),

    additionalInformation:
      formData.additionalInformation.trim(),

    dateSubmitted: "2026-12-20",

    status: "Submitted",

    isSimulation: true,
  };
}