import math

def solve_numerical():

    print("---- Numerical Methods Program ----")

    tol = float(input("Enter tolerance (e.g. 0.0001): "))
    x0 = float(input("Enter initial guess: "))

    def f(x):
        return x**3 - x - 2

    def df(x):
        h = 1e-6
        return (f(x + h) - f(x)) / h

    def bisection(guess, tol):
        a = guess - 1
        b = guess + 1
        steps = 0

        while (b - a) / 2 > tol:
            mid = (a + b) / 2
            if f(a) * f(mid) < 0:
                b = mid
            else:
                a = mid
            steps += 1

        return (a + b) / 2, steps

    def false_position(guess, tol):
        a = guess - 1
        b = guess + 1
        steps = 0

        for _ in range(100):
            fa = f(a)
            fb = f(b)
            c = (a * fb - b * fa) / (fb - fa)

            if abs(f(c)) < tol:
                break

            if f(a) * f(c) < 0:
                b = c
            else:
                a = c

            steps += 1

        return c, steps

    def newton_raphson(x, tol):
        steps = 0

        for _ in range(100):
            x_new = x - f(x) / df(x)
            if abs(x_new - x) < tol:
                return x_new, steps
            x = x_new
            steps += 1

        return x, steps

    r1, s1 = bisection(x0, tol)
    r2, s2 = false_position(x0, tol)
    r3, s3 = newton_raphson(x0, tol)

    print("\n---- Results ----")
    print("Method           Root        Steps")
    print("-----------------------------------")
    print(f"Bisection        {r1:.6f}     {s1}")
    print(f"False Position   {r2:.6f}     {s2}")
    print(f"Newton-Raphson   {r3:.6f}     {s3}")

solve_numerical()
