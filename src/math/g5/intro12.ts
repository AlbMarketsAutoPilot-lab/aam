// Grade 5 Topic 12: the introductions (src/math/intro.ts says how they are written), each in a Metric and a US version. Every number
// or word in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import type { IntroPart } from "../course";
import { lesson } from "../intro";

type F = (t: (m: string, us: string) => string, us: boolean) => IntroPart[];
const table = (a: string, b: string, f: number, n = 4): CountPic => ({ kind: "table", head: [a, b], rows: Array.from({ length: n }, (_, i) => [String(i + 1), (i + 1) * f]), comma: true });
const len = "1 foot (ft) = 12 inches (in.)\n- 1 yard (yd) = 3 feet = 36 inches\n- 1 mile (mi) = 1,760 yards = 5,280 feet", lenM = "1 kilometer (km) = 1,000 meters (m)\n- 1 meter = 100 centimeters (cm)\n- 1 centimeter = 10 millimeters (mm)";
const vol = "1 cup (c) = 8 fluid ounces (fl oz)\n- 1 pint (pt) = 2 cups\n- 1 quart (qt) = 2 pints = 4 cups\n- 1 gallon (gal) = 4 quarts = 16 cups", volM = "1 liter (L) = 1,000 milliliters (mL)";
const wei = "1 pound (lb) = 16 ounces (oz)\n- 1 ton (T) = 2,000 pounds", weiM = "1 kilogram (kg) = 1,000 grams (g)\n- 1 gram = 1,000 milligrams (mg)";

const L1: F = (t, us) => lesson(`
# Bigger unit, smaller number
You can measure the same rope in ${t("meters or in centimeters", "feet or in inches")}. Its length does not change, only the number does.
- ${t(lenM, len)}
A big unit is long, so you need fewer of them. To a bigger unit: divide. To a smaller unit: multiply.
#example Example 1: To a bigger unit
${t("A road is 104,000 meters long. 1 kilometer is 1,000 meters, so divide: 104,000 ÷ 1,000 = **104**. The road is 104 kilometers long.", "A rope is 1,212 inches long. 1 foot is 12 inches, so divide: 1,212 ÷ 12 = **101**. The rope is 101 feet long.")}
#example Example 2: Two units in one length
${t("How many centimeters are 31 meters 7 centimeters?\n1. The meters: 31 × 100 = 3,100 centimeters.\n2. Add the rest: 3,100 + 7 = **3,107** centimeters.\nDo not write 317. The 7 centimeters are less than 10, so there is a zero in the tens place.", "How many inches are 71 feet 7 inches?\n1. The feet: 71 × 12 = 852 inches.\n2. Add the rest: 852 + 7 = **859** inches.\nDo not write 717. The feet and the inches are different units.")}
#example Example 3: Open one big unit
${t("52 meters 8 centimeters is the same as 51 meters 108 centimeters. One meter was opened into 100 centimeters.", "82 yards 1 foot is the same as 81 yards 4 feet. One yard was opened into 3 feet.")}
#example Example 4: Two pieces
${t("A rope of 9 meters 10 centimeters is cut into two pieces. One piece is 50 centimeters longer. How long is it?\n1. The whole rope: 910 centimeters.\n2. Take the extra 50 away: 910 − 50 = 860. Now there are two equal pieces.\n3. One short piece: 860 ÷ 2 = 430.\n4. The longer piece: 430 + 50 = **480** centimeters.", "A rope of 25 feet is cut into two pieces. One piece is 14 inches longer. How long is it?\n1. The whole rope: 25 × 12 = 300 inches.\n2. Take the extra 14 away: 300 − 14 = 286. Now there are two equal pieces.\n3. One short piece: 286 ÷ 2 = 143.\n4. The longer piece: 143 + 14 = **157** inches.")}
Check: both pieces together must make the whole rope again.
#watch Watch out
A bigger number does not always mean a longer thing. ${t("900 millimeters are less than 1 meter", "30 inches are less than 1 yard")}. To put lengths in order, write all of them in the smallest unit first.
#check Check yourself
Ask before you start: will there be more units, or fewer? Does your answer fit?
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- Two units in one length: change the big one, then add the small one.
- Compare only in the same unit.`, { "Bigger unit, smaller number": us ? table("feet", "inches", 12) : table("meters", "centimeters", 100) });

