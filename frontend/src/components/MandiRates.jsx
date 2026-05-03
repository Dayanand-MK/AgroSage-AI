import React from 'react';
import { TrendingUp, MapPin } from 'lucide-react';

export default function MandiRates({ rates, locationInfo }) {
  if (!rates || !rates.records || rates.records.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 h-full flex flex-col items-center justify-center text-gray-400">
        <TrendingUp size={48} className="mb-2 opacity-20" />
        <p>Select a location to see market rates</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-sage-dark flex items-center gap-2">
          <TrendingUp className="text-sage-green" />
          Market Mandi Rates
        </h2>
        {locationInfo && (
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <MapPin size={12} />
            {locationInfo.district}, {locationInfo.state}
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Market</th>
              <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price (₹/Q)</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rates.records.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-3 py-2 whitespace-nowrap text-sm font-medium text-gray-900 capitalize">{record.commodity}</td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500">{record.market}</td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-right font-bold text-sage-dark">
                  ₹{record.modal_price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-gray-400 mt-4 italic text-center">
        Data from data.gov.in. Prices are per Quintal.
      </p>
    </div>
  );
}
