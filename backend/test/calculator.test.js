
import { add, subtract, multiply, divide } from "../src/calculator.js";

test("Addition", () => {
    expect(add(10, 5)).toBe(15);
});

test("Subtraction", () => {
    expect(subtract(10, 5)).toBe(5);
});

test("Multiplication", () => {
    expect(multiply(10, 5)).toBe(50);
});

test("Division", () => {
    expect(divide(10, 5)).toBe(2);
});

test("Division by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
});