const L2: F = (t, us) => lesson(`
# Parts of a unit
Not every length has a whole number of ${t("meters", "feet")}. What is left over is a fraction.
- ${t(lenM, len)}
${t("1 meter has 100 centimeters. So 1 centimeter is 1/100 of a meter, and 31 centimeters are 31/100 of a meter.", "1 foot has 12 inches. So 1 inch is 1/12 of a foot, and 7 inches are 7/12 of a foot.")}
The bottom number tells how many small units make one big unit.
#example Example 1: To the smaller unit
${t("How many centimeters are 11 3/4 meters?\n1. The whole meters: 11 × 100 = 1,100.\n2. The part: 3/4 of 100 is 75.\n3. Add: 1,100 + 75 = **1,175** centimeters.", "How many inches are 11 3/4 feet?\n1. The whole feet: 11 × 12 = 132.\n2. The part: 3/4 of 12 is 9.\n3. Add: 132 + 9 = **141** inches.")}
#example Example 2: To the bigger unit
${t("A rope is 1,340 centimeters long. Take out the whole meters: 13 meters are 1,300 centimeters. 40 centimeters are left. 40/100 = 2/5. So it is **13 2/5** meters long.", "A rope is 164 inches long. Take out the whole feet: 13 feet are 156 inches. 8 inches are left. 8/12 = 2/3. So it is **13 2/3** feet long.")}
#example Example 3: Put lengths in order
${t("3/4 meter, 70 centimeters, and 720 millimeters: in millimeters they are 750, 700, and 720. So 70 centimeters are the shortest.", "3/4 foot, 10 inches, and 1/3 yard: in inches they are 9, 10, and 12. So 3/4 foot is the shortest.")}
#example Example 4: Two boards
${t("A board is 11 1/2 meters long. Another one is 30 centimeters longer. How long are both together, in meters?\n1. 30 centimeters are 30/100 = 3/10 of a meter.\n2. Both boards without the extra part: 2 × 11 1/2 = 23.\n3. Add the extra part once: **23 3/10** meters.", "A board is 11 1/2 feet long. Another one is 5 inches longer. How long are both together, in feet?\n1. 5 inches are 5/12 of a foot.\n2. Both boards without the extra part: 2 × 11 1/2 = 23.\n3. Add the extra part once: **23 5/12** feet.")}
#watch Watch out
${t("7 centimeters are 7/100 of a meter, not 7/10.", "7 inches are 7/12 of a foot, not 7/10.")} Do not count by tens when the unit does not go by tens.
#check Check yourself
Go back to the small unit. Do you get the same number as at the start?
#sum Remember
- Left over ÷ how many make one whole: that is the fraction.
- Write the fraction in simplest form.
- A longer piece in a story: add the extra part only once.`, { "Parts of a unit": us ? table("feet", "inches", 12) : table("meters", "centimeters", 100) });

const V1: F = (t, us) => lesson(`
# Full measures
Milk, juice, and water are measured with ${t("liters and milliliters", "gallons, quarts, pints, cups, and fluid ounces")}.
- ${t(volM, vol)}
${t("A big bottle of water often holds 1 or 2 liters. A teaspoon holds about 5 milliliters.", "Think of a big jug of milk: 1 gallon. It fills 4 quart bottles, and each quart fills 4 cups.")}
To a bigger unit: divide. To a smaller unit: multiply.
#example Example 1: To the bigger unit
${t("A tank has 117,000 milliliters of water. 117,000 ÷ 1,000 = **117** liters.", "A tank has 404 quarts of water. 404 ÷ 4 = **101** gallons.")}
#example Example 2: Two units in one amount
${t("21 liters 30 milliliters: 21 × 1,000 = 21,000, and 21,000 + 30 = **21,030** milliliters. Mind the zero in the hundreds place.", "21 gallons 3 quarts: 21 × 4 = 84, and 84 + 3 = **87** quarts.")}
#example Example 3: Share it
${t("4 liters 400 milliliters of soup go into 11 bowls. That is 4,400 milliliters, and 4,400 ÷ 11 = **400** milliliters for each bowl.", "5 cups 4 fluid ounces of soup go into 11 small bowls. That is 5 × 8 + 4 = 44 fluid ounces, and 44 ÷ 11 = **4** fluid ounces for each bowl.")}
#example Example 4: The same for both
${t("One jug has 14 liters 300 milliliters, and the other one has 13 liters 100 milliliters. How much must be poured over, so that both have the same?\n1. 14,300 − 13,100 = 1,200 milliliters is the difference.\n2. Do not pour all of it! The first jug loses what the other one gets. So pour half of it: 1,200 ÷ 2 = **600** milliliters.\n3. Check: 14,300 − 600 = 13,700 and 13,100 + 600 = 13,700.", "One jug has 15 quarts 3 cups, and the other one has 10 quarts 1 cup. How much must be poured over, so that both have the same?\n1. In cups: 63 and 41. The difference is 63 − 41 = 22 cups.\n2. Do not pour all of it! The first jug loses what the other one gets. So pour half of it: 22 ÷ 2 = **11** cups.\n3. Check: 63 − 11 = 52 and 41 + 11 = 52.")}
#watch Watch out
${t("There are 1,000 milliliters in 1 liter, not 100.", "1 quart is 2 pints, but 1 gallon is 4 quarts. Do not always use the same number.")}
#check Check yourself
More units or fewer? Fewer big ones, more small ones.
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- Share or subtract only when all amounts have the same unit.
- One big unit can be opened into small ones.`, { "Full measures": us ? table("gallons", "cups", 16) : table("liters", "milliliters", 1000) });

