const account = {
  name: "Salesforce",
  type: "Technology",
  revenue: 500000
}

// 1) Try to reassign account to a new object. What happens? Add a comment explaining why.
// Because you can't reassign const objects

account = {name: "ABB"}


// 2) Update account.revenue to 750000. Log the result. Is this allowed? Why?
// revenue not const field, you can update it
account.revenue = 750000;
console.log(account.revenue);


// 3) Add a new property account.region = "EMEA". Log the full object.
//  You can add new values to objects
account.region = "EMEA";
console.log(account.region);

// 4) Now write a version using const with a primitive value and try to reassign it. What happens?
// You can't reassign const values
const value = 10;
value = 20;
console.log(value);