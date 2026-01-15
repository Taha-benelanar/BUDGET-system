import React from 'react';
import './SummaryTable.css';

const SummaryTable = ({ salary, expenses, remaining }) => {
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    const getHealthStatus = () => {
        const ratio = remaining / salary;
        if (ratio > 0.4) return { label: 'Excellent', class: 'health-excellent', icon: '💎' };
        if (ratio >= 0.2) return { label: 'Sain', class: 'health-good', icon: '✅' };
        if (ratio > 0.05) return { label: 'Attention', class: 'health-warning', icon: '⚠️' };
        return { label: 'Critique', class: 'health-danger', icon: '🚨' };
    };

    const status = getHealthStatus();

    return (
        <div className="summary-card card">
            <div className="section-header">
                <div className="icon-wrapper glass">
                    <span className="icon">📝</span>
                </div>
                <h2>Récapitulatif</h2>
            </div>

            <div className="summary-list">
                {expenses.map((expense, index) => (
                    <div key={index} className="summary-row" style={{ animationDelay: `${index * 0.05}s` }}>
                        <span className="row-label">{expense.name}</span>
                        <div className="row-values">
                            <span className="row-amount">€{expense.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}</span>
                            <span className="row-percent">
                                {((expense.amount / salary) * 100 || 0).toFixed(1)}%
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="summary-divider"></div>

            <div className="total-section">
                <div className="total-row">
                    <span>Total Dépenses</span>
                    <span className="total-amount">€{totalExpenses.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className={`remaining-box ${status.class}`}>
                    <div className="remaining-label">Reste à vivre</div>
                    <div className="remaining-value">€{remaining.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}</div>
                </div>

                <div className={`health-badge ${status.class}`}>
                    <span className="badge-icon">{status.icon}</span>
                    <span className="badge-text">Santé Financière: {status.label}</span>
                </div>
            </div>
        </div>
    );
};

export default SummaryTable;