const V2: F = (t, us) => lesson(`
# Parts of a full measure
Recipes and bottles often have amounts such as ${t("3/4 liter", "3/4 cup")}.
- ${t(volM, vol)}
To find the small units in a fraction, divide by the bottom number, then multiply by the top number.
${t("3/4 of 1,000: 1,000 ÷ 4 = 250, and 3 × 250 = 750 milliliters.", "3/4 of a gallon is 3/4 of 16 cups: 16 ÷ 4 = 4, and 3 × 4 = 12 cups.")}
#example Example 1: A mixed number
${t("11 1/5 liters: the whole liters are 11,000 milliliters, and 1/5 of 1,000 is 200. Together: **11,200** milliliters.", "11 1/4 gallons: the whole gallons are 11 × 16 = 176 cups, and 1/4 of 16 is 4. Together: **180** cups.")}
#example Example 2: To the bigger unit
${t("21,750 milliliters: take out 21 liters. 750 milliliters are left, and 750/1,000 = 3/4. So it is **21 3/4** liters.", "87 quarts: take out 21 gallons, or 84 quarts. 3 quarts are left, and that is 3/4 of a gallon. So it is **21 3/4** gallons.")}
#example Example 3: Between two amounts
${t("Is 290 milliliters more than 1/4 liter? 1/4 liter is 250 milliliters. Yes, it is 40 milliliters more.", "Is 5 cups more than 1/4 gallon? 1/4 gallon is 4 cups. Yes, it is 1 cup more.")}
#example Example 4: Some of it is used
${t("A tank has 14 liters of juice. 11 bottles of 1/2 liter are filled. How many glasses of 170 milliliters can be filled with the rest?\n1. The bottles: 11 × 1/2 = 5 1/2 liters, or 5,500 milliliters.\n2. The rest: 14,000 − 5,500 = 8,500 milliliters.\n3. The glasses: 8,500 ÷ 170 = **50**.", "A tank has 14 gallons of juice. 11 bottles of 1/2 gallon are filled. How many jars of 4 cups can be filled with the rest?\n1. The bottles: 11 × 1/2 = 5 1/2 gallons, or 88 cups.\n2. The rest: 14 × 16 − 88 = 136 cups.\n3. The jars: 136 ÷ 4 = **34**.")}
#watch Watch out
${t("50 milliliters are not 1/2 of a liter. 1/2 liter is 500 milliliters.", "3 pints are not 3/10 of a gallon. 1 gallon has 8 pints, so they are 3/8 of a gallon.")}
#check Check yourself
Round the amount first. Is your answer close to it?
#sum Remember
- Whole part and fraction part: change both, then add.
- Small units left over: they go on top, and one whole goes at the bottom.
- In a story, change the unit once, then go on in the small unit.`, { "Parts of a full measure": { kind: "strip", k: 4, size: us ? 4 : 250, total: us ? 16 : 1000 } });

const W1: F = (t, us) => lesson(`
# Heavy and light units
${t("Light things are measured in grams, heavy things in kilograms. Very light things, such as a pinch of salt, are measured in milligrams.", "Light things are measured in ounces, heavier things in pounds, and trucks or ships in tons.")}
- ${t(weiM, wei)}
${t("A paper clip has a mass of about 1 gram. A liter of water has a mass of 1 kilogram.", "A slice of bread weighs about 1 ounce. A loaf weighs about 1 pound.")}
#example Example 1: To the bigger unit
${t("118,000 grams of sand: 118,000 ÷ 1,000 = **118** kilograms.", "1,616 ounces of sand: 1,616 ÷ 16 = **101** pounds.")}
#example Example 2: Two units in one amount
${t("31 kilograms 9 grams: 31,000 + 9 = **31,009** grams. Not 319 and not 3,109!", "31 pounds 9 ounces: 31 × 16 = 496, and 496 + 9 = **505** ounces. Not 319!")}
#example Example 3: How many bags?
${t("13 kilograms of rice are packed into bags of 325 grams. 13,000 ÷ 325 = **40** bags.", "13 pounds of rice are packed into bags of 13 ounces. 13 × 16 = 208, and 208 ÷ 13 = **16** bags.")}
#example Example 4: The box counts, too
${t("A box with 11 equal cans has a mass of 5 kilograms 200 grams. The empty box has a mass of 250 grams. What is the mass of one can?\n1. All in grams: 5,200.\n2. Without the box: 5,200 − 250 = 4,950.\n3. One can: 4,950 ÷ 11 = **450** grams.", "A box with 11 equal cans weighs 9 pounds 15 ounces. The empty box weighs 5 ounces. How much does one can weigh?\n1. All in ounces: 9 × 16 + 15 = 159.\n2. Without the box: 159 − 5 = 154.\n3. One can: 154 ÷ 11 = **14** ounces.")}
If you divide before you take the box away, every can gets a piece of the box.
#watch Watch out
${t("1 kilogram is 1,000 grams, not 100.", "1 pound is 16 ounces. Do not take 12: that is for feet and inches. And 1 ton is 2,000 pounds, not 1,000.")}
#check Check yourself
Put your answer back into the story: the cans and the box together must give the amount from the beginning.
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- First write everything in the small unit.
- Take away what is not part of the things you count.`, { "Heavy and light units": us ? table("pounds", "ounces", 16) : table("kilograms", "grams", 1000) });

const W2: F = (t, us) => lesson(`
# Parts of a heavy unit
${t("A kilogram has 1,000 grams. Half a kilogram is 500 grams, and a fourth is 250 grams.", "A pound has 16 ounces. Half a pound is 8 ounces, and a fourth is 4 ounces.")}
- ${t(weiM, wei)}
#example Example 1: To the smaller unit
${t("A bag has a mass of 11 3/8 kilograms. 1/8 of 1,000 is 125, so 3/8 is 375. Together: 11,000 + 375 = **11,375** grams.", "A bag weighs 11 3/8 pounds. 1/8 of 16 is 2, so 3/8 is 6. Together: 176 + 6 = **182** ounces.")}
#example Example 2: To the bigger unit
${t("A stone has a mass of 13,600 grams. Take out 13 kilograms. 600 grams are left: 600/1,000 = 3/5. So it is **13 3/5** kilograms.", "A stone weighs 220 ounces. Take out 13 pounds, or 208 ounces. 12 ounces are left: 12/16 = 3/4. So it is **13 3/4** pounds.")}
#example Example 3: Between two amounts
${t("Which whole hundreds of grams lie between 1/2 and 3/4 kilogram? 1/2 kilogram is 500 grams, and 3/4 kilogram is 750 grams. So 600 and 700 grams do.", "Which whole ounces lie between 1/2 and 3/4 pound? 1/2 pound is 8 ounces, and 3/4 pound is 12 ounces. So 9, 10, and 11 ounces do.")}
#example Example 4: A part of it is the box
${t("A crate of plums has a mass of 11 1/5 kilograms. 1/7 of this is the crate. How many grams of plums are in it?\n1. 11 1/5 kilograms are 11,200 grams.\n2. The crate: 11,200 ÷ 7 = 1,600 grams.\n3. The plums: 11,200 − 1,600 = **9,600** grams.", "A crate of plums weighs 15 3/4 pounds. 1/7 of this is the crate. How many ounces of plums are in it?\n1. 15 3/4 pounds are 240 + 12 = 252 ounces.\n2. The crate: 252 ÷ 7 = 36 ounces.\n3. The plums: 252 − 36 = **216** ounces.")}
You can also say: the plums are 6 of 7 equal parts.
#watch Watch out
${t("50 grams are not 1/2 kilogram. 50/1,000 = 1/20.", "5 ounces are not 1/2 pound. 1/2 pound is 8 ounces.")}
#check Check yourself
The fraction must be less than 1. If it is not, there is one more whole ${t("kilogram", "pound")} in it.
#sum Remember
- Bottom number: how many small units make one whole.
- Change the whole part and the fraction part, then add.
- "1/7 of this" means: divide by 7.`, { "Parts of a heavy unit": { kind: "strip", k: 4, size: us ? 4 : 250, total: us ? 16 : 1000 } });

