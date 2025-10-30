// Singleton Pattern
class LoanManager {
  constructor() {
    if (LoanManager.instance) return LoanManager.instance;
    this.loans = [];
    LoanManager.instance = this;
  }

  createLoan(user, equipment) {
    // Placeholder logic
  }

  returnLoan(loanId) {
    // Placeholder logic
  }
}
