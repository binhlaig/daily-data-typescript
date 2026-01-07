export type ChartBoxConfig = {
  title: string;
  number: string;
  percentage: number;

  // single OR multi
  dataKey?: string;
  dataKeys?: string[]; 

  chartData: any[];
};
export type totalOutcome={
  month:string;
  amount:number;

}

  export type MoneyRow = {
    amount: number;
    date?: string;
    createdAt?: string;
  };
  
  export type DailyPoint = {
    day: string; // YYYY-MM-DD
    income: number;
    outcome: number;
    profit: number;
  };
  