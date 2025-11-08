import { PieChart, Pie, Tooltip, Cell } from 'recharts';
import type { Question } from '../types';

interface Props {
    questions: Question[];
}

function getRandomColor(): string {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
export default function CategoryChart({ questions }: Props) {
    const categoryData = Object.entries(
        questions.reduce((acc, q) => {
            acc[q.category] = (acc[q.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([name, value]) => ({ name, value }));

    const colors = categoryData.map(() => getRandomColor());


    console.log(categoryData, 'categoryData');
    return (
        <div className="chart-container">
            <PieChart width={400} height={300}>
                <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                >
                    {categoryData.map((_, i) => (
                        <Cell key={i} fill={colors[i]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </div>

    );
}
