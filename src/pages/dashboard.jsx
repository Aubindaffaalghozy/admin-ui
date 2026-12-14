
import MainLayout from "../components/Layouts/MainLayout";
import CardBalance from "../components/Fragments/CardBalance";
import CardGoal from "../components/Fragments/CardGoal";
import CardUpcomingBill from "../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../components/Fragments/CardRecentTransaction";
import CardStatistic from "../components/Fragments/CardStatistic";
import CardExpenseBreakdown from "../components/Fragments/CardExpenseBreakdown";
import {
  expensesBreakdowns,
  expensesStatistics,
  balances,
  goals,
  bills,
  transactions,
} from "../data";

function Dashboard() {
  console.log(transactions);

  return (
    <MainLayout>
      <div className="grid sm:grid-cols-12 sm:grid-rows-3 gap-6 h-full">

        {/* Total Balance */}
        <div className="sm:col-span-4">
          <CardBalance data={balances} />
        </div>

        {/* Goals */}
        <div className="sm:col-span-4">
          <CardGoal data={goals} />
        </div>

        {/* Upcoming Bill */}
        <div className="sm:col-span-4">
          <CardUpcomingBill data={bills} />
        </div>

        {/* Recent Transactions */}
        <div className="sm:col-span-4 sm:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>

        {/* Statistics */}
        <div className="sm:col-span-8">
          <CardStatistic
            data={{
              data: expensesStatistics,
              dataKey: "date",
              series: [
                {
                  dataKey: "amountThisWeek",
                  label: "This Week",
                  color: "#299D91",
                },
                {
                  dataKey: "amountLastWeek",
                  label: "Last Week",
                  color: "#A2E7E0",
                },
              ],
            }}
          />
        </div>

        {/* Expenses Breakdown */}
        <div className="sm:col-span-8">
          <CardExpenseBreakdown data={expensesBreakdowns}/>
        </div>

      </div>
    </MainLayout>
  );
}

export default Dashboard;
