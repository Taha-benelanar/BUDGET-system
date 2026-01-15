import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const BudgetChart = ({ data }) => {
    const validData = data.filter(item => item.amount && item.amount > 0);

    const chartData = {
        labels: validData.map(item => item.name),
        datasets: [
            {
                label: 'Montant (€)',
                data: validData.map(item => item.amount),
                backgroundColor: [
                    '#6366f1', // Primary (Indigo)
                    '#ec4899', // Pink
                    '#f59e0b', // Amber
                    '#10b981', // Emerald
                    '#3b82f6', // Blue
                    '#8b5cf6', // Violet
                    '#f43f5e', // Rose
                ],
                borderColor: 'rgba(255, 255, 255, 0.8)',
                borderWidth: 3,
                hoverOffset: 20,
                spacing: 5,
                borderRadius: 10,
            },
        ],
    };

    const options = {
        responsive: true,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    font: {
                        family: "'Inter', sans-serif",
                        size: 12,
                        weight: '600'
                    },
                    color: '#64748b'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#1e293b',
                bodyColor: '#475569',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12,
                boxPadding: 8,
                usePointStyle: true,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        return ` ${label}: €${value.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}`;
                    }
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true,
            duration: 2000,
            easing: 'easeOutQuart'
        }
    };

    if (validData.length === 0) {
        return (
            <div className="empty-chart">
                <div className="empty-icon">📂</div>
                <p>Aucune dépense à analyser</p>
                <style jsx>{`
                    .empty-chart {
                        height: 300px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        color: #94a3b8;
                    }
                    .empty-icon { font-size: 3rem; margin-bottom: 1rem; opacity: 0.5; }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '350px', margin: '0 auto', padding: '10px' }}>
            <Doughnut data={chartData} options={options} />
            <div className="chart-center-info">
                <span className="info-label">Répartition</span>
                <span className="info-value">Total</span>
            </div>
            <style jsx>{`
                .chart-center-info {
                    position: absolute;
                    top: 45%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    text-align: center;
                    pointer-events: none;
                }
                .info-label {
                    display: block;
                    font-size: 0.75rem;
                    color: #94a3b8;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                .info-value {
                    display: block;
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: #1e293b;
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
        </div>
    );
};

export default BudgetChart;
