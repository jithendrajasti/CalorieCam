import React from 'react';

// Mock data
const mockSearches = [
    { id: 1, foodName: 'Pizza Slice', calories: 285, date: '2025-09-06' },
    { id: 2, foodName: 'Banana', calories: 105, date: '2025-09-06' },
    { id: 3, foodName: 'Chicken Salad Bowl', calories: 350, date: '2025-09-05' },
    { id: 4, foodName: 'Iced Latte', calories: 120, date: '2025-09-04' },
];

const PreviousSearchesPage = () => {
    return (
        <div className="p-4">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Your Search History</h2>
            {mockSearches.length > 0 ? (
                <div className="space-y-4">
                    {mockSearches.map(item => (
                        <div 
                            key={item.id} 
                            className="p-5 bg-white border border-gray-200 rounded-lg shadow-md flex justify-between items-center hover:shadow-lg hover:border-blue-300 transition-all duration-200"
                        >
                            <div>
                                <h4 className="text-xl font-semibold text-gray-900">{item.foodName}</h4>
                                <p className="text-sm text-gray-500">Searched on: {item.date}</p>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-bold text-blue-600">{item.calories}</span>
                                <span className="text-sm text-gray-600 ml-1">kcal</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-600">You have no previous searches.</p>
            )}
        </div>
    );
};

export default PreviousSearchesPage;