const wait = ms => new Promise(
    resolve => setTimeout(resolve, ms)
);
async function run() {
    console.log("start");
    await wait(10);
    console.log("done");
}
run();