const l1: F = (t, us) => lesson(`
# ${t("Powers of ten at work", "One step or two")}
- ${t(lenM, len)}
${t("All these numbers are powers of ten: 10 = 10¹, 100 = 10², 1,000 = 10³. So you can write a change of units with an exponent. From kilometers to meters: × 10³. From millimeters to centimeters: ÷ 10¹.", "Sometimes one step is enough, and sometimes you need two. From yards to inches: first yards to feet (× 3), then feet to inches (× 12). On the way back: ÷ 12, then ÷ 3.")}
#example Example 1: ${t("With an exponent", "Two steps")}
${t("107 meters in centimeters: 107 × 10² = **10,700**. The digits move 2 places to the left.", "111 yards in inches: 111 × 3 = 333 feet, and 333 × 12 = **3,996** inches.")}
#example Example 2: Add first, then change
${t("Two parts of a path are 64,300 and 37,700 meters long. 64,300 + 37,700 = 102,000, and 102,000 ÷ 1,000 = **102** kilometers.", "Two ropes are 619 and 593 inches long. 619 + 593 = 1,212, and 1,212 ÷ 12 = **101** feet.")}
#example Example 3: Between two whole numbers
${t("Between which whole meters does 1,385 centimeters lie? 13 meters are 1,300, and 14 meters are 1,400 centimeters. So it lies between 13 and 14 meters. 15 centimeters are missing to 14 meters.", "Between which whole feet does 165 inches lie? 13 feet are 156, and 14 feet are 168 inches. So it lies between 13 and 14 feet. 3 inches are missing to 14 feet.")}
#example Example 4: All the way around
${t("A field is 11 meters 20 centimeters long, and its width is 2 meters less. How far is it around the field, in centimeters?\n1. Length: 1,120 centimeters.\n2. Width: 1,120 − 200 = 920 centimeters.\n3. One long and one short side: 1,120 + 920 = 2,040.\n4. There are two of each: 2 × 2,040 = **4,080** centimeters.", "A field is 31 feet 4 inches long, and its width is 2 feet less. How far is it around the field, in inches?\n1. Length: 31 × 12 + 4 = 376 inches.\n2. Width: 376 − 24 = 352 inches.\n3. One long and one short side: 376 + 352 = 728.\n4. There are two of each: 2 × 728 = **1,456** inches.")}
#watch Watch out
"2 ${t("meters", "feet")} less" is not the width. It is only the difference. Work out the width first.
#check Check yourself
${t("Count the zeros: × 1,000 and × 10³ must give the same.", "Go back: divide where you multiplied. Do you get the first number again?")}
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- ${t("10¹, 10², 10³: the exponent tells how many places the digits move.", "For two steps, write down the unit after each step.")}
- Add and subtract only in the same unit.`, { [t("Powers of ten at work", "One step or two")]: us ? table("yards", "inches", 36) : table("kilometers", "meters", 1000) });

const l2: F = (t, us) => lesson(`
# Lengths with a decimal point
- ${t(lenM, len)}
${t("Each change of units multiplies or divides by 10, 100, or 1,000. The digits stay the same. Only the decimal point moves: 1 place for 10, 2 places for 100, 3 places for 1,000.\nTo a smaller unit, the number gets greater: the point moves to the right. To a bigger unit, it moves to the left.", "A decimal part of a foot is a part of 12 inches, not of 10 inches. 0.5 foot is half of 12 inches: 6 inches. 0.25 foot is a fourth of 12 inches: 3 inches.\nTo a smaller unit, multiply by 12 (or 3, or 36). To a bigger unit, divide.")}
#example Example 1: To the smaller unit
${t("13.07 meters in centimeters: the point moves 2 places to the right. That is **1,307** centimeters.", "13.25 feet in inches: 13 × 12 = 156, and 0.25 of 12 is 3. That is **159** inches.")}
#example Example 2: To the bigger unit
${t("58 meters in kilometers: the point moves 3 places to the left. Fill the empty place with a zero: **0.058** kilometers.", "174 inches in feet: 14 feet are 168 inches. 6 inches are left, and that is half a foot: **14.5** feet.")}
#example Example 3: Two units in one length
${t("11 meters 4 centimeters are 11.04 meters. The 4 stands in the hundredths place, because 1 centimeter is 1 hundredth of a meter.", "11 feet 9 inches are 11.75 feet, because 9 inches are 9/12 = 3/4 of a foot.")}
#example Example 4: There and back
${t("Ben walks 1.1 kilometers to the park and the same way back, 3 times a week. Eva walks 4,900 meters in a week. How many kilometers more does Ben walk?\n1. There and back 3 times: that is 6 ways. 6 × 1.1 = 6.6 kilometers.\n2. Eva: 4,900 meters are 4.9 kilometers.\n3. 6.6 − 4.9 = **1.7** kilometers.", "Ben walks 1.25 miles to the park and the same way back, 3 times a week. Eva walks 9,680 yards in a week. How many miles more does Ben walk?\n1. There and back 3 times: that is 6 ways. 6 × 1.25 = 7.5 miles.\n2. Eva: 9,680 ÷ 1,760 = 5.5 miles.\n3. 7.5 − 5.5 = **2** miles.")}
#watch Watch out
${t("5 centimeters are 0.05 meter, not 0.5 meter.", "2 feet 5 inches are not 2.5 feet. 2.5 feet are 2 feet 6 inches.")}
#check Check yourself
Smaller unit: the number must be greater. Bigger unit: the number must be less.
#sum Remember
- ${t("10, 100, 1,000: the point moves 1, 2, or 3 places.", "Decimal parts of a foot: multiply them by 12.")}
- ${t("Zeros fill the empty places.", "Inches left over: divide them by 12.")}
- Look for words such as "and back": they double the way.`, { "Lengths with a decimal point": us ? table("feet", "inches", 12) : table("meters", "centimeters", 100) });

