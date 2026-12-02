const user = { profile: { name: "Mina" } };
const { profile: { name } } = user;
console.log(`${name}: ${user.theme?.color ?? "blue"}`);
console.log([...[1, 2], 3]);
