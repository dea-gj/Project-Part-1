// Concrete Command
class LoanCommand extends Command {
  constructor(loanManager, user, equipment) {
    super();
    this.loanManager = loanManager;
    this.user = user;
    this.equipment = equipment;
  }

  execute() {
    // Will trigger createLoan later
  }
}
