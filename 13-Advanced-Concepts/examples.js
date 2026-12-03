class Counter{
    #n = 0; next() { return ++this.#n; }
}
const c = new Counter();
console.log(c.next(), c.next());
function* ids() { yield 1; yield 2; }
console.log([...ids()]);
