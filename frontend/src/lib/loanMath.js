export function computeMonthlyPayment(principal, months, monthlyRate) {
  if (principal <= 0 || months <= 0 || monthlyRate < 0) return 0
  return ((principal * monthlyRate * months) + principal) / months
}
