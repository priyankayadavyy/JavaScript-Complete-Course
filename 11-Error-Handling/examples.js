try {
    const n = Number("20");
    if (!Number.isFinite(n)) throw new Error("Invalid number");
    console.log(n);
}
catch (e) {
    console.log(e.message);
}
finally {
    console.log("finished");
}
