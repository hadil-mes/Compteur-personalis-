let counter = 0;
function start() {
    const value = document.getElementById("start").value;
    if (value !== "")  
    counter = parseInt(value);
    document.getElementById("counter").textContent = counter;
}
function increase() {
    counter++;
    document.getElementById("counter").textContent = counter;
}
function decrease() {
    counter--;
    document.getElementById("counter").textContent = counter;
}
function reset() {
    counter = 0;
    document.getElementById("counter").textContent = counter;
}
