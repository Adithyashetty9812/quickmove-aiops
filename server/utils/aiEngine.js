function calculateProgress(relocation) {
  let completed = 0;

  if (relocation.apartmentStatus === "Confirmed") completed++;
  if (relocation.moverStatus === "Booked") completed++;
  if (relocation.utilityStatus === "Completed") completed++;
  if (relocation.documentationStatus === "Completed") completed++;

  return Math.round((completed / 4) * 100);
}

function calculateRisk(relocation) {

  // Highest Risk
  if (
    relocation.apartmentStatus === "Pending" ||
    relocation.moverStatus === "Pending"
  ) {
    return "High";
  }

  // Medium Risk
  if (
    relocation.utilityStatus === "Pending" ||
    relocation.documentationStatus === "Pending"
  ) {
    return "Medium";
  }

  return "Low";
}

function generateRecommendation(relocation) {

  if (relocation.apartmentStatus === "Pending") {
    return "Confirm apartment before proceeding.";
  }

  if (relocation.moverStatus === "Pending") {
    return "Book movers immediately.";
  }

  if (relocation.utilityStatus === "Pending") {
    return "Schedule utility installation.";
  }

  if (relocation.documentationStatus === "Pending") {
    return "Complete address change documentation.";
  }

  return "Relocation is on track.";
}

module.exports = {
  calculateProgress,
  calculateRisk,
  generateRecommendation,
};