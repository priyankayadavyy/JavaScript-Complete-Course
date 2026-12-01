const user = { name: "Ravi", greet() { return `Hi ${this.name}`; } };
const { name } = user; console.log(user.greet(), name);