const v1: F = (t, us) => lesson(`
# ${t("Liters and milliliters", "Small and big measures")}
- ${t(volM, vol)}
${t("1,000 is 10³. So from liters to milliliters you multiply by 10³, and from milliliters to liters you divide by 10³.", "From gallons to cups there are two steps: gallons to quarts (× 4), then quarts to cups (× 4). On the way back, divide two times.")}
#example Example 1: ${t("With an exponent", "Two steps")}
${t("113 liters: 113 × 10³ = **113,000** milliliters.", "23 gallons: 23 × 4 = 92 quarts, and 92 × 4 = **368** cups.")}
#example Example 2: Many equal amounts
${t("44 glasses hold 250 milliliters each. 44 × 250 = 11,000, and 11,000 ÷ 1,000 = **11** liters.", "88 glasses hold 2 cups each. 88 × 2 = 176, and 176 ÷ 16 = **11** gallons.")}
Multiply first, then change the unit. So you have only whole numbers.
#example Example 3: What is missing?
${t("A bucket holds 13 liters. There are 11 liters 200 milliliters in it. Up to 12 liters 800 milliliters are missing, and then 1 more liter: **1,800** milliliters.", "A bucket holds 13 quarts. There are 11 quarts 3 cups in it. Up to 12 quarts 1 cup is missing, and then 1 more quart: **5** cups.")}
#example Example 4: Two hoses
${t("A pool holds 99 liters. One hose brings 5,000 milliliters each minute, and another one brings 4,000 milliliters. Both are open. When is the pool full?\n1. Together they bring 5,000 + 4,000 = 9,000 milliliters each minute.\n2. That is 9 liters each minute.\n3. 99 ÷ 9 = **11** minutes.", "A pool holds 99 gallons. One hose brings 20 quarts each minute, and another one brings 16 quarts. Both are open. When is the pool full?\n1. Together they bring 20 + 16 = 36 quarts each minute.\n2. That is 9 gallons each minute.\n3. 99 ÷ 9 = **11** minutes.")}
Two hoses are faster than one. So the time must be shorter than with one hose.
#watch Watch out
Do not add the two times. Add what the hoses bring in one minute.
#check Check yourself
Think of one big bottle. How many of them would your answer fill?
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- Add amounts only in the same unit.
- Two at the same time: add what they do in one minute.`, { [t("Liters and milliliters", "Small and big measures")]: us ? table("gallons", "quarts", 4) : table("liters", "milliliters", 1000) });

const v2: F = (t, us) => lesson(`
# Volumes with a decimal point
- ${t(volM, vol)}
${t("The number is 1,000. So the decimal point moves 3 places: to the right from liters to milliliters, and to the left from milliliters to liters. Zeros fill the empty places.", "A decimal part of a gallon is a part of 4 quarts, 8 pints, or 16 cups. 0.5 gallon is half of it, 0.25 gallon is a fourth, and 0.75 gallon is three fourths.")}
#example Example 1: To the smaller unit
${t("11.06 liters: the point moves 3 places to the right, and a zero fills the last place. That is **11,060** milliliters.", "11.75 gallons in quarts: 11 × 4 = 44, and 0.75 of 4 is 3. That is **47** quarts.")}
#example Example 2: To the bigger unit
${t("85 milliliters: the point moves 3 places to the left: **0.085** liter. That is less than one tenth of a liter.", "90 quarts in gallons: 22 gallons are 88 quarts. 2 quarts are left, and that is half a gallon: **22.5** gallons.")}
#example Example 3: Put volumes in order
${t("0.7 liter, 690 milliliters, and 0.75 liter: in milliliters they are 700, 690, and 750. So 690 milliliters is the least.", "0.5 gallon, 3 pints, and 1.25 quarts: in cups they are 8, 6, and 5. So 1.25 quarts is the least.")}
#example Example 4: Whole bottles only
${t("11 children get 330 milliliters of water each. A bottle holds 1.2 liters. How many bottles are needed?\n1. All together: 11 × 330 = 3,630 milliliters.\n2. One bottle: 1,200 milliliters.\n3. 3 bottles hold 3,600 milliliters: 30 are missing. So you need **4** bottles.", "11 children get 14 fluid ounces of water each. A bottle holds 1.25 quarts. How many bottles are needed?\n1. All together: 11 × 14 = 154 fluid ounces.\n2. One bottle: 1.25 × 32 = 40 fluid ounces.\n3. 3 bottles hold 120: too little. 4 bottles hold 160. So you need **4** bottles.")}
You cannot buy a part of a bottle. So go up to the next whole number.
#watch Watch out
${t("3 liters 50 milliliters are 3.05 liters, not 3.5 liters.", "3 gallons 2 quarts are 3.5 gallons, not 3.2 gallons.")}
#check Check yourself
Would one bottle less be enough? If yes, your answer is too great.
#sum Remember
- ${t("3 places to the right, or 3 places to the left.", "Multiply the decimal part by 4, 8, or 16.")}
- Change everything into the small unit, then calculate.
- Things you can only buy whole: go up to the next whole number.`, { "Volumes with a decimal point": us ? table("gallons", "quarts", 4) : table("liters", "milliliters", 1000) });

