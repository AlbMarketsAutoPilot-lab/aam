import { lesson } from "../intro";

function guide(
  title: string,
  body: string,
  examples: [string, string, string, string, string, string, string],
  check: string,
) {
  return lesson(
    [
      "# " + title,
      body,
      ...examples.map((line, i) => {
        const [heading, text] = line.split("|");
        return "#example Example " + (i + 1) + ": " + heading + "\n" + text;
      }),
      "#check Check your reasoning",
      check,
    ].join("\n"),
  );
}

const deviation =
  "Start by finding the arithmetic mean. Subtract it from every observation to get signed deviations. They sum to zero, so their average cannot describe spread. Square them before adding. Divide this total by the appropriate divisor to obtain variance. Standard deviation is the nonnegative square root of variance.";
const scale =
  "Adding the same constant to every entry moves the mean along with the data. Deviations stay unchanged. Multiplication scales standard deviation by the absolute value of the multiplier and variance by its square.";
const confidence =
  "For independent observations from a normal population with known standard deviation, divide that deviation by the square root of the sample size. This gives the standard error of the sample mean. Multiply the standard error by the supplied positive critical value to obtain the margin of error. Center the interval at the sample mean.";
export const intro = {
  "11.1": guide(
    "What varies across the group?",
    "A statistical question asks about a group and anticipates differences among its members. Each record describes one individual. A variable is a field that can take different values across records. Look at what a value means before deciding how to use it. A number can serve as a label or represent a quantity.",
    [
      "Find the variation|A library asks how many books each visitor borrows. Different visitors can report different counts, so a distribution of answers matters.",
      "Spot a fixed fact|How many branches does this library have today? One total answers the question. It does not ask how branches differ.",
      "Separate labels from counts|Branch code 17 identifies a location. Adding branch codes is meaningless. Adding borrowing counts gives a meaningful total.",
      "Classify observations|A visitor can borrow four or five books, with no count between them. Counts are discrete. A continuous measurement can fall between adjacent scale marks.",
      "Choose the group|A librarian interviews 18 of 300 visitors to describe all visitors. The 18 form the sample. All 300 form the target population.",
      "Read prediction carefully|Use past visits to predict future borrowing. Past visits explain the prediction and borrowing is the response. A relationship alone cannot establish cause.",
      "Read a study record|A librarian predicts visits from loans and records branch code. Loans are the explanatory count, visits are the response count and branch code is categorical. Asking how visits vary across branches anticipates variation.",
    ],
    "Name the individual, the target group and the fields. State which field is used to predict which outcome before assigning the roles.",
  ),
  "11.2.1": guide(
    "Whose views reach the survey?",
    "A sample is biased when its selection process systematically favors some outcomes. Increasing its size can leave the bias intact. Compare the people who can enter the sample with the target population. Then ask who chooses to participate and which selected people actually answer. A uniform random draw from a complete list gives each individual the same chance.",
    [
      "Notice omissions|A reader survey uses only the adult register. Younger readers cannot enter. This gap in the list creates undercoverage.",
      "Notice self-selection|A public link invites comments about library hours. Those with strong opinions may volunteer more often. This is voluntary response bias.",
      "Trace missing replies|Staff randomly select readers and contact them. If dissatisfied readers rarely reply, nonresponse may make satisfaction look too high.",
      "Preserve representation|Families account for 30% of accounts. In a proportional sample of 60 accounts, reserve 18 places for families and randomly select within groups.",
      "Weight rates|Suppose 60% of families and 20% of others want a reading room. With a 30% family share, contributions are 18 and 14 percentage points. Total support is 32%.",
      "Measure bias|A half-family sample predicts 40% support. Subtract the population rate of 32% to find an upward bias of eight percentage points.",
      "Compare plans|A 20% family share predicts 28% support. A 55% share predicts 42%. The first misses by four points downward and the second by ten upward. The first has less absolute bias.",
    ],
    "Multiply each support rate by its group fraction and add. Check that the result lies between the two rates.",
  ),
  "11.2.2": guide(
    "What can a comparison establish?",
    "An observational study records existing choices. In an experiment the researcher assigns a treatment. Compare the response under different conditions, including a control or usual treatment when appropriate. A confounder is a factor related to both treatment assignment and outcome. Random assignment reduces systematic imbalance. Random sampling addresses a separate question about whom a result represents.",
    [
      "Name the roles|Compare two puzzle layouts by recording correct solutions. Layout is the treatment factor. The number correct is the response.",
      "Check for choice|Players select a layout. Experts may prefer a difficult layout and also solve more puzzles. Expertise can confound an observational comparison.",
      "Hold conditions fixed|Assign layouts by coin flip and give identical puzzles. Different puzzles could explain a gap even if layouts had no effect.",
      "Blind the scoring|Remove layout names from answer sheets. A scorer who cannot identify the treatment has less opportunity to favor one group.",
      "Limit the conclusion|Randomly assigned volunteers can provide evidence of cause among participants. A random survey of all players can support broader associations without proving causation.",
      "Make pairs|Match 22 players by experience. There are 11 pairs. Use one independent coin flip per pair to give opposite layouts to the two players.",
      "Control two differences|Prior performance and familiarity may both matter. Pair players with similar records on both. Randomize within each pair, keep puzzles identical and compare outcomes within pairs.",
    ],
    "Trace recruitment and treatment allocation separately. Look for any condition besides the intended treatment that changes consistently between groups.",
  ),
  "11.3.1": guide(
    "Measure spread across a whole population",
    deviation +
      " For a complete population divide by the full count. For comparison, sample variance uses one fewer. " +
      scale,
    [
      "Choose a center|The complete list 14, 18, 22 averages 18. Its signed deviations are −4, zero and 4. Their sum vanishes.",
      "Square distances|The outer deviations each contribute 16. The central value contributes zero. The sum of squared deviations is 32.",
      "Use the full count|For values 10 and 14 the mean is 12. Divide eight by two to find variance four. The standard deviation is two.",
      "Change scale|Add nine to both values. Their spread stays two. Then multiply both by seven. The new standard deviation is fourteen.",
      "Reverse the process|A population of five has standard deviation two. Square two to get four and multiply by five to recover a squared total of twenty.",
      "Compare conventions|For the same five observations treated as a sample, divide twenty by four. Sample variance exceeds population variance by one.",
      "Recover missing entries|Four values average 20 with variance 4.5. Two are 18. The remaining deviations sum to four. Their squares total eighteen minus eight, or ten. Twice ten minus four squared gives a squared difference of four. The deviations differ by two. Half their sum plus half their difference gives three, so the larger value is 23.",
    ],
    "For deviations a and b, expanding the squares gives (a − b)² = 2(a² + b²) − (a + b)². A zero difference means equal values.",
  ),
  "11.3.2": guide(
    "Estimate spread from a sample",
    deviation +
      " Estimating the mean from the observations leaves one less independent deviation than the sample size. Once the others are known, the last must balance their sum. Divide by the count minus one to estimate population variance. " +
      scale,
    [
      "Count independent deviations|Five observations give four degrees of freedom. Use four for sample variance and five for population variance on this same list.",
      "Find the mean|For sample values 9, 11 and 13 the mean is 11. The deviations are −2, zero and 2.",
      "Compute sample spread|Squares four, zero and four total eight. Divide by two for variance four. The square root gives standard deviation two.",
      "Transform observations|Subtract six from every observation. Spread stays two. Multiplying the resulting values by seven gives standard deviation fourteen.",
      "Recover a total|A sample of five with standard deviation two has variance four. Multiplying by four degrees of freedom gives a total of sixteen. Adding an observation at the mean leaves the center and total fixed. The new divisor is five, so variance becomes 3.2.",
      "Compare divisors|Dividing sixteen by five instead gives population variance 3.2. Sample variance is larger by 0.8. Keep exact values until the final rounding step.",
      "Fill two gaps|Five observations have known squared contributions totaling eight. The remaining deviations are −2 and 2. Add both squares to get sixteen. Divide by four and take the square root to get two. If just one deviation is missing, take the opposite of the sum of the others before squaring.",
    ],
    "Check that each squared term is nonnegative. A pair of opposite deviations adds to zero before squaring but contributes twice the same square afterward.",
  ),
  "11.4.1": guide(
    "Place a score on a common scale",
    "A normal distribution has a symmetric bell shape centered at its mean. A z-value describes how far a score lies from the mean in standard deviations. Subtract the mean from the observation, then divide by the positive standard deviation. Keep the sign for position and use absolute value for distance. Take the square root first if the problem gives variance.",
    [
      "Read direction|A score of 47 with mean 42 and spread five has signed distance five. Dividing by five places it one standard deviation above average.",
      "Go below average|A score of 32 in that group lies ten below average. Dividing the signed deviation by five gives z = −2. Its mirror lies ten above the mean at 52.",
      "Recognize variance|Variance 25 corresponds to standard deviation five. Dividing a deviation of fifteen by five gives a standardized distance of three.",
      "Compare positions|Subtracting the lower z of −2 from the higher z of one gives a gap of three standard deviations.",
      "Move the center|Add eight to every value. The mean also rises eight. The numerator and denominator of the standardized score stay unchanged.",
      "Reflect the scale|Multiplying every score by −3 triples the spread and reverses direction. A score with z = −2 now has z = 2.",
      "Rank three groups|Compare 51 against mean 42 and spread six, 29 against 30 and two, and 36 against 32 and two. The z-values are 1.5, −0.5 and 2. The third ranks highest, followed by the first and second.",
    ],
    "Use each group's own mean and spread. A larger raw score can occupy a lower relative position.",
  ),
  "11.4.2": guide(
    "Return from z to the original scale",
    "A standardized score is a signed distance expressed in standard deviations. To recover the observation, multiply z by the standard deviation and add the mean. A negative product places the observation below the mean. If two scores belong to one distribution, subtract their equations to cancel the common mean. This leaves the score gap equal to the z gap times the standard deviation.",
    [
      "Recover a distance|At z = 1.5 with spread four, multiply to obtain six. This is a distance above the mean.",
      "Recover a score|For mean 28 and variance sixteen, the spread is four. At z = −2 move eight below the mean to reach twenty.",
      "Recover the center|If twenty is two standard deviations below average and each deviation is four, add eight to recover the mean of 28.",
      "Find the scale|A score of 34 lies six above mean 28. Dividing that difference by its z of 1.5 gives spread four.",
      "Find a width|The region from z = −2 to z = 2 spans four standard deviations. At spread four the width is sixteen.",
      "Interpolate|Scores 20 and 32 have z-values −2 and one. Divide twelve by three for spread four. One step above twenty gives 24 at z = −1.",
      "Recover both parameters|Scores 21 and 36 have z-values −1 and 2. Divide their gap of fifteen by three for spread five. Move one spread above 21 for mean 26. Adding two spreads gives 36 again.",
    ],
    "Keep the subtraction order consistent in both gaps. A negative standard deviation signals that one subtraction was reversed.",
  ),
  "11.4.3": guide(
    "Build an interval around a sample mean",
    confidence +
      " The interval estimates the population mean. It describes uncertainty in an average, so the spread of individual observations needs adjusting. Each endpoint is the same distance from the sample mean. These relationships also let you work backward from incomplete information.",
    [
      "Find standard error|With population spread eight and sixteen observations, divide eight by four. The standard error is two.",
      "Apply the multiplier|Use critical value 1.5. Multiply two by 1.5 to get a margin of three on each side of the center.",
      "Build both limits|A sample mean of 44 gives a lower endpoint of 41 and an upper endpoint of 47. Their difference is six.",
      "Reflect an endpoint|A mean of 32 lies five below the upper endpoint 37. Moving five below the mean gives the lower endpoint 27.",
      "Change the count|Nine times as many observations triple the square root. Divide the original margin of three by three. At mean 44 the new upper endpoint is 45.",
      "Recover the error|Limits 41 and 47 average 44. Halving the width gives three. Divide by critical value 1.5 for a standard error of two.",
      "Recover population spread|An interval from 31 to 39 has margin four. Divide by critical value two to get standard error two. With sixteen observations, multiply by four to recover population spread eight.",
    ],
    "Use the square root of the count in either direction. Confirm that the recovered parameters produce both given endpoints.",
  ),
  "11.4.4": guide(
    "Read a confidence statement",
    "A confidence interval lists plausible values for a fixed population mean under the sampling model. Different random samples produce different intervals. A confidence level describes how often the method captures the true mean over many repetitions. It does not specify where individual observations lie. Precision describes the width of the interval. Accuracy concerns closeness to the true value.",
    [
      "Identify the target|An interval from 24 to 36 estimates an unknown population average. Individual scores may fall well beyond either limit.",
      "Read coverage|For a 90% method used 500 times under its assumptions, expect about 450 intervals to cover the mean and about 50 to miss.",
      "Compare a claim|A proposed mean of 27 lies inside 24 to 36. A proposed mean of 38 falls outside. Inclusion alone does not prove equality.",
      "Improve precision|Quadruple the sample size while keeping confidence and population spread fixed. The standard error halves and the interval becomes half as wide.",
      "Look for bias|A large poll of volunteers gives narrow bounds. People who decline may differ systematically. More responses alone cannot correct that selection process.",
      "Compare widths|Limits 24 and 36 span twelve. Limits 25 and 33 span eight. The second interval is narrower by four and is more precise.",
      "Evaluate two estimates|For intervals 11 to 21 and 14 to 18, the widths are ten and four. The second estimate is more precise. A claim of 20 fits only the first interval.",
    ],
    "Check both bounds, including endpoints unless strict inclusion is requested. Raising confidence while holding other inputs fixed widens the interval.",
  ),
  "11.5": guide(
    "Plan for a target margin",
    confidence +
      " The full width is twice the margin. For a target margin, divide the product of the critical value and population standard deviation by the target. Square that ratio and round up to a whole observation. Keep an exact whole result unchanged.",
    [
      "Read the limits|An interval from 33 to 43 has width ten. Halve it for margin five. Add five to the lower limit for estimate 38.",
      "Build the margin|Population spread ten and sixteen observations give standard error 2.5. A critical value of two gives margin five.",
      "Recover the multiplier|An interval of width ten has margin five. Divide five by standard error 2.5 to recover critical value two.",
      "Increase confidence|Raising the multiplier from two to three scales the margin by 1.5. A margin of five therefore becomes 7.5.",
      "Combine changes|Quadrupling sample size halves the margin. Tripling the multiplier then gives three halves of the original margin.",
      "Set a relative goal|To divide the margin by five, multiply the square root of the count by five. That takes 25 times as many observations in total.",
      "Find the minimum|With spread ten, multiplier two and target three, square the ratio of twenty to three. The result is 400/9, just over 44. Use 45 observations. With only 44 the target would be exceeded.",
    ],
    "Keep the ratio exact until the last step. A required total includes the observations already collected.",
  ),
  "11.6.1": guide(
    "Test a difference by reassignment",
    "In a randomized experiment, the null hypothesis here says that treatment changes no individual outcome. Keep the observed outcomes fixed and randomly reassign treatment labels under the original design. Compute the same difference in means after each shuffle. These simulated differences show what chance alone could produce. For these exercises estimate a p-value by the share of all simulated results at least as extreme as the observation.",
    [
      "Preserve the design|Two groups have twelve and fifteen participants. Each shuffle must place twelve labels in the first group and fifteen in the second.",
      "Count ties|For an upper cutoff of 14, three differences equal 14 and six exceed it. Include all nine.",
      "Choose a direction|A lower-tail test at −14 includes every difference at or below −14. If four of 100 qualify, the estimate is 0.04.",
      "Use both tails|For a two-sided comparison at magnitude fourteen, combine four negative extremes and nine positive extremes. Discard the 87 central results from the numerator.",
      "Change the count|Thirteen qualify. To reach twenty without changing the total, seven central results would have to become extreme.",
      "Apply a threshold|At a cutoff of 0.10 with 100 shuffles, ten extreme results still qualify for rejection when equality counts.",
      "Make a decision|Among 500 shuffles, eight reach the lower tail and twelve reach the upper tail. Divide twenty by 500 for 0.04. This meets a threshold of 0.05, so reject the no-effect hypothesis.",
    ],
    "Decide on the tails before comparing counts. Failure to reject means the evidence is insufficient to rule out chance. It does not prove there is no effect.",
  ),
};
