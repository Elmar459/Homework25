async function run() {
  const manager = new AccountManager();

  await manager.loadAccounts();

  console.log(manager.getSummary());

  console.log(manager.getByIndustry("Tech"));

  console.log(manager.formatForDropdown());

  manager.addAccount({
    Id: "5",
    Name: "E",
    Industry: "Tech",
    Revenue: 5000
  });

  console.log(manager.getSummary());
}

run();