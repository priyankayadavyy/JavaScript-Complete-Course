function make() {
    let n = 0;
    return () => ++n;
}
const next = make();
console.log( next(), next());
