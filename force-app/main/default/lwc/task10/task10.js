class AccountManager {
  constructor() {
    this.accounts = [];
    this.isLoading = false;
    this.error = null;
  }

  loadAccounts() {
    this.isLoading = true;

    return new Promise((resolve) => {
      setTimeout(() => {
        const data = [
          { Id: "1", Name: "A", Industry: "Tech", Revenue: 1000 },
          { Id: "2", Name: "B", Industry: "Finance", Revenue: 2000 },
          { Id: "3", Name: "C", Industry: "Tech", Revenue: 3000 },
          { Id: "4", Name: "D", Industry: "Health", Revenue: 4000 }
        ];

        this.accounts = data;
        this.isLoading = false;

        resolve(data);
      }, 800);
    });
  }

  getByIndustry(industry) {
    return this.accounts.filter(acc => acc.Industry === industry);
  }

  formatForDropdown() {
    return this.accounts.map(acc => ({
      label: acc.Name,
      value: acc.Id
    }));
  }

  addAccount(account) {
    this.accounts = [...this.accounts, account];
  }

  getSummary() {
    return `Total accounts: ${this.accounts.length} | Loading: ${this.isLoading}`;
  }
}