type InvestmentData = {
  initialAmount: number;
  annualContribution: number;
  expectedReturn: number;
  duration: number;
};

type InvestmentResult = {
  year: string;
  totalAmount: number;
  totalContributions: number;
  totalInterestEarned: number;
};

type CalculationResult = InvestmentResult[] | string;
function calculateInvestment(data: InvestmentData): CalculationResult {
  const { initialAmount, annualContribution, expectedReturn, duration } = data;
  if (initialAmount < 0) {
    return 'Initial amount must be at least zero.';
  }
  if (duration <= 0) {
    return 'No valid amount of years..';
  }
  if (expectedReturn < 0) {
    return 'Expected return must be at least positive';
  }

  let total = initialAmount;
  let totalContributions = 0;
  let totalInterestEarned = 0;

  const annualResults: InvestmentResult[] = [];

  for (let i = 0; i < duration; i++) {
    total = total * ( 1+ expectedReturn);
    totalInterestEarned = total - totalContributions - initialAmount;
    totalContributions = totalContributions + annualContribution;
    total = total + annualContribution;
    annualResults.push({
      year: `Year ${i+1}`,
      totalAmount: total,
      totalContributions,
      totalInterestEarned,
    })
  }

  return annualResults;
}

function printResults(results: CalculationResult) {
  if (typeof results === 'string') {
    console.log(results);
    return;
  }

  for (const { year, totalAmount, totalContributions, totalInterestEarned } of results) {
    console.log(year);
    console.log(`Total: ${totalAmount.toFixed(0)}`);
    console.log(`Total contributions: ${totalContributions.toFixed(0)}`);
    console.log(`Total Interest earned: ${totalInterestEarned.toFixed(0)}`);
    console.log('-------------------------------');

  }


}

const results = calculateInvestment({
  duration: 1,
  initialAmount: 100000,
  annualContribution: 4000,expectedReturn: 0.08
  
})

printResults(results);