const w1: F = (t, us) => lesson(`
# ${t("Grams by the thousand", "Ounces, pounds, tons")}
- ${t(weiM, wei)}
${t("Both steps are 1,000, and 1,000 is 10³. So kilograms to grams is × 10³, and grams to kilograms is ÷ 10³.", "From tons to ounces there are two steps: tons to pounds (× 2,000), then pounds to ounces (× 16). On the way back, divide two times.")}
#example Example 1: ${t("With an exponent", "Two steps")}
${t("109 kilograms: 109 × 10³ = **109,000** grams.", "11 tons: 11 × 2,000 = 22,000 pounds, and 22,000 × 16 = **352,000** ounces.")}
#example Example 2: Add, then change
${t("Two sacks have masses of 48,600 and 53,400 grams. 48,600 + 53,400 = 102,000, and that is **102** kilograms.", "Two sacks weigh 777 and 839 ounces. 777 + 839 = 1,616, and 1,616 ÷ 16 = **101** pounds.")}
#example Example 3: What is missing?
${t("You need 13 kilograms of flour and have 11 kilograms 150 grams. 850 grams are missing to 12 kilograms, and then 1 kilogram more: **1,850** grams.", "You need 13 pounds of flour and have 11 pounds 5 ounces. 11 ounces are missing to 12 pounds, and then 1 pound more: **27** ounces.")}
#example Example 4: How many times as heavy?
${t("A watermelon is 10 times as heavy as a lemon. Together they have a mass of 1 kilogram 430 grams. What is the mass of the watermelon?\n1. Think of equal parts. The lemon is 1 part, and the watermelon is 10 parts. Together: 11 parts.\n2. 1,430 ÷ 11 = 130 grams is one part.\n3. The watermelon: 10 × 130 = **1,300** grams.", "A watermelon is 10 times as heavy as a pear. Together they weigh 4 pounds 13 ounces. How much does the watermelon weigh?\n1. Think of equal parts. The pear is 1 part, and the watermelon is 10 parts. Together: 11 parts.\n2. 4 × 16 + 13 = 77 ounces, and 77 ÷ 11 = 7 ounces is one part.\n3. The watermelon: 10 × 7 = **70** ounces.")}
#watch Watch out
"10 times as heavy" makes 11 parts together, not 10. Do not forget the small thing.
#check Check yourself
Add both things again. Do you get the amount in the story?
#sum Remember
- To a bigger unit: divide. To a smaller unit: multiply.
- Same unit first, then add or subtract.
- "Times as heavy": count the equal parts.`, { [t("Grams by the thousand", "Ounces, pounds, tons")]: us ? table("pounds", "ounces", 16) : table("kilograms", "grams", 1000) });

const w2: F = (t, us) => lesson(`
# ${t("Masses with a decimal point", "Weights with a decimal point")}
- ${t(weiM, wei)}
${t("The decimal point moves 3 places: to the right for a smaller unit, and to the left for a bigger one. 0.1 kilogram is 100 grams, 0.01 kilogram is 10 grams, and 0.001 kilogram is 1 gram.", "A decimal part of a pound is a part of 16 ounces, not of 10. 0.5 pound is 8 ounces, 0.25 pound is 4 ounces, and 0.125 pound is 2 ounces.")}
#example Example 1: To the smaller unit
${t("11.03 kilograms: 3 places to the right. That is **11,030** grams.", "11.25 pounds: 11 × 16 = 176, and 0.25 of 16 is 4. That is **180** ounces.")}
#example Example 2: To the bigger unit
${t("95 grams: 3 places to the left, with a zero in the tenths place: **0.095** kilogram.", "216 ounces: 13 pounds are 208 ounces. 8 ounces are left, and that is half a pound: **13.5** pounds.")}
#example Example 3: Compare
${t("Which is heavier, 1.3 kilograms or 1,290 grams? 1.3 kilograms are 1,300 grams. That is 10 grams more.", "Which is heavier, 1.5 pounds or 23 ounces? 1.5 pounds are 24 ounces. That is 1 ounce more.")}
#example Example 4: The empty jar
${t("A jar full of jam has a mass of 1.19 kilograms. When half of the jam is eaten, it has a mass of 0.69 kilogram. What is the mass of the empty jar?\n1. What is gone is half of the jam: 1.19 − 0.69 = 0.5 kilogram.\n2. The other half is still in the jar. It has the same mass.\n3. The empty jar: 0.69 − 0.5 = 0.19 kilogram, or **190** grams.", "A jar full of jam weighs 3.25 pounds. When half of the jam is eaten, it weighs 2 pounds. How much does the empty jar weigh?\n1. What is gone is half of the jam: 3.25 − 2 = 1.25 pounds.\n2. The other half is still in the jar. It weighs the same.\n3. The empty jar: 2 − 1.25 = 0.75 pound, or **12** ounces.")}
#watch Watch out
${t("2 kilograms 7 grams are 2.007 kilograms, not 2.7 kilograms.", "2 pounds 8 ounces are 2.5 pounds, not 2.8 pounds.")} And when half of the jam is gone, the jar itself is still whole.
#check Check yourself
Empty jar and all the jam together: do they give the full jar?
#sum Remember
- ${t("3 places to the right, or 3 places to the left.", "Multiply the decimal part by 16.")}
- Write all amounts in one unit before you compare them.
- The difference between full and half full is half of what was in it.`, { [t("Masses with a decimal point", "Weights with a decimal point")]: us ? table("pounds", "ounces", 16) : table("kilograms", "grams", 1000) });

