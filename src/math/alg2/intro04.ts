// Algebra 2 Topic 4: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the chapters with units.
import { intros } from "./build";
import { rg } from "./rat04";

export const INTRO04 = intros({
  iv: `
# When one grows, the other one shrinks
Drive twice as fast, and you need half the time. Distance = speed × time stays the same. This is **inverse variation**:
- The product of x and y is always the same number k.
- The equation is y = k/x.
In direct variation, y = kx, it is the quotient that stays the same. There, y grows when x grows.
#example Example 1: Write the equation, then use it
y varies inversely with x. y is 50 when x is 20.
1. Multiply to find k: 20 × 50 = 1,000.
2. Write the equation: y = 1,000/x.
3. Use it. For x = 40, y is 1,000 ÷ 40 = 25.
#example Example 2: Look at a table
x is 10, 20, 40 and 50, and y is 100, 50, 25 and 20. Every product of x and y is 1,000. So this is inverse variation. It is not enough that y falls while x grows: check all products.
#example Example 3: See it
The graph of y = k/x has two parts, called **branches**. They come closer and closer to the axes but never touch them. Here the point (3, 3) is marked, so k is 9. With a negative k, the branches lie in the other two corners.
#example Example 4: Two problems
- At 50 {km/h|mph}, a trip takes 6 hours. The distance is 300 {kilometers|miles}. At 75 {km/h|mph}, it takes 300 ÷ 75 = 4 hours.
- A seesaw is in balance when weight times distance from the middle is the same on both sides. A child of 45 {kilograms|pounds} sits {200 centimeters|80 inches} from the middle. A person of 90 {kilograms|pounds} weighs twice as much. So that person sits at half the distance: {100 centimeters|40 inches}.
#example Example 5: The square of x
y varies inversely with the square of x. Now the product of y and x² stays the same. y is 50 when x is 20.
1. Square x first: 20² = 400.
2. k = 400 × 50 = 20,000.
3. For x = 10, y is 20,000 ÷ 100 = 200. Half of x gives four times y.
#example Example 6: Percents
y varies inversely with x, and x grows by 60%. So x is multiplied by 8/5. To keep the product, y is multiplied by 5/8. That is 62.5% of the old value: y falls by 37.5%, not by 60%.
#example Example 7: The number of machines changes
20 equal machines finish an order in 30 hours. Today, 5 of them stop after 12 hours. How long does the order take?
1. The whole order takes 20 × 30 = 600 hours of one machine.
2. In 12 hours, 20 machines do 240 of them. So 360 are left.
3. Now 15 machines work: 360 ÷ 15 = 24 hours.
4. In all: 12 + 24 = 36 hours.
#watch Watch out
For inverse variation, never use a proportion like y₁/x₁ = y₂/x₂. That is direct variation.
#check Check yourself
Multiply x and y in your answer. Do you get the same k as at the beginning?
#sum Remember
- Inverse variation: x times y is always k, so y = k/x.
- When x is multiplied by a number, y is divided by it.`,
  ar: `
# Fractions with x below the line
A **rational function** is a polynomial divided by a polynomial. Two things are new:
- You cannot divide by 0. So every x that makes the denominator 0 is an **excluded value**. It is not in the domain.
- The graph can have an **asymptote**: a line that it comes closer and closer to. In pictures, it is dashed.
#example Example 1: Excluded values
f(x) = (x − 50)/(x² − 10x − 600)
1. Set the denominator to 0 and factor: (x − 30)(x + 20) = 0.
2. So x cannot be 30 or −20.
The numerator does not matter here: f(50) = 0 is allowed.
#example Example 2: The horizontal asymptote
What happens far away, for very large x? Compare the degrees above and below the line.
- Equal degrees: (50x² + 30)/(20x² − 70x) comes close to 50/20, so the asymptote is y = 5/2. Only the numbers in front of the highest powers count.
- Higher degree below the line: (20x + 50)/(x² + 30) comes close to 0, so the asymptote is y = 0.
- Higher degree above the line: (20x² + 30)/(x + 50) grows without end. There is no horizontal asymptote.
#example Example 3: See it
f(x) = 2/(x + 1) + 1. The denominator is 0 at x = −1: there is the vertical asymptote. For very large x, the fraction comes close to 0, so the horizontal asymptote is y = 1. The marked points show that the 2 is right: f(1) = 2 and f(−3) = 0.
#example Example 4: See a hole
f(x) = ((x − 1)(x + 1))/((x − 1)(x − 2)). Two numbers are excluded, 1 and 2, but they look different.
- The factor (x − 1) is above and below the line, so it cancels. The graph has a **hole** at x = 1.
- The factor (x − 2) stays. It gives the vertical asymptote x = 2.
The height of the hole comes from the simplified rule (x + 1)/(x − 2). For x = 1, it is −2.
#example Example 5: From the rule to the graph
f(x) = (20x + 50)/(x − 10)
1. The vertical asymptote is x = 10.
2. The horizontal asymptote is y = 20.
3. One point shows where the branches lie: f(11) = 270. That is above y = 20, so one branch is on the upper right of the asymptotes and the other one on the lower left.
#example Example 6: Where does it cross the x-axis?
f(x) = (x² − 70x + 1,000)/(x² − 50x + 600) = ((x − 20)(x − 50))/((x − 20)(x − 30)). A fraction is 0 when its numerator is 0. That is so at 20 and 50. But 20 is an excluded value, because there is a hole. So the graph crosses only at x = 50.
#example Example 7: Find the rule
f(x) = (ax + b)/(x + c) has the asymptotes x = 20 and y = 30 and goes through (25, 50). What is f(40)?
1. The denominator is 0 at 20, so it is x − 20.
2. The horizontal asymptote gives a = 30.
3. Put in the point: (750 + b)/5 = 50, so b = −500.
4. f(40) = (1,200 − 500)/20 = 35.
#watch Watch out
Factor before you decide. An excluded value gives a hole when its factor cancels, and a vertical asymptote when it stays.
#check Check yourself
Put a number close to your vertical asymptote into the rule. Is the result very large, or far below 0?
#sum Remember
- Vertical asymptotes and holes: the denominator is 0.
- The horizontal asymptote: compare the degrees.`,
  sr: `
# Only factors cancel
60/140 is 3/7, because 60 = 20 × 3 and 140 = 20 × 7. The common factor 20 cancels. A **rational expression** is a fraction of polynomials, and it works in the same way:
1. Factor the numerator and the denominator completely.
2. Cancel every factor that stands above and below the line.
#example Example 1: Two quadratics
(x² − 50x + 600)/(x² − 400) = ((x − 20)(x − 30))/((x − 20)(x + 20)) = (x − 30)/(x + 20)
#example Example 2: Common factors with x
(60x³ + 1,200x²)/(90x²)
1. Take out the common factor: 60x³ + 1,200x² = 60x²(x + 20).
2. Cancel 30 and x²: (2(x + 20))/3.
#example Example 3: Opposite factors
(900 − x²)/(x² − 50x + 600). The numerator begins with a number, so take out −1 first: 900 − x² = −(x² − 900) = −(x − 30)(x + 30).
The denominator is (x − 20)(x − 30). So the result is −(x + 30)/(x − 20). Opposite factors such as 30 − x and x − 30 cancel, too, but they leave the factor −1.
#example Example 4: Cubes
(x³ − 1,000)/(x² − 100) = ((x − 10)(x² + 10x + 100))/((x − 10)(x + 10)) = (x² + 10x + 100)/(x + 10). The second factor of the cubes cannot be factored again.
#example Example 5: Numbers in front of x²
(3x² − 50x − 800)/(2x² − 15x − 350) = ((3x − 80)(x + 10))/((2x − 35)(x + 10)) = (3x − 80)/(2x − 35)
#example Example 6: The excluded values stay
In Example 1, x cannot be 20 or −20. The simplified (x − 30)/(x + 20) has a value at x = 20, but the first expression has none. So write the excluded values of the first expression next to the result: (x − 30)/(x + 20), x ≠ −20 and x ≠ 20.
#example Example 7: A missing number
For one number k, (x³ + kx² + 200x − 5,000)/(x − 10) can be simplified to a polynomial. Which one?
1. The factor (x − 10) must cancel. By the factor theorem, the numerator is 0 at x = 10.
2. 1,000 + 100k + 2,000 − 5,000 = 0, so k = 20.
3. Divide x³ + 20x² + 200x − 5,000 by x − 10: the result is x² + 30x + 500.
#watch Watch out
In (x² + 50)/(x² + 70), nothing cancels. x² is a term here, a part of a sum. Only factors of the whole numerator and of the whole denominator cancel.
#check Check yourself
Put the same number for x into the first expression and into your result. Both values must be equal.
#sum Remember
- First factor, then cancel.
- Find the excluded values before you cancel.`,
  md: `
# The same rules as for numbers
- Multiply: numerator times numerator, denominator times denominator.
- Divide: multiply by the second fraction turned upside down, its **reciprocal**.
Do not multiply out. Factor everything first, and cancel across the fractions. Then little is left to multiply.
#example Example 1: Multiply
(x − 20)/(x + 30) × (5x + 150)/(x − 40)
1. Factor: 5x + 150 = 5(x + 30).
2. (x + 30) is below the line in the first fraction and above it in the second one. It cancels.
3. The result is (5(x − 20))/(x − 40).
#example Example 2: Divide
(40x²)/(x − 20) ÷ (30x)/(7x − 140)
1. Turn the second fraction upside down: (40x²)/(x − 20) × (7(x − 20))/(30x).
2. Cancel (x − 20), 10 and x: 28x/3.
#example Example 3: Four polynomials to factor
(x² − 400)/(x² + 30x) × (x² − 900)/(x² − 20x) = ((x − 20)(x + 20))/(x(x + 30)) × ((x − 30)(x + 30))/(x(x − 20))
Cancel (x − 20) and (x + 30): ((x + 20)(x − 30))/x².
#example Example 4: Opposite factors
(x² − 900)/(x − 50) ÷ (120 − 4x)/(x + 20)
1. 120 − 4x = −4(x − 30).
2. Turn it upside down: ((x − 30)(x + 30))/(x − 50) × (x + 20)/(−4(x − 30)).
3. The factor −4 stays below the line: −((x + 30)(x + 20))/(4(x − 50)).
#example Example 5: Three fractions
(x² − 400)/(x − 50) × (3x − 150)/(x + 20) ÷ (x − 20)/(x + 40)
1. Work from left to right. The first product is 3(x − 20).
2. Only the last fraction is turned: 3(x − 20) × (x + 40)/(x − 20) = 3(x + 40).
#example Example 6: Excluded values of a quotient
(x − 20)/(x − 30) ÷ (x − 40)/(x − 50). Three numbers are excluded:
- 30 and 50, because there a denominator is 0.
- 40, because there the second fraction is 0, and you cannot divide by 0.
At x = 20, the first fraction is 0. That is allowed.
#example Example 7: Go back to the beginning
You divide an expression by (x − 20)/(x − 30). Then you multiply by (x + 40)/(x − 50) and get (x + 40)/(x + 10). Which expression was it?
1. Go back, the last step first. Divide by (x + 40)/(x − 50): (x + 40)/(x + 10) × (x − 50)/(x + 40) = (x − 50)/(x + 10).
2. Then multiply by (x − 20)/(x − 30): ((x − 50)(x − 20))/((x + 10)(x − 30)).
#watch Watch out
Turn only the fraction after the sign ÷, never the one before it.
#check Check yourself
Put in an easy number for x, such as 0 or 1. Are both sides equal?
#sum Remember
- Factor, turn what you divide by, cancel, and multiply at the end.
- In a quotient, the second fraction must not be 0.`,
  ad: `
# A common denominator
You can add fractions only when their denominators are equal. Then add the numerators, and the denominator stays. This is true for polynomials, too. If the denominators are different, make them equal first. The **least common denominator** has every factor as often as it stands in one of the denominators at most.
#example Example 1: Equal denominators
(50x + 20)/(x − 30) − (20x − 40)/(x − 30)
1. Put the second numerator in parentheses: 50x + 20 − (20x − 40).
2. The minus sign changes both signs: 50x + 20 − 20x + 40 = 30x + 60.
3. The result is (30(x + 2))/(x − 30).
#example Example 2: One term below the line
7/(20x) + 3/(50x²). The least common denominator is 100x². Multiply the first fraction by 5x above and below the line, and the second one by 2: (35x + 6)/(100x²).
#example Example 3: Different factors
20/(x − 30) + 10/(x + 50)
1. The common denominator is (x − 30)(x + 50).
2. Each numerator gets the factor that its denominator lacks: 20(x + 50) + 10(x − 30) = 30x + 700.
3. The result is (10(3x + 70))/((x − 30)(x + 50)).
#example Example 4: The least common denominator
The denominators are x² − 400 and x² − 40x + 400. Factor them: (x − 20)(x + 20) and (x − 20)². The factor (x − 20) stands twice in the second one. So the least common denominator is (x − 20)²(x + 20).
#example Example 5: Factor first
30/(x² − 10x − 200) − 20/(x² − 20x)
1. The denominators are (x − 20)(x + 10) and x(x − 20). The common one is x(x − 20)(x + 10).
2. The numerator is 30x − 20(x + 10) = 10x − 200 = 10(x − 20).
3. Now (x − 20) cancels: 10/(x(x + 10)).
#example Example 6: Fractions inside a fraction
Multiply above and below the long line by the common denominator of all the small fractions.
- (1 − 50/x + 600/x²)/(1 − 400/x²): multiply by x². You get (x² − 50x + 600)/(x² − 400) = (x − 30)/(x + 20).
- (1/x + 1/20)/(1/x² − 1/400): multiply by 400x². You get (400x + 20x²)/(400 − x²) = (20x(20 + x))/((20 − x)(20 + x)). Cancel, and take out −1 below the line: −20x/(x − 20).
#example Example 7: One fraction becomes two
(50x + 100)/(x² + 10x − 200) = A/(x − 10) + B/(x + 20). What are A and B?
1. Write the right side with the common denominator. Its numerator is A(x + 20) + B(x − 10), and this must be 50x + 100 for every x.
2. Put in x = 10, and B is gone: 600 = 30A, so A = 20.
3. Put in x = −20, and A is gone: −900 = −30B, so B = 30.
#watch Watch out
A minus sign before a fraction belongs to its whole numerator. Write parentheses.
#check Check yourself
Put in a number for x. Do your result and the first expression have the same value?
#sum Remember
- Factor the denominators, then take every factor as often as needed.
- At the end, look if something cancels.`,
  rq: `
# Get rid of the fractions
A **rational equation** has x below a fraction line. Three steps solve it:
1. Multiply both sides by the common denominator. All fractions are gone.
2. Solve the equation that is left.
3. Check: a number that makes a denominator 0 is never a solution. It is a **false solution**.
#example Example 1: One fraction on each side
50/(x − 20) = 30/(x − 40)
1. Multiply by both denominators: 50(x − 40) = 30(x − 20).
2. 50x − 2,000 = 30x − 600, so 20x = 1,400 and x = 70.
3. At x = 70, no denominator is 0.
#example Example 2: Add first
20/x − 30/(7x) = 11/14. The left side is 140/(7x) − 30/(7x) = 110/(7x). So 110 × 14 = 77x, and x = 20.
#example Example 3: A false solution
(x² + 10x)/(x − 20) = 600/(x − 20)
1. Multiply by (x − 20): x² + 10x = 600.
2. (x − 20)(x + 30) = 0 gives 20 and −30.
3. At x = 20, both denominators are 0. So only −30 is a solution.
It can also happen that no solution is left. (20x)/(x − 30) + 10 = 600/(x − 30) gives only x = 30, and there the denominators are 0.
#example Example 4: Work together
One pump fills a pool in 30 hours, another one in 45 hours. How long do both need together? Add what they do in one hour: 1/30 + 1/45 = 5/90 = 1/18. So together they need 18 hours. If you know the time for both and for one pump, subtract in the same way.
#example Example 5: It becomes quadratic
60/x − 40/(x + 10) = 1
1. Multiply by x(x + 10): 60(x + 10) − 40x = x(x + 10).
2. Bring everything to one side: x² − 10x − 600 = 0.
3. (x − 30)(x + 20) = 0, so x is 30 or −20. No denominator is 0 there. Both are solutions.
#example Example 6: The same time
One train travels 450 {kilometers|miles} in the same time in which another one travels 350 {kilometers|miles}. It is 20 {km/h|mph} faster. Time is distance divided by speed. With x for the slower speed, 450/(x + 20) = 350/x.
So 450x = 350x + 7,000, and x = 70. The speeds are 70 {km/h|mph} and 90 {km/h|mph}.
#example Example 7: Up the river and back
A boat goes 60 {kilometers|miles} up a river and the same way back. That takes 5 hours in all. The current has a speed of 5 {km/h|mph}. How fast is the boat in still water?
1. Up the river, the boat has the speed x − 5. Down the river, it has x + 5.
2. 60/(x − 5) + 60/(x + 5) = 5.
3. Multiply by both denominators: 60(x + 5) + 60(x − 5) = 5(x² − 25), so 120x = 5x² − 125.
4. Divide by 5: x² − 24x − 25 = 0, that is (x − 25)(x + 1) = 0.
5. A speed is positive, so it is 25 {km/h|mph}. The times are 3 hours and 2 hours.
#watch Watch out
The mean of two times or two speeds is not the answer. Write one fraction for each part.
#check Check yourself
Put your solution into the first equation, the one with the fractions.
#sum Remember
- Multiply by the common denominator.
- Leave out every number that makes a denominator 0.`,
  e1: `
# Put a number in for x
To **evaluate** an expression means to find its value for a given x. Work out the numerator and the denominator alone, as if each stood in parentheses. Divide at the end.
#example Example 1: A negative number
(2x² − 50)/(x + 30) for x = −20
1. Write parentheses around the negative number: (−20)² = 400.
2. The numerator is 800 − 50 = 750. Only x is squared, not the 2.
3. The denominator is −20 + 30 = 10.
4. The value is 75.
#example Example 2: The value 0, and no value
(20x − 50)/(30x + 40)
- The value is 0 when the numerator is 0: 20x = 50, so x = 5/2.
- There is no value when the denominator is 0: 30x = −40, so x = −4/3.
#example Example 3: Put in a fraction
(30x + 20)/(20x² + 10) for x = −1/2
1. The numerator is −15 + 20 = 5.
2. Square the whole fraction: (−1/2)² = 1/4. The denominator is 5 + 10 = 15.
3. The value is 5/15 = 1/3.
#example Example 4: Two fractions
x/(x + 10) − 30/(x − 20) for x = −40. The first fraction is (−40)/(−30) = 4/3. The second one is 30/(−60) = −1/2. So the value is 4/3 + 1/2 = 11/6.
#example Example 5: Simplify first
(x² − 900)/(x² − 10x − 600) for x = 380. Large squares take long. But the expression is ((x − 30)(x + 30))/((x − 30)(x + 20)) = (x + 30)/(x + 20). So the value is 410/400 = 41/40.
#example Example 6: Put the result in again
(20x − 60)/(x − 10) for x = 24 is 420/14 = 30. Now put in x = 30: 540/20 = 27.
#example Example 7: A missing number
For x = 10, the value of (kx + 20)/(x² − 50) is 2. What is the value for x = 20?
1. For x = 10, the denominator is 50. The value is 2, so the numerator is 100.
2. 10k + 20 = 100, so k = 8.
3. For x = 20, the numerator is 180 and the denominator is 350. The value is 180/350 = 18/35.
#watch Watch out
Without parentheses, signs get lost: −20² is −400, but (−20)² is 400.
#check Check yourself
Is the sign right? Equal signs above and below the line give a positive value.
#sum Remember
- The numerator is 0: the value is 0.
- The denominator is 0: there is no value.`,
  e2: `
# More letters, the same way
An expression can have two or three letters. Put in the number for each of them, always in parentheses when it is negative. Often it pays to change the expression first.
#example Example 1: Two letters
(20x + 30y)/(x − y) for x = −4 and y = 6
1. The numerator is −80 + 180 = 100.
2. The denominator is −4 − 6 = −10.
3. The value is −10.
#example Example 2: A sum of fractions
20/x + 30/y for x = −50 and y = 40. That is −2/5 + 3/4. With the denominator 20: −8/20 + 15/20 = 7/20.
#example Example 3: Fractions inside a fraction
(1/x − 1/y)/(1/x + 1/y) for x = 20 and y = 50. Multiply above and below the long line by xy: 1/x becomes y, and 1/y becomes x. You get (y − x)/(y + x) = 30/70 = 3/7.
#example Example 4: Simplify first
(x² − y²)/(x² + 2xy + y²) for x = 640 and y = 360
1. Factor: ((x + y)(x − y))/(x + y)² = (x − y)/(x + y).
2. Now it is easy: 280/1,000 = 7/25.
#example Example 5: Three letters
- 1/(1/a + 1/b − 1/c) for a = 20, b = 30 and c = 60. Below the line stands 3/60 + 2/60 − 1/60 = 4/60 = 1/15. So the value is 15.
- (a/b − c)/(a − b/c) for a = 30, b = 20 and c = 10. The numerator is 3/2 − 10 = −17/2, and the denominator is 30 − 2 = 28. The value is −17/56.
#example Example 6: Only the ratio is known
x/y = 11/10. What is (2x + 3y)/(x − y)? Divide every term by y. So x becomes 11/10, and y becomes 1. The numerator is 22/10 + 3 = 52/10, and the denominator is 1/10. The value is 52.
#example Example 7: Only the sum and the product are known
x + y = 20 and xy = 30. What is x/y + y/x?
1. With the common denominator, it is (x² + y²)/(xy).
2. (x + y)² = x² + 2xy + y². So x² + y² = 400 − 60 = 340.
3. The value is 340/30 = 34/3.
In the same way, 1/x² + 1/y² = (x² + y²)/(x²y²) = 340/900 = 17/45.
#watch Watch out
1 divided by a sum is not the sum of the single quotients: 1/(1/20 + 1/30) is 12, not 50.
#check Check yourself
Did you put each number in for the right letter, and every minus sign, too?
#sum Remember
- Look first: can you factor, cancel or multiply by a common denominator?
- Then put in the numbers.`,
}, {
  iv: { "Example 3: See it": rg((x) => 9 / x, [0], undefined, { pts: [[3, 3], [-3, -3]] }) },
  ar: {
    "Example 3: See it": rg((x) => 2 / (x + 1) + 1, [-1], 1, { pts: [[1, 2], [-3, 0]] }),
    "Example 4: See a hole": rg((x) => (x + 1) / (x - 2), [2], 1, { pts: [[-1, 0]], opn: [[1, -2]] }),
  },
});
