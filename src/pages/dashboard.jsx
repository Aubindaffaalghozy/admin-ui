import React, { useContext, useEffect, useState } from "react";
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
import { AuthContext } from "../context/authContext";
import { goalService } from "../services/dataService";

function Dashboard() {
  const [goals, setGoals] = useState({});
  const { logout } = useContext(AuthContext);

  const fetchGoals = async () => {
    try {
      const data = await goalService();
      setGoals(data);
    } catch (err) {
      console.error("Gagal mengambil data goals:", err);
      if (err.status === 401) {
        logout();
      }
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);
  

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
