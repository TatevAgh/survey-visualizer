import type { Question } from './types';

function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchQuestions(amount = 50): Promise<Question[]> {
    await delay(500);

    const res = await fetch(`https://opentdb.com/api.php?amount=${amount}`);
    if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    if (data.response_code !== 0 || !data.results) {
        throw new Error('Invalid response from API');
    }

    return data.results;
}
