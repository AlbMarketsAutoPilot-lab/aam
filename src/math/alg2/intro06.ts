// Algebra 2 Topic 6: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the chapters with units.
import { intros } from "./build";
import { curve, ef, lf } from "./log06";

export const INTRO06 = intros({
  mg: `
# Reading an exponential graph
In f(x) = a × b^(x − h) + k, every number has its own job:
- b is the **base**. For b greater than 1, the power grows. For b between 0 and 1, it gets smaller and smaller.
- a stretches the graph. A negative a turns it over, so it lies below its asymptote.
- h moves the graph to the right, and k moves it up.
The power comes as close to 0 as you like, but it never reaches 0. So the graph comes close to the dashed line y = k. This line is the **asymptote**.
#example Example 1: See it
This graph shows f(x) = 2^(x) − 3. The dashed line is y = −3, and the points (1, −1) and (2, 1) lie on the graph.
#example Example 2: Domain and range
f(x) = −5 × 8^(x) + 20
1. You can put in any x. So the domain is (−∞, ∞).
2. The power is positive, and −5 turns it over. So f(x) is always below 20, and the range is (−∞, 20).
#example Example 3: From the graph to the rule
A graph has the asymptote y = 30, and it goes through (0, 31) and (1, 37).
1. The dashed line gives + 30 at the end.
2. Take away 30 from the y-values: 1 and 7 are left.
3. One step multiplies by 7. So the rule is f(x) = 7^(x) + 30.
#example Example 4: Does it rise or fall?
f(x) = −(1/9)^(x) alone: the base 1/9 makes the power fall, but the minus sign turns the graph over. So f rises.
#example Example 5: A move to the side
For a move of 20 to the right, write x − 20 for x. For a move of 20 to the left, write x + 20.
#example Example 6: A reflection
Over the x-axis, all values change their sign: 8^(x) becomes −8^(x). Over the y-axis, x changes its sign: 8^(x) becomes 8^(−x).
#example Example 7: Two points that are two steps apart
f(x) = a × b^(x) + c has the asymptote y = 50. f(1) = 70 and f(3) = 2,050. What is f(2)?
1. Take away 50: 20 and 2,000 are left.
2. Two steps multiply by 100, so one step multiplies by 10.
3. The next value is 200, and with 50 it is 250.
#watch Watch out
Do not read the factor from the y-values themselves. First take away the number of the asymptote.
#check Check yourself
Put the marked points into your rule. Does the rule give their y-values?
#sum Remember
- The number at the end gives the asymptote.
- The sign in front tells if the graph lies above or below it.
- Each step to the right multiplies the distance to the asymptote by the base.`,
  gd: `
# Growth and decay with any length of time
In many stories, something changes by the same factor, but not every year or every hour. For example, it doubles every 40 days. Then the exponent counts how many times this happens:
amount = start × factor^(time/length of one period)
After 40 days, the exponent is 1. After 20 days, it is 1/2, and the exponent 1/2 is a square root.
#example Example 1: A whole number of periods
A colony of 700 cells doubles every 40 minutes. How many cells are there after 120 minutes?
Three periods pass. So multiply by 2 three times: there are 5,600 cells.
#example Example 2: A part of a period
A plant covers {300 square meters|700 square feet} of a lake. Every 30 days, this becomes 25 times as much. What about after 15 days?
15 days are half a period. The factor is √25, or 5. So it covers {1,500 square meters|3,500 square feet}.
#example Example 3: The function
An amount of 800 becomes three times as much every 20 years. After t years, it is 800 × 3^(t/20). Put in t = 20: the exponent is 1. That is right.
#example Example 4: The half-life
In the half-life, half of a substance breaks down. 960 grams become 60 grams in 80 years. 960 is 16 times 60, and 16 is a product of four factors 2. So the half-life fits four times into 80 years. It is 20 years.
#example Example 5: The percent for one year
In two years, a number grows by the factor 1.69. For one year, take the square root: 1.3. That is 30 percent more each year.
#example Example 6: Another length of time
f(t) = 90 × 1.5^(2t). In one year, the factor is used two times, and 1.5 squared is 2.25. So that is 125 percent more each year.
#example Example 7: Three times
A pool loses the same percent of its water every day. After 3 days, there are {72,900 liters|3,430 gallons}. After 9 days, there are {44,100 liters|1,750 gallons}. And after 12 days?
1. From day 3 to day 9, the factor is {49/81|25/49}.
2. From day 9 to day 12, only half of this time passes. So take the square root: {7/9|5/7}.
3. Multiply {44,100 by 7/9. There are 34,300 liters|1,750 by 5/7. There are 1,250 gallons}.
#watch Watch out
Equal percents do not add up. In two years, 30 percent more each year is not 60 percent, but 69 percent.
#check Check yourself
Put the length of one period into your function. Is the factor used exactly once?
#sum Remember
- The exponent is the time divided by the length of one period.
- Half a period: take the square root of the factor.
- To get the factor of one year from n years, take the nth root.`,
  ci: `
# When interest is added many times
A bank pays 24% a year, but it adds the interest every month. Then it does not add 24% twelve times. Each month, it adds only one twelfth of it, and that is 2%. But in the next month, this interest earns interest, too.
A = P(1 + r/n)^(nt)
- P is the money at the beginning, and A is the amount after t years.
- r is the yearly rate as a decimal, and n tells how often interest is added in a year.
#example Example 1: Write the expression
$70,000 at 7%, every week, for 20 years: n is 52, and the exponent is 52 × 20 = 1,040. So the amount is 70,000(1 + 0.07/52)¹⁰⁴⁰.
#example Example 2: The factor is given
(1 + 0.24/12)³⁶ is about 2.04. So $70,000 at 24%, every month, becomes about $142,800 in 3 years.
#example Example 3: Go back to the beginning
An account pays 40% a year, twice a year. After one year, there are $86,400. How much was it at the beginning?
1. Each time, 20% are added. The factor is 1.2, and it is used two times: 1.44.
2. Divide: 86,400 by 1.44 is 60,000. So it was $60,000.
#example Example 4: The same rate once a year
The factor for one year at 24%, every month, is about 1.268. So the account brings as much as 26.8%, added once a year.
#example Example 5: Compare two banks
With the same yearly rate, more times of interest bring more money. But the difference is often small.
#example Example 6: Count the years
P × 1.005²⁴⁰ with interest every month: the exponent counts months. 240 months are 20 years.
#example Example 7: Find the yearly rate
$90,000 becomes $108,900 in one year, and the interest is added twice.
1. The factor for the year is 108,900/90,000, and that is 1.21.
2. It comes from two equal factors. Take the square root: 1.1.
3. So 10% are added each time. The yearly rate is two times as much, and that is 20%.
#watch Watch out
Divide the rate by n, and multiply the years by n. If you do only one of the two, the amount is far too large or too small.
#check Check yourself
Work out simple interest in your head. The amount with compound interest must be a little more.
#sum Remember
- Each time, r/n of the amount is added.
- It happens n × t times.
- To go back, divide by the whole factor.`,
  cc: `
# Interest in every moment
Interest can be added every month, every day, or every hour. What happens if it is added all the time, without a break? Then it is called **continuous** interest. The amount does not grow without end. A special number appears: e ≈ 2.71828. It is a number like π: its decimals never end and never repeat.
A = Pe^(rt)
P is the money at the beginning, r is the yearly rate as a decimal, and t is the number of years.
#example Example 1: Write the expression
$80,000 at 15% for 20 years: the exponent is 0.15 × 20, and that is 3. So the amount is 80,000e³.
#example Example 2: The power is given
e^(0.6) is about 1.822. So $50,000 at 30% becomes about $91,100 in 2 years.
#example Example 3: Go back to the beginning
In some years, an account must have $99,000, and the power of e is about 1.65. How much is needed today?
Divide: 99,000 by 1.65 is 60,000. So $60,000 is enough.
#example Example 4: How much more?
At 30% for one year, e^(0.3) is about 1.34986. With interest once a year, the factor is 1.3. So continuous interest brings about 5 cents more for each dollar.
#example Example 5: Read the years from the exponent
An amount is 70,000e^(1.8), and the rate is 15%. The exponent is rate times years. So divide 1.8 by 0.15: it takes 12 years.
#example Example 6: The same factor again
In 25 years, some money becomes 11 times as much. In the next 25 years, this happens again. So after 50 years, it is 121 times as much.
#example Example 7: Two amounts are known
After 10 years, there are $70,000. After 30 years, there are $77,000. What about after 50 years?
1. From 10 to 30 years, the factor is 1.1.
2. From 30 to 50 years, the same time passes. So the factor is 1.1 again.
3. The amount is $84,700.
You need neither the rate nor the money at the beginning.
#watch Watch out
Write the rate as a decimal: 15% is 0.15, and not 15. An exponent like e³⁰⁰ would be more money than there is in the world.
#check Check yourself
Continuous interest must be a little more than interest once a year, and never less.
#sum Remember
- A = Pe^(rt), and e is about 2.718.
- The exponent is rate × time.
- Equal times have equal factors.`,
  l1: `
# A logarithm is an exponent
20 to which power is 8,000? The answer is 3, because 20³ = 8,000. This question has its own sign:
log₂₀ 8,000 = 3
Read it like this: "the **logarithm** of 8,000 with the base 20 is 3." The small number is the base of the power. The logarithm itself is the exponent.
So these two lines say the same:
- Exponential form: 20³ = 8,000
- Logarithmic form: log₂₀ 8,000 = 3
#example Example 1: From the power to the logarithm
30² = 900
1. The base is 30. Write it small: log₃₀.
2. The value of the power is 900. It stands behind the sign: log₃₀ 900.
3. The exponent stands alone on the other side: log₃₀ 900 = 2.
#example Example 2: Back to the power
log₄₀ 64,000 = 3 says: 40³ = 64,000.
#example Example 3: A negative exponent
20⁻² = 1/400, so log₂₀(1/400) = −2. The number inside can be a fraction, and the logarithm can be negative.
#example Example 4: A fraction as the exponent
400^(1/2) = 20, because √400 = 20. So log₄₀₀ 20 = 1/2.
#example Example 5: A fraction as the base
log_(1/20) 400 = −2, because a negative exponent turns 1/20 upside down.
#example Example 6: Find a number inside
log₃₀(x + 100) = 2
1. In exponential form: x + 100 is 30 squared, and that is 900.
2. So x is 800.
#example Example 7: A logarithm inside of a logarithm
log₃₀(log₂₀ x) = 0
1. Begin outside: 30⁰ is 1. So the inside part, log₂₀ x, must be 1.
2. In exponential form, x is 20 to the first power, and that is 20.
#watch Watch out
Do not mix up the three numbers. The base stays the base: it is the small number in both forms.
#check Check yourself
Say it as a question: which exponent of the base gives the number inside? The answer must be the logarithm.
#sum Remember
- log_b a = c says the same as b^(c) = a.
- The logarithm is the exponent.
- To find a number inside of a logarithm, write the power.`,
  l2: `
# Logarithms with letters, and the sign log
The two forms work in the same way for every base. The base can be a letter, a root or a fraction. It only has to be positive, and it cannot be 1.
b^(y) = a and log_b a = y say the same.
One base is so common that nobody writes it: the base 10. So log 100,000 means log₁₀ 100,000, and this is 5. It is the **common logarithm**.
#example Example 1: Letters
p^(q) = r. The base is p, and the exponent is q. So log_p r = q.
#example Example 2: The base 10
log 1,000,000 = 6, because a million has six zeros. And log 0.00001 = −5.
#example Example 3: Find the base
log_b 8,000 = 3
1. In exponential form: b³ = 8,000.
2. Take the cube root: b = 20.
#example Example 4: The logarithm is a fraction
log_b 30 = 1/2
1. In exponential form: b^(1/2) = 30.
2. The exponent 1/2 is a square root. So square both sides: b = 900.
#example Example 5: A root as the base
What is log_(√20) 400?
1. Two factors √20 make 20.
2. 400 is 20 × 20. So you need four factors √20, and the logarithm is 4.
#example Example 6: Solve for a letter in the exponent
v = c^(w) − 50
1. Add 50 first: c^(w) = v + 50. The power stands alone now.
2. In logarithmic form: w = log_c(v + 50).
#example Example 7: Use one logarithm for another one
log_b 400 = 2/3. What is log_b 20?
1. In exponential form: b^(2/3) = 400.
2. Take both sides to the power 3/2. √400 = 20, and 20³ = 8,000. So b is 8,000.
3. Which exponent of 8,000 gives 20? It is the cube root. So the logarithm is 1/3.
#watch Watch out
The sign log without a small number has the base 10, and not the base 1 or 0.
#check Check yourself
Write your logarithm as a power again. Do you come back to the line in the question?
#sum Remember
- log a means log₁₀ a.
- To find the base, write the power. Then take a root, or the power with the exponent upside down.
- Before you write a logarithm, the power must stand alone.`,
  el: `
# Find the exponent
To work out a logarithm, ask one question: **which exponent** of the base gives the number inside?
Some values are always the same, for every base:
- The logarithm of 1 is 0, because b⁰ = 1.
- The logarithm of the base itself is 1, because b¹ = b.
- Numbers between 0 and 1 have a negative logarithm, if the base is greater than 1.
- Zero and negative numbers have no logarithm, because a power of a positive base is always positive.
#example Example 1: A whole number
log₂₀ 160,000. Multiply 20 until you get there: 400, 8,000, 160,000. That is the fourth power. So the value is 4.
#example Example 2: A fraction inside
log₃₀(1/900). 900 is 30 squared, and 1/900 needs the negative exponent. So the value is −2.
#example Example 3: A common base
log₄₀₀ 8,000
1. Both numbers are powers of 20: 400 is the second power, and 8,000 is the third one.
2. Divide the exponents: the value is 3/2.
Check: √400 is 20, and 20³ is 8,000.
#example Example 4: More than one logarithm
30 log₂₀ 400 + 40 log₃₀ 30
First work out both logarithms: they are 2 and 1. Then multiply and add: 60 + 40 is 100.
#example Example 5: Between two whole numbers
log₂₀ 1,000 is no whole number. 400 is less than 1,000, and 8,000 is more. So the value lies between 2 and 3.
#example Example 6: No value
log₂₀(−20) does not exist. No exponent of 20 gives a negative number: 20⁻¹ is 1/20, and that is still positive.
#example Example 7: Change the base
log₉₀₀ x = 3/2. What is log_(1/30) x?
1. First find x. √900 is 30, and the third power of 30 is 27,000.
2. Now ask for the exponent of 1/30. The third power of 30 is 27,000, and the base is upside down. So the value is −3.
#watch Watch out
Do not divide the numbers. log₂₀ 400 is not 400 ÷ 20. It is the number of factors 20.
#check Check yourself
Take the base to the power of your answer. Do you get the number inside?
#sum Remember
- Ask: which exponent of the base gives this number?
- For two numbers with a common base, divide the exponents.
- Zero and negative numbers have no logarithm.`,
  nf: `
# The logarithm with the base e
You know the number e ≈ 2.718 from continuous interest. The logarithm with this base is the **natural logarithm**. It has its own short sign: ln.
ln x means the same as a logarithm with the base e. So these two lines say the same:
- Exponential form: e^(y) = x
- Logarithmic form: ln x = y
#example Example 1: From the power to ln
e²⁰ = w. The exponent is 20, and it stands alone: ln w = 20.
#example Example 2: Back to the power
ln c = −30 says: e⁻³⁰ = c.
#example Example 3: Find x
ln x = 40. Write the power: x = e⁴⁰. This is the exact answer. Nobody needs the long decimal number.
#example Example 4: x in the exponent
e^(20x + 30) = 90
1. In logarithmic form: 20x + 30 = ln 90.
2. Subtract 30, and then divide by 20: x = (ln 90 − 30)/20.
#example Example 5: A number in front
50e^(20t) = 4,500
1. The power must stand alone. Divide by 50: e^(20t) = 90.
2. In logarithmic form: 20t = ln 90.
3. Divide by 20: t = (ln 90)/20.
#example Example 6: x inside of ln
ln(30x + 20) = 50
1. Write the power: 30x + 20 = e⁵⁰.
2. Subtract 20, and then divide by 30: x = (e⁵⁰ − 20)/30.
#example Example 7: Two logarithms are known
ln a = 20 and ln b = 30. What is ln(a⁴b)?
1. Write both letters as powers: a is e²⁰, and b is e³⁰.
2. Use the laws of exponents. a⁴ has the exponent 80. In the product with b, the exponents are added: 110.
3. So a⁴b is e¹¹⁰, and its natural logarithm is the exponent 110.
#watch Watch out
ln and log are not the same. ln has the base e, and log has the base 10.
#check Check yourself
Write your answer back as a power of e. Does it fit the question?
#sum Remember
- ln x = y says the same as e^(y) = x.
- First leave the power or the logarithm alone. Then change the form.
- An answer like (ln 90)/20 is exact and finished.`,
  nl: `
# ln and e undo each other
The natural logarithm asks for the exponent of e. So two things are easy:
- ln(e^(x)) = x. The exponent of e is written in the question.
- e^(ln x) = x, for every positive x. Here ln x is exactly the exponent that gives x.
One of them is the way there, and the other one is the way back.
#example Example 1: An exponent of e
ln(e²⁰) is 20. The exponent stands there already.
#example Example 2: Three special values
ln 1 is 0, because e⁰ = 1. ln e is 1. And ln(1/e) is −1.
#example Example 3: A power with ln
e^(ln 300) is 300. ln 300 is the exponent of e that gives 300.
#example Example 4: A root
ln(∛(e²⁰))
1. A cube root is the exponent 1/3. So the power is e^(20/3).
2. The value is 20/3.
#example Example 5: Several logarithms
30 ln(e²⁰) − 40 ln(e¹¹)
1. The logarithms are 20 and 11.
2. 600 − 440 is 160.
#example Example 6: A factor in the exponent
e^(3 ln 20)
1. Use the law for a power of a power: this is (e^(ln 20))³.
2. Inside of the parentheses stands 20. So the value is the third power of 20, and that is 8,000.
#example Example 7: A difference in the exponent
e^(2 ln 30 − ln 20)
1. Split the power: a difference in the exponent is a quotient of powers.
2. Above the line stands (e^(ln 30))², and this is 900.
3. Below the line stands e^(ln 20), and this is 20.
4. The value is 900 divided by 20, and that is 45.
#watch Watch out
In e^(3 ln 20), the 3 is an exponent and not a factor. The value is not 60.
#check Check yourself
Write the number inside of ln as one power of e. Then read its exponent.
#sum Remember
- ln(e^(x)) is x, and e^(ln x) is x.
- Write roots and fractions as powers of e first.
- Sums in the exponent belong to products, and differences to quotients.`,
  dl: `
# Which numbers fit into a logarithm?
Only positive numbers have a logarithm. So for a function like f(x) = log(x − 20), you cannot put in every x. The number inside must be greater than 0. This gives the **domain**.
The values of a logarithm are exponents, and an exponent can be any number. So the **range** of a logarithmic function is always (−∞, ∞).
#example Example 1: See it
This graph shows f(x) = log₂(x + 3). It comes close to the dashed line x = −3, but it never touches it. This line is the asymptote. The graph is only on the right side of it.
#example Example 2: The domain
f(x) = 7 log₂₀(x − 30) + 50
1. The number inside must be positive: x − 30 > 0.
2. So x > 30, and the domain is (30, ∞).
The numbers 7 and 50 do not change the domain.
#example Example 3: The asymptote
It stands where the number inside is 0. In Example 2, that is the line x = 30.
#example Example 4: A minus sign in front of x
f(x) = log(600 − 20x)
1. 600 − 20x > 0 gives 600 > 20x.
2. So x < 30, and the domain is (−∞, 30).
#example Example 5: Two logarithms
f(x) = ln(x + 20) + ln(40 − x). Both numbers must be positive at the same time: x > −20 and x < 40. So the domain is (−20, 40).
#example Example 6: The smallest whole number
f(x) = log(30x − 1,000). The number inside is positive for x > 100/3. The first whole number after that is 34.
#example Example 7: A square inside
f(x) = log(x² − 50x + 600)
1. Factor: (x − 20)(x − 30). This is 0 at 20 and at 30.
2. Test a number between them, like 25: 5 times −5 is negative. So these numbers do not work.
3. Test a number outside, like 40: 20 times 10 is positive.
4. The domain is (−∞, 20) or (30, ∞).
#watch Watch out
The number inside cannot be 0. So the domain has a round parenthesis, and never a bracket.
#check Check yourself
Put in one number from your domain and one number next to it. Only the first one may work.
#sum Remember
- The number inside must be greater than 0.
- The asymptote is the vertical line where it is 0.
- The range is all real numbers.`,
  gl: `
# The graph of a logarithmic function
Logarithm and power undo each other. So the graph of f(x) = log_b x is the graph of b^(x), reflected over the line y = x. That tells you a lot:
- It goes through (1, 0), because the logarithm of 1 is 0.
- It goes through (b, 1), because the logarithm of the base is 1.
- The asymptote is the y-axis.
In f(x) = a log_b(x − h) + k, h moves the graph to the right, and k moves it up. The **asymptote** is now x = h.
#example Example 1: See it
This graph shows f(x) = log₂(x + 1) − 2. The dashed line is x = −1. The first easy point is one step to the right of it: (0, −2). At (1, −1), the number inside is the base 2.
#example Example 2: Find two points
f(x) = 30 log₂₀(x − 40) + 50
1. Make the number inside 1: x = 41. There, the logarithm is 0, and f(41) is 50.
2. Make the number inside 20: x = 60. There, the logarithm is 1, and f(60) is 80.
#example Example 3: Does it rise or fall?
With a base greater than 1, the graph of a logarithm rises. A minus sign in front turns it over, and then it falls.
#example Example 4: The inverse function
f(x) = log₂₀(x + 30) − 40. Write x for f(x), and y for x:
1. x = log₂₀(y + 30) − 40
2. Add 40: x + 40 is the logarithm.
3. Write the power: 20^(x + 40) = y + 30.
4. Subtract 30. So f⁻¹(x) = 20^(x + 40) − 30.
#example Example 5: A reflection
Over the x-axis, ln x becomes −ln x. Over the y-axis, it becomes ln(−x).
#example Example 6: A reflection and a move
ln(−x) is moved 20 to the right. Write x − 20 for x: −(x − 20) is −x + 20. So the new rule is ln(−x + 20).
#example Example 7: Find the whole rule
f(x) = a log₂₀(x − h) + k has the asymptote x = 30. It goes through (31, 70) and (430, 90). What is f(8,030)?
1. The asymptote gives h = 30.
2. At 31, the number inside is 1. So k = 70.
3. At 430, the number inside is 400, and its logarithm is 2. So 2a = 20, and a is 10.
4. At 8,030, the logarithm is 3. So the value is 30 + 70, and that is 100.
#watch Watch out
x − h moves the graph to the right, and x + h moves it to the left. Look at the dashed line to check.
#check Check yourself
Put the marked points into your rule. Both must fit.
#sum Remember
- One step to the right of the asymptote, the logarithm is 0.
- There, you can read k.
- The distance b from the asymptote gives one step of a.`,
  ip: `
# Three properties of logarithms
Logarithms are exponents. So they follow the laws of exponents. When you multiply two powers with the same base, you add the exponents. That gives the first property, and the other two come in the same way:
- **Product property**: log_b(xy) = log_b x + log_b y
- **Quotient property**: log_b(x/y) = log_b x − log_b y
- **Power property**: log_b(x^(n)) = n log_b x
They are true for every base and for all positive numbers x and y.
#example Example 1: Numbers that you can check
log 100 + log 1,000 = log 100,000. Work it out: 2 and 3 make 5. This is the product property.
#example Example 2: A quotient
log₂₀ 30 = log₂₀ 600 − log₂₀ 20. 30 is the quotient of 600 and 20. So this is the quotient property.
#example Example 3: A power
ln(20⁹) = 9 ln 20. The exponent comes to the front as a factor.
#example Example 4: False equations
These look nice, but they are false:
- log(x + y) = log x + log y
- log(x/y) = (log x)/(log y)
- (log x)² = 2 log x
Test the first one with x = 100 and y = 100: log 200 is a little more than 2, but the right side is 4.
#example Example 5: A missing number
log₂₀ 50 + log₂₀ ___ = log₂₀ 1,500. The numbers inside are multiplied. 1,500 divided by 50 is 30.
#example Example 6: Two properties
ln(x²⁰y) = 20 ln x + ln y
1. Product property: ln(x²⁰) + ln y.
2. Power property: 20 ln x + ln y.
In ln((xy)²⁰), it is the other way around. The exponent belongs to the whole product, so the power property comes first.
#example Example 7: Find the mistake
log((x²⁰)/(yz)) is written in two steps.
- Line 1: log(x²⁰) − log(yz)
- Line 2: 20 log x − log y + log z
Line 1 is right. In line 2, log(yz) is log y + log z. All of it is subtracted, so the last sign must be a minus. Line 2 is wrong.
#watch Watch out
There is no property for the logarithm of a sum or of a difference.
#check Check yourself
Put in powers of 10 for the letters. Are both sides equal?
#sum Remember
- A product becomes a sum.
- A quotient becomes a difference.
- An exponent becomes a factor.`,
  pr: `
# Expand and condense
With the three properties, you can go in two directions:
- **Expand**: one logarithm becomes several ones.
- **Condense**: several logarithms become one.
To expand, split products and quotients first, and then bring the exponents to the front. To condense, go backward: first the factors become exponents, and then you multiply and divide.
#example Example 1: Expand
log(x²⁰/y)
1. The quotient becomes a difference: log(x²⁰) − log y.
2. The exponent comes to the front: 20 log x − log y.
#example Example 2: Condense numbers
2 log₂₀ 30 + log₂₀ 7
1. The factor becomes an exponent: 30² is 900.
2. The sum becomes a product: 900 × 7 is 6,300.
3. So it is log₂₀ 6,300.
#example Example 3: Two letters below the line
ln(x/(y²⁰z)). Both y and z stand below the line, so both logarithms are subtracted: ln x − 20 ln y − ln z.
#example Example 4: A root
The factor 1/2 in front is a square root, and 1/3 is a cube root. So 1/2 log x + 20 log y is the logarithm of √x × y²⁰.
#example Example 5: A number alone
log₂₀ 7 + 2
1. Write 2 as a logarithm with the same base: 2 = log₂₀ 400.
2. Multiply: 7 × 400 is 2,800.
3. So it is log₂₀ 2,800.
#example Example 6: Use given values
log_b x = 20 and log_b y = 30. What is log_b(x²⁰/y)?
Expand: 20 log_b x − log_b y. With the numbers: 400 − 30 is 370.
#example Example 7: One logarithm is missing
log_b x = 20, log_b z = 60, and log_b(xy²√z) = 90. What is log_b y?
1. Expand: log_b x + 2 log_b y + 1/2 log_b z = 90.
2. Put in the numbers: 20 + 2 log_b y + 30 = 90.
3. So 2 log_b y is 40, and log_b y is 20.
#watch Watch out
An exponent belongs only to the letter that it stands at. In xy²⁰, only y has the exponent 20.
#check Check yourself
Go back from your answer: condense what you expanded. Do you get the question again?
#sum Remember
- Above the line: add. Below the line: subtract.
- An exponent becomes a factor, and a root becomes 1/2 or 1/3.
- A number alone is a logarithm, too: n = log_b(b^(n)).`,
  cb: `
# A logarithm with a new base
What is log₂₀ 50? It is no whole number, and many calculators only know log and ln. The **change of base** formula helps:
log_b a = (log_c a)/(log_c b)
You may choose any new base c. The number inside goes above the line, and the old base goes below it.
Why is this true? Call the value y: b^(y) = a. Take the logarithm with the base c of both sides: y log_c b = log_c a. Then divide.
#example Example 1: Write it
log₂₀ 50 = (log 50)/(log 20), and it is also (ln 50)/(ln 20). Both have the same value.
#example Example 2: Work it out
log 50 ≈ 1.699 and log 20 ≈ 1.301. Divide: 1.699 by 1.301 is about 1.31.
#example Example 3: Read it backward
(ln 8,000)/(ln 20) is log₂₀ 8,000. And this is exactly 3. So you need no calculator.
#example Example 4: From a large base to a small one
log₄₀₀ x with the base 20: (log₂₀ x)/(log₂₀ 400). Below the line stands 2. So it is half of log₂₀ x.
#example Example 5: Turn it around
Use the number inside as the new base: log₂₀ 30 = 1/(log₃₀ 20). So base and number may change places, and the value turns upside down.
#example Example 6: A product
log₂₀ 30 × log₃₀ 400
1. The first factor is 1/(log₃₀ 20).
2. So the product is (log₃₀ 400)/(log₃₀ 20), and this is log₂₀ 400.
3. The value is 2.
#example Example 7: A long chain
log₂₀ 50 × log₅₀ 90 × log₉₀ 8,000
1. Write all factors with log: (log 50)/(log 20) × (log 90)/(log 50) × (log 8,000)/(log 90).
2. log 50 and log 90 stand above and below the line, so they cancel.
3. (log 8,000)/(log 20) is left. This is log₂₀ 8,000, and its value is 3.
#watch Watch out
(log 50)/(log 20) is not log(50/20). One is a quotient of two logarithms, and the other is the logarithm of a quotient.
#check Check yourself
Estimate first: log₂₀ 50 must be between 1 and 2, because 50 lies between 20 and 400.
#sum Remember
- The number inside goes above the line, and the old base goes below it.
- All logarithms in the formula have the same new base.
- log_a b is 1 divided by log_b a.`,
  pp: `
# The logarithm of a product
A logarithm counts factors. 400 has two factors 20, and 8,000 has three. Their product has five. So the logarithms are added:
log_b(xy) = log_b x + log_b y
This is the **product property**. It works for all positive numbers, also when the logarithms are not whole.
#example Example 1: Split a logarithm
log₂₀ 210 = log₂₀ 30 + log₂₀ 7. You may choose the factors: 21 and 10 are fine, too.
#example Example 2: Join two logarithms
log 40 + log 25
1. Multiply the numbers inside: 40 × 25 is 1,000.
2. log 1,000 is 3.
Alone, log 40 and log 25 are not whole. Together, they are.
#example Example 3: Take out a power of the base
log₂₀ 1,200. 1,200 is 400 times 3, and the logarithm of 400 is 2. So it is 2 + log₂₀ 3.
#example Example 4: Given values
ln 20 ≈ 2.996 and ln 30 ≈ 3.401. Then ln 600 is about 6.397, because 600 is the product of 20 and 30.
#example Example 5: A missing number
log₂₀ 50 + log₂₀ n = 2
1. One logarithm: log₂₀(50n) = 2.
2. So 50n is 400, and n is 8.
#example Example 6: A product with x
log(x² + 50x + 600)
1. A sum cannot be split. So factor first: (x + 20)(x + 30).
2. Now it is a product: log(x + 20) + log(x + 30).
#example Example 7: Two unknown numbers
log₂₀ x + log₂₀ y = 2 and x + y = 50. x is greater than y.
1. One logarithm: log₂₀(xy) = 2. So xy is 400.
2. Look for two numbers with the product 400 and the sum 50. They are 40 and 10.
3. x is greater, so x is 40.
#watch Watch out
log 40 + log 25 is not log 65. The logarithms are added, but the numbers inside are multiplied.
#check Check yourself
Estimate: log 40 lies between 1 and 2, and so does log 25. So their sum lies between 2 and 4.
#sum Remember
- The logarithm of a product is the sum of the logarithms.
- Both logarithms need the same base.
- Before you can split a sum inside, you must factor it.`,
  qp: `
# The logarithm of a quotient
When you divide two powers with the same base, you subtract the exponents. Logarithms are exponents. So they are subtracted, too:
log_b(x/y) = log_b x − log_b y
This is the **quotient property**. The order counts: the number above the line comes first.
#example Example 1: Join two logarithms
log₂₀ 210 − log₂₀ 30 = log₂₀ 7, because 210 divided by 30 is 7.
#example Example 2: A whole number
log 7,000 − log 70
1. Divide the numbers inside: this is 100.
2. log 100 is 2.
#example Example 3: Take out a power of the base
log₂₀(x/8,000). The logarithm of 8,000 is 3. So it is log₂₀ x − 3.
#example Example 4: Given values
ln 90 ≈ 4.500 and ln 20 ≈ 2.996. So ln(90/20) is about 1.504. And ln(20/90) is about −1.504: the order changes the sign.
#example Example 5: A missing number
log₂₀ n − log₂₀ 30 = 2
1. One logarithm: log₂₀(n/30) = 2.
2. So n/30 is 400, and n is 12,000.
#example Example 6: Cancel first
ln(x² + 50x + 600) − ln(x + 20)
1. Write one fraction, and factor above the line: (x + 20)(x + 30).
2. x + 20 cancels. So ln(x + 30) is left.
#example Example 7: Two unknown numbers
log₂₀ x − log₂₀ y = 1 and x + y = 630.
1. One logarithm: x/y is 20. So x = 20y.
2. Put it into the second equation: 20y + y = 630. So 21y = 630, and y is 30.
3. x is 20 times as much: 600.
#watch Watch out
log(x/y) is not (log x)/(log y). A quotient inside gives a difference outside.
#check Check yourself
Is the number inside greater than 1? Then its logarithm is positive. Is it less than 1? Then the logarithm is negative. This is true for every base greater than 1.
#sum Remember
- The logarithm of a quotient is the difference of the logarithms.
- The number above the line comes first.
- A difference inside cannot be split.`,
  wp: `
# The logarithm of a power
400 has two factors 20. Then 400⁵ has five times as many of them: ten. So the exponent becomes a factor:
log_b(x^(n)) = n log_b x
This is the **power property**. It also works for negative exponents and for fractions.
#example Example 1: Bring the exponent to the front
log₃₀(x²⁵) = 25 log₃₀ x
#example Example 2: A large power
log₂₀(400³⁰)
1. The exponent comes to the front: 30 log₂₀ 400.
2. log₂₀ 400 is 2. So the value is 60.
You never need the huge number 400³⁰.
#example Example 3: A root
ln(⁶√x) = 1/6 ln x. A root is a power with a fraction as its exponent. So ln(⁶√(x¹¹)) is 11/6 ln x.
#example Example 4: Go back
2 log₇ 30 is log₇ 900. And −log₇ 30 is log₇(1/30), because the exponent is −1.
#example Example 5: Use a given value
log_b 20 = 1.1. What is log_b 8,000?
8,000 is the third power of 20. So multiply by 3: the value is 3.3.
#example Example 6: x in the exponent
log₂₀(400^(30x + 7))
1. The whole exponent comes to the front: (30x + 7) log₂₀ 400.
2. Multiply by 2, also the 7: 60x + 14.
#example Example 7: An equation
log₂₀(x⁵) + log₂₀ √x = 11
1. Bring both exponents to the front: 5 log₂₀ x + 1/2 log₂₀ x = 11.
2. Together, that is 11/2 log₂₀ x = 11. So log₂₀ x is 2.
3. Write the power: x is 20 squared, and that is 400.
#watch Watch out
(log x)⁵ is not 5 log x. The property only works when the exponent belongs to the number inside.
#check Check yourself
Write the power as a product, and use the product property. Do you get the same number of equal logarithms?
#sum Remember
- The exponent comes to the front as a factor.
- A root is the exponent 1/2, 1/3, and so on.
- 1 divided by a power has a negative exponent.`,
  ev: `
# Use all properties to find a value
Now you have all tools. With them, you can find many values without a calculator:
- **Join** logarithms until the number inside is a power of the base.
- **Split** the number inside into factors with known logarithms.
#example Example 1: Join
log₂₀ 50 + log₂₀ 80 − log₂₀ 10
1. Multiply and divide the numbers inside: 50 × 80 is 4,000, and divided by 10 it is 400.
2. log₂₀ 400 is 2.
#example Example 2: First the power property
2 log₂₀ 60 − log₂₀ 9
1. 60² is 3,600.
2. Divide by 9: 400.
3. The value is 2.
#example Example 3: Split with given values
log 2 ≈ 0.301 and log 3 ≈ 0.477. What is log 432?
1. Factor: 432 is 2⁴ × 3³.
2. So you need four times 0.301 and three times 0.477. That is 1.204 and 1.431.
3. Together, it is about 2.635.
#example Example 4: A fraction or a root
With the same values, log(3/16) is 0.477 − 1.204, and that is −0.727. And log √432 is half of log 432.
#example Example 5: With letters
log_b 20 = p and log_b 30 = q. Then log_b 12,000 is 2p + q, because 12,000 is 20 × 20 × 30.
#example Example 6: A root and a power
1/2 log₂₀ 2,500 + 3 log₂₀ 2
1. √2,500 is 50, and 2³ is 8.
2. 50 × 8 is 400. So the value is 2.
#example Example 7: Use log 10
You know log 2 ≈ 0.301 and log 3 ≈ 0.477. What is log 15,000?
1. 15,000 has factors 5. But 5 is 10/2, and log 10 is 1.
2. So log 5 is about 1 − 0.301, and that is 0.699.
3. 15,000 is 3 × 5 × 1,000. So add 0.477, 0.699 and 3: the value is about 4.176.
#watch Watch out
5 is 2 + 3, but log 5 is not log 2 + log 3. That would be log 6.
#check Check yourself
Compare with powers of 10: 432 lies between 100 and 1,000. So log 432 must lie between 2 and 3.
#sum Remember
- Factors in front become exponents before you join.
- Write a number as a product of factors with known logarithms.
- With the base 10, log 5 is 1 − log 2.`,
  s1: `
# When x is in the exponent
2^(x) = 32 is easy, because 32 is a power of 2. But what about 20^(x) = 90? Here no common base helps. Take the **logarithm** of both sides:
1. log(20^(x)) = log 90
2. The power property brings x to the front: x log 20 = log 90.
3. Divide by log 20: x = (log 90)/(log 20).
This answer is exact. log 20 is only a number, and you divide by it like by any other number.
#example Example 1: A number in front
40 × 20^(x) = 3,600
1. Divide by 40 first: 20^(x) = 90.
2. Then x is (log 90)/(log 20).
#example Example 2: A decimal number
log 90 ≈ 1.954 and log 20 ≈ 1.301. So x is about 1.50.
#example Example 3: More in the exponent
20^(x + 30) = 90
1. x + 30 = (log 90)/(log 20)
2. Subtract 30: x = (log 90)/(log 20) − 30.
#example Example 4: A factor in the exponent
20^(30x) = 90 gives 30x log 20 = log 90. So x = (log 90)/(30 log 20).
#example Example 5: A number at the end
40 × 20^(x) + 100 = 3,700
First subtract 100, then divide by 40. Now the power stands alone: 20^(x) = 90.
#example Example 6: A growth story
A number grows by 7% each year. After how many whole years is it more than twice as much? log 2 ≈ 0.301 and log 1.07 ≈ 0.029.
1. 1.07^(x) = 2 gives x ≈ 0.301/0.029, and that is about 10.4.
2. After 10 years, it is not enough. So the answer is 11 years.
#example Example 7: Two different bases
20^(x + 7) = 90^(x)
1. Take logarithms: (x + 7) log 20 = x log 90.
2. Multiply out: x log 20 + 7 log 20 = x log 90.
3. Bring the terms with x to one side: 7 log 20 = x log 90 − x log 20.
4. Factor out x, and divide: x = (7 log 20)/(log 90 − log 20).
#watch Watch out
(log 90)/(log 20) is not log(90/20), and it is not log 90 − log 20.
#check Check yourself
Estimate: 20 is less than 90, and 400 is more. So the solution of 20^(x) = 90 lies between 1 and 2.
#sum Remember
- First leave the power alone.
- Take the logarithm of both sides, and bring the exponent to the front.
- Divide by the logarithm of the base.`,
  s2: `
# Equations with e
For powers of e, the natural logarithm is the best tool. ln(e^(x)) is x, so nothing has to be divided:
e^(x) = 90 gives x = ln 90.
First leave the power **alone**. Then take ln of both sides.
#example Example 1: A number in front
40e^(x) = 3,600
1. Divide by 40: e^(x) = 90.
2. Take ln: x = ln 90.
#example Example 2: A decimal number
e^(0.07x) = 20 and ln 20 ≈ 2.996
1. 0.07x ≈ 2.996
2. Divide by 0.07: x is about 42.8.
#example Example 3: More in the exponent
e^(x + 30) − 50 = 40
1. Add 50: e^(x + 30) = 90.
2. Take ln: x + 30 = ln 90.
3. Subtract 30: x = ln 90 − 30.
#example Example 4: How long does it take?
An amount is 7,700e^(0.07t) after t years. When is it 20 times as large?
The amount at the beginning cancels: e^(0.07t) = 20. That is the equation from Example 2. So it takes about 42.8 years.
#example Example 5: Another base
ln works for every base. 20^(30x − 7) = 90
1. (30x − 7) ln 20 = ln 90, so 30x − 7 = (ln 90)/(ln 20).
2. Add 7, and then divide by 30: x = (1/30)((ln 90)/(ln 20) + 7).
#example Example 6: Powers of e on both sides
e^(50x) = 90e^(20x)
1. Divide by e^(20x). You subtract the exponents: e^(30x) = 90.
2. Take ln: 30x = ln 90. So x = (ln 90)/30.
#example Example 7: A quadratic equation
e^(2x) − 50e^(x) + 600 = 0
1. e^(2x) is the square of e^(x). Write u for e^(x): u² − 50u + 600 = 0.
2. Factor: (u − 20)(u − 30) = 0. So u is 20 or 30.
3. Go back to x: x = ln 20 or x = ln 30.
A power of e is always positive. So if u were negative, this solution would not count.
#watch Watch out
ln(40e^(x)) is not 40x. Divide by the number in front first.
#check Check yourself
Put your answer back: e^(ln 90) is 90.
#sum Remember
- Leave the power of e alone, and take ln.
- Divide equal bases, and subtract the exponents.
- e^(x) is never 0 and never negative.`,
  q1: `
# Equations with one logarithm on a side
There are two kinds of equations here:
- One logarithm and a number: log₂₀ x = 3. Write it as a **power**: x is 20³, and that is 8,000.
- One logarithm on each side, with the same base: log₂₀ x = log₂₀ 70. Then the numbers inside are equal: x = 70.
At the end, always check: every number inside of a logarithm must be positive.
#example Example 1: First leave the logarithm alone
30 log₂₀ x + 40 = 100
1. Subtract 40, and divide by 30: log₂₀ x = 2.
2. Write the power: x = 400.
#example Example 2: More inside
7 log₂₀(30x − 50) = 14
1. Divide by 7: the logarithm is 2.
2. So 30x − 50 is 400. Then 30x is 450, and x is 15.
#example Example 3: With ln
ln(x − 30) + 50 = 70
1. Subtract 50: ln(x − 30) = 20.
2. Write the power: x − 30 = e²⁰. So x = e²⁰ + 30.
#example Example 4: The same base on both sides
ln(7x − 50) = ln(2x + 50)
1. The numbers inside are equal: 7x − 50 = 2x + 50.
2. So 5x is 100, and x is 20.
3. Check: both numbers inside are 90. That is positive, so 20 is right.
#example Example 5: A solution that does not count
ln(3x − 70) = ln(2x − 50)
1. 3x − 70 = 2x − 50 gives x = 20.
2. Check: both numbers inside are −10. This logarithm does not exist.
So the equation has no solution.
#example Example 6: A square inside
log₂₀(x²) = 2 gives x² = 400. So x is 20 or −20. Both count, because the number inside is 400 each time.
#example Example 7: A quadratic expression inside
log₂₀(x² − 50x + 1,000) = 2
1. Write the power: x² − 50x + 1,000 = 400.
2. Bring all to one side: x² − 50x + 600 = 0.
3. Factor: (x − 20)(x − 30) = 0. So x is 20 or 30.
4. Check: the number inside is 400 both times. Both solutions count.
#watch Watch out
A negative x is not always wrong. Only the number inside must be positive.
#check Check yourself
Put every solution into the number inside. Is it positive?
#sum Remember
- One logarithm: write a power.
- Two logarithms with the same base: the numbers inside are equal.
- Always check the numbers inside.`,
  q2: `
# First join the logarithms
Some equations have two or three logarithms on one side. Then the properties help. **Join** them into one logarithm first. After that, you solve as before.
And then comes the most important step: the check. Joining can bring in numbers that do not work. In log₂₀ x, x must be positive.
#example Example 1: A sum
log₂₀ x + log₂₀ 30 = log₂₀ 2,100
1. Join: log₂₀(30x) = log₂₀ 2,100.
2. So 30x is 2,100, and x is 70.
#example Example 2: A factor in front
2 log₂₀ x − log₂₀ 4 = 2
1. Join: log₂₀(x²/4) = 2.
2. So x²/4 is 400, and x² is 1,600. x is 40. The number −40 does not count, because log₂₀ x would not exist.
#example Example 3: One solution falls away
log x + log(x − 15) = 3
1. Join: x(x − 15) = 1,000.
2. x² − 15x − 1,000 = 0 gives (x − 40)(x + 25) = 0.
3. x is 40 or −25. For −25, both numbers inside are negative. So only 40 counts.
#example Example 4: A difference
log₂₀(x + 760) − log₂₀ x = 1
1. Join: (x + 760)/x is 20.
2. So x + 760 = 20x. Then 19x is 760, and x is 40.
#example Example 5: Two solutions that count
2 ln x = ln(50x − 600)
1. x² = 50x − 600, so x² − 50x + 600 = 0.
2. x is 20 or 30. Both are positive, and 50x − 600 is positive, too. So both count.
#example Example 6: A number on the other side
log₂₀(x + 800) = 2 + log₂₀ x. Write 2 as log₂₀ 400. Then x + 800 is 400x.
#example Example 7: Two different bases
log₂₀ x + log₄₀₀ x = 3
1. Change the base: log₄₀₀ x is half of log₂₀ x, because log₂₀ 400 is 2.
2. Together, that is 3/2 log₂₀ x = 3. So log₂₀ x is 2.
3. x is 400. It is positive, so it counts.
#watch Watch out
log x + log(x − 15) is not log(2x − 15). The numbers inside are multiplied.
#check Check yourself
Put your solution into every single logarithm of the first equation. No number inside may be 0 or negative.
#sum Remember
- Join the logarithms, and then write a power.
- Check each solution in the first equation.
- For different bases, use the change of base formula first.`,
  gt: `
# Jump from term to term
In a geometric sequence, each term is the one before times the same number. This number is the **common ratio** r. From the first term to the term with the number n, there are n − 1 steps:
aₙ = a₁ × r^(n − 1)
You can also start at any other term. From a₂₀ to a₂₅, there are 5 steps, so you multiply by r⁵.
#example Example 1: A term with a negative ratio
70, −700, 7,000, … Here r is −10. For a₆, there are 5 steps: 70 × (−10)⁵ is −7,000,000. An odd number of minus signs gives a negative term.
#example Example 2: The ratio from two terms
a₂₀ is 50, and a₂₃ is 400,000.
1. There are 3 steps: r³ is 400,000/50, and that is 8,000.
2. Take the cube root: r is 20.
#example Example 3: Go back to the first term
a₃ is 90,000, and r is 30. Go back two steps: divide by 30 two times. So a₁ is 100.
#example Example 4: How many terms?
70, 700, …, 70,000,000. Divide the last term by the first one: 1,000,000. This is the sixth power of 10. There are 6 steps, so there are 7 terms.
#example Example 5: The term in the middle
All terms are positive. a₂₀ is 40, and a₂₂ is 16,000. What is a₂₁?
Two steps multiply by 400, so one step multiplies by 20. a₂₁ is 800.
#example Example 6: Two answers
Now the terms may be negative, too. In Example 5, r² is 400, so r is 20 or −20. Then a₂₁ can be 800 or −800.
#example Example 7: Two sums are known
All terms are positive. a₁ + a₂ is 210, and a₃ + a₄ is 84,000. What is a₃?
1. a₃ and a₄ are two steps after a₁ and a₂. So the sum is multiplied by r².
2. 84,000 divided by 210 is 400. So r is 20.
3. a₁ + 20a₁ is 210. So 21a₁ is 210, and a₁ is 10.
4. a₃ is 10 times 400, and that is 4,000.
#watch Watch out
Do not count the terms, but the steps between them. From a₁ to a₇, there are 6 steps, and not 7.
#check Check yourself
Write the terms one after the other. Is each one the one before times r?
#sum Remember
- n − 1 steps lead from the first term to the nth one.
- For the ratio, divide the later term by the earlier one. Then take the root for the number of steps.
- An even number of steps can give two ratios.`,
  rf: `
# From one term to the next one
A **recursive formula** has two parts:
- The start: a₁ = 70.
- The rule for each step: aₙ = 20aₙ₋₁ + 30.
aₙ is a term, and aₙ₋₁ is the term just before it. So this rule says: take the term before, multiply it by 20, and add 30.
#example Example 1: A geometric sequence
900, −300, 100, … Each term is the one before times −1/3. So a₁ = 900, aₙ = (−1/3)aₙ₋₁.
#example Example 2: Multiply and add
20, 430, 8,630, …
1. The steps are 410 and 8,200. They are not equal, but each one is 20 times the one before. So you multiply by 20.
2. 20 times 20 is 400, but the next term is 430. So add 30.
3. The rule is aₙ = 20aₙ₋₁ + 30.
#example Example 3: Two terms before
30, 40, 70, 110, 180, … Each term is the sum of the two terms before it. The term before the last one is called aₙ₋₂:
a₁ = 30, a₂ = 40, aₙ = aₙ₋₁ + aₙ₋₂. Here you need two terms to start.
#example Example 4: Steps that grow
100, 120, 150, 190, … The steps are 20, 30 and 40. For n = 2, add 20, and for n = 3, add 30. So add 10n: aₙ = aₙ₋₁ + 10n.
#example Example 5: A story
A library has 90,000 books. Each year, it gives away 15% of them, and then it buys 700 new ones. 85% stay. So a₁ = 90,000, aₙ = 0.85aₙ₋₁ + 700.
#example Example 6: From the other kind of rule
aₙ = 20n + 70. Put in 1: the first term is 90. Each step adds 20. So a₁ = 90, aₙ = aₙ₋₁ + 20.
#example Example 7: Find both numbers of a rule
aₙ = p × aₙ₋₁ + q, and the sequence begins with 50, 70, 670, 18,670. What are p and q?
1. The steps are 20, 600 and 18,000. Each step is 30 times the one before. So p is 30.
2. From 50 to 70: 30 times 50 is 1,500. So q is −1,430.
Check: 30 times 70 is 2,100, and minus 1,430 it is 670. That is right.
#watch Watch out
One step is not enough. Many rules lead from 20 to 430. Test your rule with the third term, too.
#check Check yourself
Start with a₁, and use your rule three times. Do you get the terms of the question?
#sum Remember
- Write the start and the rule.
- Look at the steps: equal steps mean adding, and steps with a common factor mean multiplying.
- For a loss of 15%, multiply by 0.85.`,
  gs: `
# Add the terms of a geometric sequence
A **geometric series** is the sum of the terms of a geometric sequence. Nobody wants to add 20 terms one by one. There is a formula for the sum S of the first n terms:
S = a₁ × (1 − r^(n))/(1 − r)
Why is it true? Write r × S under S. Almost all terms are in both lines. Subtract, and only the first term and a₁r^(n) are left. So (1 − r) × S = a₁(1 − r^(n)). Then divide. The formula works for every ratio except 1.
#example Example 1: Use the formula
a₁ is 70, r is 10, and there are 5 terms.
1. 1 − 10⁵ is −99,999, and 1 − 10 is −9.
2. Divide: 11,111.
3. Multiply by 70: the sum is 777,770.
#example Example 2: A negative ratio
20, −200, 2,000, −20,000. Here 1 − r is 1 + 10, and that is 11. 1 − (−10)⁴ is −9,999. So the sum is 20 times −909, and that is −18,180.
#example Example 3: With dots
30 + 300 + … + 3,000,000. Divide the last term by the first one: 100,000, the fifth power of 10. There are 5 steps, so 6 terms are added.
#example Example 4: The first term is missing
The sum is 77,770, r is 10, and there are 4 terms. The fraction in the formula is 1,111. So a₁ is 77,770 divided by 1,111, and that is 70.
#example Example 5: The number of terms is missing
a₁ is 30, r is 10, and the sum is 333,330.
1. Divide by 30: 11,111.
2. Multiply by 9 and add 1: 100,000. This is r^(n), so n is 5.
#example Example 6: A story
A plant grows {70 millimeters|30 inches} in the first month, and in each month 1/10 of the month before. In 3 months, it grows {70 + 7 + 0.7, and that is 77.7 millimeters|30 + 3 + 0.3, and that is 33.3 inches}.
#example Example 7: A path up and down
A ball falls {1,000 centimeters|700 inches}, and it always jumps up to 1/10 of its last height. How long is the path until it hits the ground for the third time?
1. First, it falls {1,000|700}.
2. Then it goes up and down two times: {100 and 10|70 and 7}. Each height counts twice.
3. The path is {1,000 + 2 × 110, and that is 1,220 centimeters|700 + 2 × 77, and that is 854 inches}.
#watch Watch out
The exponent in the formula is n, the number of terms. In the rule for one term, it is n − 1.
#check Check yourself
Add the first two or three terms in your head. With positive terms, the sum must be more than that.
#sum Remember
- S = a₁ × (1 − r^(n))/(1 − r).
- Count the terms: one more than the steps.
- With a negative ratio, write it in parentheses.`,
  er: `
# Follow the rule, one term after the other
A recursive formula tells how to get each term from the ones **before** it. To find a₅, you need a₄. For a₄, you need a₃, and so on. So write all terms in a row.
#example Example 1: Multiply and add
a₁ = 20, aₙ = 30aₙ₋₁ + 50
1. a₂ is 30 times 20, plus 50: 650.
2. a₃ is 30 times 650, plus 50: 19,550.
#example Example 2: With n in the rule
a₁ = 70, aₙ = aₙ₋₁ + 20n. In each step, n is the number of the new term.
1. For a₂, n is 2. Add 40: 110.
2. For a₃, n is 3. Add 60: 170.
#example Example 3: Two terms before
a₁ = 20, a₂ = 50, aₙ = 3aₙ₋₁ − aₙ₋₂
1. a₃: 3 times 50, minus 20, is 130.
2. a₄: 3 times 130, minus 50, is 340.
aₙ₋₁ is the last term, and aₙ₋₂ is the one before it.
#example Example 4: With a square
a₁ = 20, aₙ = (aₙ₋₁)² − 390. a₂ is 400 − 390, and that is 10. a₃ is 100 − 390, and that is −290.
#example Example 5: Go backward
a₃ = 19,550, aₙ = 30aₙ₋₁ + 50. What is a₂?
Take back the last step first: subtract 50, and then divide by 30. So a₂ is 650.
#example Example 6: The first large term
Which term of Example 2 is the first one greater than 200? The next term is a₄. Add 80: 250. So it is the term with the number 4.
#example Example 7: A term far away
a₁ = 20, aₙ = 90 − aₙ₋₁. What is a₈₁?
1. Write some terms: 20, 70, 20, 70, 20, … They repeat after every 2 terms.
2. So you do not need 81 terms. 81 is odd, and all terms with an odd number are equal to a₁.
3. a₈₁ is 20.
Other sequences repeat after 3, 4 or 6 terms. Write terms until the beginning comes again. Then divide the number of the term by the length of the part that repeats, and look at the remainder.
#watch Watch out
n is the number of the new term, and not of the term before. For a₂, put in n = 2.
#check Check yourself
Write the terms with their names: a₁, a₂, a₃. So you never stop one step too early or too late.
#sum Remember
- Work out every term up to the one you need.
- aₙ₋₁ is the term before, and aₙ₋₂ is the one before that.
- For a large n, look for terms that repeat.`,
  sn: `
# A short way to write a geometric series
The sign ∑ means: add. Under it stands the first value of k, and above it the last one. For a geometric series, k stands in the **exponent**:
∑[k=1;n](a₁ × r^(k − 1))
For k = 1, the exponent is 0. So the first term is a₁. For each next k, there is one more factor r.
#example Example 1: Write a series with ∑
70 + 1,400 + 28,000 + 560,000
1. The first term is 70, and the ratio is 20.
2. There are 4 terms. So it is ∑[k=1;4](70 × 20^(k − 1)).
#example Example 2: Changing signs
70 − 1,400 + 28,000 − 560,000. Now the ratio is −20. Write it in parentheses: ∑[k=1;4](70 × (−20)^(k − 1)).
#example Example 3: A small sum
∑[k=1;3](7 × 20^(k)). Put in 1, 2 and 3: the terms are 140, 2,800 and 56,000. Their sum is 58,940.
#example Example 4: With the formula
∑[k=1;6](90 × 10^(k − 1)) has 6 terms. The first one is 90, and the ratio is 10. So the sum is 90 × (1 − 10⁶)/(1 − 10), and that is 9,999,990.
#example Example 5: With dots
30 + 600 + … + 96,000,000. The last term divided by the first one is 3,200,000, and that is the fifth power of 20. So k − 1 is 5 for the last term, and k goes up to 6.
#example Example 6: Another first k
∑[k=20;23](10^(k − 18))
1. The first k is 20, so the first term is 10², or 100.
2. From 20 to 23, there are 4 terms: 100, 1,000, 10,000 and 100,000.
3. The sum is 111,100.
#example Example 7: Find the upper limit
∑[k=7;n](30 × 10^(k − 7)) = 33,330
1. The first term is 30, and the ratio is 10.
2. 33,330 divided by 30 is 1,111. That is the sum of 1, 10, 100 and 1,000. So there are 4 terms.
3. k starts with 7: the values are 7, 8, 9 and 10. So n is 10.
#watch Watch out
The upper limit is not always the number of terms. Both ends count: from 20 to 23, there are 4 values.
#check Check yourself
Put the first and the last k into your expression. Do you get the first and the last term?
#sum Remember
- First term in front, ratio in the exponent, k − 1 as its exponent.
- With another first k, work out the first term again.
- Number of terms: last k minus first k, plus 1.`,
}, {
  mg: { "Example 1: See it": curve(ef(1, 2, 0, -3), { y: -3 }, [[1, -1], [2, 1]]) },
  dl: { "Example 1: See it": curve(lf(1, 2, -3, 0), { x: -3 }, [[-2, 0], [1, 2]]) },
  gl: { "Example 1: See it": curve(lf(1, 2, -1, -2), { x: -1 }, [[0, -2], [1, -1]]) },
});