const tm: F = () => lesson(`
# Sixty, not a hundred
- 1 minute (min) = 60 seconds (s)
- 1 hour (h) = 60 minutes
- 1 day = 24 hours
- 1 week = 7 days
Time does not go by tens. Half an hour is 30 minutes, not 50. One tenth of an hour is 6 minutes, because 60 ÷ 10 = 6.
#example Example 1: To the smaller unit
How many minutes are 11 3/4 hours? 11 × 60 = 660, and 3/4 of 60 is 45. Together: **705** minutes.
With decimals: 11.3 hours are 11 hours and 3 × 6 = 18 minutes.
#example Example 2: To the bigger unit
665 minutes: 11 hours are 660 minutes. 5 minutes are left, and 5/60 = 1/12. So it is **11 1/12** hours.
#example Example 3: Two steps
How many seconds are 11 hours? 11 hours are 660 minutes, and 660 × 60 = **39,600** seconds.
#example Example 4: Days, hours, minutes
1,500 minutes: 1 day is 24 × 60 = 1,440 minutes. 60 minutes are left. So it is 1 day 1 hour.
#example Example 5: With breaks
There are 8 songs in a concert. Each one takes 1/10 hour, and between two songs there is a break of 2 minutes. How long is it from the first song to the end of the last one?
1. One song: 1/10 of 60 is 6 minutes. All songs: 8 × 6 = 48 minutes.
2. How many breaks? After the last song there is no break. So there are 7 breaks: 7 × 2 = 14 minutes.
3. Together: 48 + 14 = **62** minutes.
Draw it: song, break, song, break, song … It begins and ends with a song.
#watch Watch out
1 hour 20 minutes is not 1.2 hours. 0.2 hour is only 12 minutes.
#check Check yourself
Is your answer a sensible time? A song cannot take 6 hours.
#sum Remember
- 60 seconds, 60 minutes, 24 hours, 7 days.
- Fractions and decimals of an hour: take the part of 60.
- Between things in a row there is one break less than things.`, { "Sixty, not a hundred": table("hours", "minutes", 60) });

const sa: F = (t, us) => lesson(`
# Change, then solve
Long stories mix their units. Here is a plan:
1. Read the end. Which unit does the question ask for?
2. Write down what you know, with its units.
3. Change the units so that they match.
4. Calculate step by step.
#example Example 1: A price for a part
${t("Nuts cost $22 for each kilogram. You buy 1,500 grams. That is 1 1/2 kilograms: 22 + 11 = **33** dollars.", "Nuts cost $22 for each pound. You buy 24 ounces. That is 1 1/2 pounds: 22 + 11 = **33** dollars.")}
#example Example 2: Equal pieces
${t("41 pieces of 55 centimeters are 41 × 55 = 2,255 centimeters, or 22 meters 55 centimeters.", "41 pieces of 14 inches are 41 × 14 = 574 inches, or 47 feet 10 inches.")}
Work in the small unit as long as you can. Then the numbers stay whole.
#example Example 3: How long does it take?
${t("A turtle walks 4 meters each minute. How long does it need for 220 meters, there and back? There and back: 440 meters. 440 ÷ 4 = **110** minutes.", "A turtle walks 4 yards each minute. How long does it need for 220 yards, there and back? There and back: 440 yards. 440 ÷ 4 = **110** minutes.")}
#example Example 4: Buy whole cans
${t("11 chairs need 300 milliliters of paint each. A can holds 1 liter and costs $13. How much does the paint cost?\n1. All the chairs: 11 × 300 = 3,300 milliliters.\n2. 3 cans hold 3,000 milliliters: too little. So 4 cans are needed.\n3. 4 × 13 = **52** dollars.", "11 chairs need 2 cups of paint each. A can holds 1 gallon and costs $26. How much does the paint cost?\n1. All the chairs: 11 × 2 = 22 cups.\n2. 1 can holds 16 cups: too little. So 2 cans are needed.\n3. 2 × 26 = **52** dollars.")}
You must pay for the whole can, also when some paint is left over.
#watch Watch out
Do not round up for each chair. Add all the paint first, because one can is used for several chairs.
#check Check yourself
Read the question once more. Is your answer dollars, minutes, or ${t("grams", "ounces")}?
#sum Remember
- Same unit first, then calculate.
- "There and back" is two times the way.
- Whole cans: go up to the next whole number, then multiply by the price.`, { "Change, then solve": us ? table("pounds", "ounces", 16) : table("kilograms", "grams", 1000) });

