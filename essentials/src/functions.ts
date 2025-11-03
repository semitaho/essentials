function add(a: number, b: number) {
  return a + b;
}

function log(message: string): void {
  console.log(message);
}
function logAndThrow(errorMessage: string): never {
  log(errorMessage);
  throw new Error(errorMessage);
}

function performJob(cb: (m: string) => void) {
  cb("Job done!");
}

const variable = logAndThrow("kakka");

performJob(log);
let value = add(2, 3);

type User = {
  name: string;
  age: number;
  greet: () => string;
};

let userMaxLeena: User = {
  name: "Max Leena",
  age: 42,
  greet() {
    return "kekkonen";
  },
};
