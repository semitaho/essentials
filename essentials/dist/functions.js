"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
function log(message) {
    console.log(message);
}
function logAndThrow(errorMessage) {
    log(errorMessage);
    throw new Error(errorMessage);
}
function performJob(cb) {
    cb("Job done!");
}
const variable = logAndThrow("kakka");
performJob(log);
let value = add(2, 3);
let userMaxLeena = {
    name: "Max Leena",
    age: 42,
    greet() {
        return "kekkonen";
    },
};
//# sourceMappingURL=functions.js.map