const sb: F = (t, us) => lesson(`
# Plan the steps
Before you calculate, think: what is ONE day, ONE shelf, ONE bag? Then: what are ALL of them?
${t("In these stories you need 1 kilogram = 1,000 grams, 1 liter = 1,000 milliliters, 1 meter = 100 centimeters, and 1 hour = 3,600 seconds.", "In these stories you need 1 pound = 16 ounces, 1 gallon = 16 cups, 1 foot = 12 inches, and 1 hour = 3,600 seconds.")}
#example Example 1: One day, all days
${t("11 goats eat 2 kilograms of hay each, every day. One day: 22 kilograms. 13 days: 22 × 13 = **286** kilograms.", "11 goats eat 4 pounds of hay each, every day. One day: 44 pounds. 13 days: 44 × 13 = **572** pounds.")}
#example Example 2: How many spaces?
${t("11 posts stand in a line, 90 centimeters apart. There are only 10 spaces between them. So the line is 10 × 90 = 900 centimeters, or 9 meters long.", "11 posts stand in a line, 30 inches apart. There are only 10 spaces between them. So the line is 10 × 30 = 300 inches, or 25 feet long.")}
#example Example 3: Two shops
${t("Shop A: 500 grams for $4. Shop B: 2 kilograms for $15. Compare the same amount: 2 kilograms in shop A cost 4 × 4 = 16 dollars. So shop B is cheaper.", "Shop A: 8 ounces for $4. Shop B: 2 pounds for $15. Compare the same amount: 2 pounds in shop A cost 4 × 4 = 16 dollars. So shop B is cheaper.")}
#example Example 4: A machine
${t("A machine fills a cup with 300 grams of yogurt every 4 seconds. How many kilograms is that in 1 hour?\n1. 1 hour is 60 × 60 = 3,600 seconds.\n2. Cups in 1 hour: 3,600 ÷ 4 = 900.\n3. Grams: 900 × 300 = 270,000.\n4. Kilograms: 270,000 ÷ 1,000 = **270**.", "A machine fills a cup with 5 ounces of yogurt every 4 seconds. How many pounds is that in 2 hours?\n1. 2 hours are 2 × 3,600 = 7,200 seconds.\n2. Cups: 7,200 ÷ 4 = 1,800.\n3. Ounces: 1,800 × 5 = 9,000.\n4. Pounds: 9,000 ÷ 16 = **562 1/2**.")}
#watch Watch out
"Every 4 seconds" means: divide the seconds by 4. It does not mean 4 cups in a second.
#check Check yourself
Write a short word next to each number: days, bags, ${t("grams", "ounces")}. Can you say what each step found?
#sum Remember
- First one, then all.
- Change the units where two amounts must match.
- Things in a line: one more thing than spaces.`, { "Plan the steps": us ? table("gallons", "cups", 16) : table("liters", "milliliters", 1000) });

const sc: F = (t, us) => lesson(`
# Say it exactly
"The answer is 12." 12 what? A number without its unit says little. Always say what the number counts, and in which unit.
- ${t(lenM, len)}
Choose the unit that fits. A pen is about ${t("14 centimeters", "6 inches")} long. Nobody says ${t("0.00014 kilometer", "0.0001 mile")}.
#example Example 1: What is left?
${t("A shelf is 3 meters long. Boxes of 43 centimeters stand on it. 300 ÷ 43 is 6, and 6 × 43 = 258. So 6 boxes fit, and 42 centimeters are left. There is no space for one more box.", "A shelf is 10 feet long. Boxes of 23 inches stand on it. 120 ÷ 23 is 5, and 5 × 23 = 115. So 5 boxes fit, and 5 inches are left. There is no space for one more box.")}
#example Example 2: Enough, or too little?
${t("You need 11 pieces of 70 centimeters and have 8 meters. 11 × 70 = 770 centimeters, and you have 800. It is enough: 30 centimeters are left over.", "You need 11 pieces of 7 inches and have 6 feet. 11 × 7 = 77 inches, and you have only 72. It is not enough: 5 inches are missing.")}
#example Example 3: Find the first mistake
Read the work line by line. Ask at each line: is the number of small units right? Is the step right? Stop at the first wrong line.
#example Example 4: Equal spaces
${t("Two windows, each 110 centimeters wide, are in a wall of 5 meters 50 centimeters. All the spaces are equal: between the windows and at both ends. How wide is each space?\n1. The windows: 2 × 110 = 220 centimeters.\n2. What is left: 550 − 220 = 330 centimeters.\n3. Count the spaces: left end, middle, right end. That is 3.\n4. 330 ÷ 3 = **110** centimeters.", "Two windows, each 39 inches wide, are in a wall of 14 feet. All the spaces are equal: between the windows and at both ends. How wide is each space?\n1. The windows: 2 × 39 = 78 inches.\n2. What is left: 168 − 78 = 90 inches.\n3. Count the spaces: left end, middle, right end. That is 3.\n4. 90 ÷ 3 = **30** inches.")}
#watch Watch out
With a space at both ends, there is one more space than things. Without them, there is one less. Make a small drawing.
#check Check yourself
Put the things and the spaces together again. Do you get the whole length?
#sum Remember
- Say the number, the unit, and what it counts.
- Say exactly how much is left or missing.
- Count the spaces in a drawing.`, { "Say it exactly": us ? table("feet", "inches", 12) : table("meters", "centimeters", 100) });

const all = { L1, L2, V1, V2, W1, W2, l1, l2, v1, v2, w1, w2, tm, sa, sb, sc };
const make = (us: boolean) => Object.fromEntries(Object.entries(all).map(([k, f]) => [k, f((m, u) => (us ? u : m), us)])) as Record<keyof typeof all, IntroPart[]>;
export const INTRO12 = make(false), INTRO12_US = make(true);
