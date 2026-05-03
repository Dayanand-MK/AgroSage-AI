import React from 'react';
import { IndianRupee, TrendingUp, Wallet, Sprout, AlertCircle } from 'lucide-react';

export default function ProfitAnalysis({ financials, cropName }) {
  if (!financials) return null;

  const isProfitable = financials.estimated_profit > 0;

  return (
    <div className="mt-8 space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="text-sage-green" />
        <h3 className="text-xl font-bold text-sage-dark">Financial Analysis (for {financials.acres} Acres)</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Investment Card */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Investment</span>
            <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
              <Wallet size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-800 flex items-center">
            <IndianRupee size={20} className="mr-1" />
            {financials.total_investment.toLocaleString()}
          </p>
          <p className="text-[10px] text-gray-400 mt-2">
            ₹{financials.cost_per_acre.toLocaleString()} / acre estimate
          </p>
        </div>

        {/* Revenue Card */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Estimated Revenue</span>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
              <Sprout size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-800 flex items-center">
            <IndianRupee size={20} className="mr-1" />
            {financials.estimated_revenue.toLocaleString()}
          </p>
          <p className="text-[10px] text-gray-400 mt-2">
            Exp. Yield: {financials.expected_yield} Quintals
          </p>
        </div>

        {/* Profit Card */}
        <div className={`p-5 rounded-xl border shadow-sm transition-all hover:shadow-md ${
          isProfitable ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-semibold uppercase tracking-wider ${
              isProfitable ? 'text-green-600' : 'text-red-600'
            }`}>Potential Profit</span>
            <div className={`p-2 rounded-lg ${
              isProfitable ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              <IndianRupee size={18} />
            </div>
          </div>
          <p className={`text-2xl font-bold flex items-center ${
            isProfitable ? 'text-green-700' : 'text-red-700'
          }`}>
            <IndianRupee size={20} className="mr-1" />
            {financials.estimated_profit.toLocaleString()}
          </p>
          <p className={`text-[10px] mt-2 ${
            isProfitable ? 'text-green-500' : 'text-red-500'
          }`}>
            {isProfitable ? 'Estimated net gain' : 'Potential net loss'}
          </p>
        </div>
      </div>

      {/* Cost Breakdown Simplified */}
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
        <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Investment Breakdown (Est.)</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Seeds & Saplings (20%)</span>
            <span className="font-medium">₹{(financials.total_investment * 0.2).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Fertilizers & Nutrients (35%)</span>
            <span className="font-medium">₹{(financials.total_investment * 0.35).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Labor & Irrigation (45%)</span>
            <span className="font-medium">₹{(financials.total_investment * 0.45).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
        <AlertCircle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-amber-700 leading-tight">
          Disclaimer: These figures are indicative estimates based on regional averages for {cropName}. 
          Actual costs and profits depend on local market conditions, soil health, and farming practices.
        </p>
      </div>
    </div>
  );
}
