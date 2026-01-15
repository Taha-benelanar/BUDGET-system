import React, { useState } from 'react';
import './BudgetForm.css';

const BudgetForm = ({ onCalculate }) => {
    const [salary, setSalary] = useState(2000);
    const [expenses, setExpenses] = useState([
        { name: 'Loyer', type: 'PERCENT', value: 35 },
        { name: 'Alimentation', type: 'PERCENT', value: 25 },
        { name: 'Eau', type: 'FIXED', value: 30 },
        { name: 'Électricité', type: 'FIXED', value: 50 },
        { name: 'Internet/WiFi', type: 'FIXED', value: 30 },
    ]);

    const handleSalaryChange = (e) => {
        const newSalary = parseFloat(e.target.value) || 0;
        setSalary(newSalary);
        triggerCalculation(newSalary, expenses);
    };

    const handleExpenseChange = (index, field, value) => {
        const updatedExpenses = [...expenses];
        if (field === 'value') {
            updatedExpenses[index][field] = parseFloat(value) || 0;
        } else {
            updatedExpenses[index][field] = value;
        }
        setExpenses(updatedExpenses);
        triggerCalculation(salary, updatedExpenses);
    };

    const triggerCalculation = (currentSalary, currentExpenses) => {
        const calculatedExpenses = currentExpenses.map((exp) => {
            const amount =
                exp.type === 'PERCENT'
                    ? (currentSalary * exp.value) / 100
                    : exp.value;
            return { ...exp, amount };
        });

        onCalculate({
            salary: currentSalary,
            expenses: calculatedExpenses,
        });
    };

    // Icônes pour chaque type de dépense
    const getExpenseIcon = (name) => {
        const icons = {
            'Loyer': '🏠',
            'Alimentation': '🍽️',
            'Eau': '💧',
            'Électricité': '⚡',
            'Internet/WiFi': '📡',
        };
        return icons[name] || '💰';
    };

    return (
        <div className="budget-form-container card">
            {/* Section Salaire */}
            <div className="salary-section">
                <div className="section-header">
                    <div className="icon-wrapper">
                        <span className="icon">💵</span>
                    </div>
                    <h2>Salaire Net Mensuel</h2>
                </div>
                <div className="salary-input-group">
                    <input
                        type="number"
                        value={salary}
                        onChange={handleSalaryChange}
                        className="salary-input"
                        placeholder="Entrez votre salaire"
                    />
                    <div className="salary-display">
                        <span className="currency">€</span>
                        <span className="amount">{salary.toLocaleString('fr-FR')}</span>
                    </div>
                </div>
            </div>

            {/* Section Dépenses */}
            <div className="expenses-section">
                <div className="section-header">
                    <div className="icon-wrapper">
                        <span className="icon">📊</span>
                    </div>
                    <h2>Dépenses</h2>
                </div>

                <div className="expenses-list">
                    {expenses.map((expense, index) => (
                        <div key={index} className="expense-item" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="expense-header">
                                <span className="expense-icon">{getExpenseIcon(expense.name)}</span>
                                <input
                                    type="text"
                                    value={expense.name}
                                    onChange={(e) => handleExpenseChange(index, 'name', e.target.value)}
                                    className="expense-name-input"
                                />
                            </div>

                            <div className="expense-controls">
                                <div className="type-toggle">
                                    <button
                                        className={`toggle-btn ${expense.type === 'FIXED' ? 'active' : ''}`}
                                        onClick={() => handleExpenseChange(index, 'type', 'FIXED')}
                                    >
                                        <span>€</span>
                                    </button>
                                    <button
                                        className={`toggle-btn ${expense.type === 'PERCENT' ? 'active' : ''}`}
                                        onClick={() => handleExpenseChange(index, 'type', 'PERCENT')}
                                    >
                                        <span>%</span>
                                    </button>
                                </div>

                                <input
                                    type="number"
                                    value={expense.value}
                                    onChange={(e) => handleExpenseChange(index, 'value', e.target.value)}
                                    className="expense-value-input"
                                    placeholder="Montant"
                                />
                            </div>

                            <div className="expense-amount-display">
                                = €{expense.type === 'PERCENT'
                                    ? ((salary * expense.value) / 100).toFixed(2)
                                    : expense.value.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="add-expense-btn"
                    onClick={() => {
                        const newExpenses = [...expenses, { name: 'Nouvelle dépense', type: 'FIXED', value: 0 }];
                        setExpenses(newExpenses);
                        triggerCalculation(salary, newExpenses);
                    }}
                >
                    <span className="plus-icon">+</span>
                    Ajouter une dépense
                </button>
            </div>
        </div>
    );
};

export default BudgetForm;
