import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import type { Question } from '../types';

interface Props {
    questions: Question[];
}

export default function DifficultyChart({questions}: Props) {

    const difficultyData = ['easy', 'medium', 'hard'].map(level => ({
        name: level,
        value: questions.filter(q => q.difficulty === level).length,
    }));

    return(
        <BarChart width={400} height={300} data={difficultyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
    );

}
