import './App.css';
import { useEffect, useState } from 'react';
import { fetchQuestions } from './api';
import CategoryFilter from './components/CategoryFilter';
import type { Question } from './types';
import CategoryChart from './components/CategoryChart.tsx';
import DifficultyChart from './components/DifficultyChart.tsx';

export default function App() {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [attempts, setAttempts] = useState<number>(0);

    useEffect(() => {
        const loadQuestions = async () => {
            setAttempts(prev => prev + 1);
            try {
                const data = await fetchQuestions(50);
                setQuestions(data);
            } catch (err) {
                console.error(err);
                setError(`Failed to load questions after ${attempts + 1} attempt${attempts + 1 > 1 ? 's' : ''}`);
            } finally {
                setLoading(false);
            }
        };

        loadQuestions();
    }, []);

    const categories = Array.from(new Set(questions.map(q => q.category)));

    const filteredQuestions = selectedCategory
        ? questions.filter(q => q.category === selectedCategory)
        : questions;

    return (
        <div className="app-container">
            <h1>Trivia Visualization</h1>

            {loading && <p className="loading">Loading questions...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <>
                    <CategoryFilter
                        categories={categories}
                        selected={selectedCategory}
                        onSelect={setSelectedCategory}
                    />

                    <h2>Distribution by Category</h2>
                    <CategoryChart questions={filteredQuestions} />

                    <h2>Distribution by Difficulty</h2>
                    <DifficultyChart questions={filteredQuestions} />
                </>
            )}
        </div>
    );
}
