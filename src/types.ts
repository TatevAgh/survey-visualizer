export interface Question {
    category: string;
    difficulty: 'easy' | 'medium' | 'hard';
    question: string;
}

export interface CategoryCount {
    name: string;
    value: number;
}
