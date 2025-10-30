// Concrete Command
class ReturnCommand extends Command {
  constructor(loanManager, loanId) {
    super();
    this.loanManager = loanManager;
    this.loanId = loanId;
  }

  execute() {
    // Will trigger returnLoan later
  }
}
