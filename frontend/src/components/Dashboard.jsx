import React, { useState, useEffect, useRef } from 'react';
import BudgetForm from './BudgetForm';
import SummaryTable from './SummaryTable';
import BudgetChart from './BudgetChart';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Dashboard = () => {
    // Initial State
    const [data, setData] = useState({
        salary: 2000,
        expenses: [
            { name: 'Loyer', type: 'PERCENT', value: 35, amount: 700 },
            { name: 'Alimentation', type: 'PERCENT', value: 25, amount: 500 },
            { name: 'Eau', type: 'FIXED', value: 30, amount: 30 },
            { name: 'Électricité', type: 'FIXED', value: 50, amount: 50 },
            { name: 'Internet/WiFi', type: 'FIXED', value: 30, amount: 30 },
        ]
    });
    const [remaining, setRemaining] = useState(690);
    const dashboardRef = useRef(null);

    const calculateBudget = (newData) => {
        setData(newData);
        const totalExpenses = newData.expenses.reduce((acc, curr) => acc + curr.amount, 0);
        setRemaining(newData.salary - totalExpenses);
    };

    const handleExportPDF = async () => {
        const element = dashboardRef.current;
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#667eea' // Match theme
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('mon-budget-premium.pdf');
    };

    return (
        <div className="dashboard-container" ref={dashboardRef}>
            <header>
                <div className="header-badge glass">✨ Smart Budgeting</div>
                <h1>Gestionnaire de Budget</h1>
                <p className="subtitle">Simplifiez vos finances avec style</p>
            </header>

            <div className="main-content">
                <section className="input-section">
                    <BudgetForm onCalculate={calculateBudget} />
                    <div className="actions">
                        <button onClick={handleExportPDF} className="btn btn-export">
                            <span>📄</span> Exporter en PDF
                        </button>
                        <button className="btn btn-save">
                            <span>☁️</span> Sauvegarder Cloud
                        </button>
                    </div>
                </section>

                <section className="results-section">
                    <div className="chart-container card">
                        <div className="section-header">
                            <div className="icon-wrapper">
                                <span className="icon">🥧</span>
                            </div>
                            <h2>Répartition</h2>
                        </div>
                        <BudgetChart data={data.expenses} />
                    </div>

                    <SummaryTable
                        salary={data.salary}
                        expenses={data.expenses}
                        remaining={remaining}
                    />
                </section>
            </div>

            <footer className="dashboard-footer">
                <p>© 2025 Budget Manager Premium • Sécurisé & Local</p>
            </footer>

            <style jsx>{`
                .header-badge {
                    display: inline-block;
                    padding: 0.5rem 1rem;
                    border-radius: var(--radius-full);
                    color: white;
                    font-size: 0.875rem;
                    font-weight: 600;
                    margin-bottom: 1rem;
                    border: 1px solid rgba(255,255,255,0.3);
                }
                .subtitle {
                    color: rgba(255,255,255,0.8);
                    font-size: 1.125rem;
                    margin-bottom: 2rem;
                    animation: fadeIn 1.2s ease-out;
                }
                .chart-container {
                    margin-bottom: var(--spacing-lg);
                    min-height: 350px;
                }
                .dashboard-footer {
                    margin-top: var(--spacing-xl);
                    text-align: center;
                    color: rgba(255,255,255,0.6);
                    font-size: 0.875rem;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
