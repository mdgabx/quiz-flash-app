import React, { useEffect, useState } from "react";

interface FlashCard {
    questionText: string;
    questionAnswer: string;
}

const STORAGE_KEY = "flashcard_storage";
const SELECTED_KEY = "current_index";

const FlashCardQuizApp = () => {
    const [front, setFront] = useState<string>("");
    const [back, setBack] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [isFlipped, setIsFlipped] = useState(false);

    const [selectedIndex, setSelectedIndex] = useState<number | null>(() => {
        const saved = localStorage.getItem(STORAGE_KEY + "_selected");
        return saved !== null ? Number(saved) : null;
    });

    const [currentCards, setCurrentCards] = useState<FlashCard[]>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch (err) {
            return [];
        }
    });

    useEffect(() => {
        try {
            if (selectedIndex === null) localStorage.removeItem(SELECTED_KEY);
            else localStorage.setItem(SELECTED_KEY, String(selectedIndex));
        } catch { /* ignore */ }
    }, [selectedIndex]);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentCards));
        } catch { /* ignore */ }
    }, [currentCards]);

    const handleCreateCard = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!front.trim()) {
            setError("⚠ Front text cannot be empty.");
            return
        }

        if (!back.trim()) {
            setError("⚠ Back text cannot be empty.");
            return
        }

        setCurrentCards((prev) => [
            ...prev,
            {
                questionText: front.trim(),
                questionAnswer: back.trim()
            }
        ])


        setSelectedIndex(currentCards.length);
        resetForm();
    }

    const resetForm = () => {
        // reset form
        setFront("");
        setError("");
        setBack("");
    }

    const selectedCard = (index: number) => {
        setSelectedIndex(index);
        setIsFlipped(false);
    }

    const handleDelete = () => {
        if (selectedIndex === null) return;

        const remaining = currentCards.filter((_, index) => index !== selectedIndex);
        setCurrentCards(remaining);
        setSelectedIndex(
            remaining.length === 0 ? null : Math.min(selectedIndex, remaining.length - 1)
        );
        setIsFlipped(false);
    }

    return (
        <div className="max-w-xl w-full flex items-stretch flex-col">
            <div className="w-full mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <h1 className="text-4xl py-2 my-4">Flash Card Quiz App</h1>
                <div id="flashcard" className="h-50 my-8 perspective-[1000px] cursor-pointer">
                    <div className={`relative h-full w-full transform-3d transition-transform duration-700 ease-in-out ${isFlipped ? "rotate-y-180" : "rotate-y-0"
                        }`} onClick={() => setIsFlipped(!isFlipped)}>
                        <div className="front-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-0 bg-black">
                            {
                                currentCards.length > 0 && selectedIndex !== null ? currentCards[selectedIndex].questionText : ""
                            }
                        </div>
                        <div className="back-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-180 bg-black">
                            {
                                currentCards.length > 0 && selectedIndex !== null ? currentCards[selectedIndex].questionAnswer : ""
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">Manage Cards</h2>
                    <button type="button" className="w-full bg-purple-800" onClick={handleDelete}>Delete</button>
                    <hr className="w-full border-gray-600" />
                </div>
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">All Cards</h2>
                    <div className="w-full flex flex-col gap-3" id="cards-list">
                        {
                            currentCards.map(
                                (card, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => selectedCard(index)}
                                        className={`w-full  ${selectedIndex === index ? "bg-yellow-500 text-black" : "bg-purple-800 text-white"}`}>
                                        {card.questionText}
                                    </button>)
                            )
                        }
                    </div>
                    <hr className="w-full border-gray-600" />
                </div>
                <form className="flex flex-col items-start justify-center gap-4 mx-0 my-4" onSubmit={handleCreateCard}>
                    <h2 className="text-lg">Add a New Card</h2>
                    <div className="w-full text-left">
                        <label className="font-semibold" htmlFor="front-text">Front: </label>
                        <textarea
                            className="block w-full my-2 mx-1 py-4 px-5 text-white bg-gray-800 border border-1 border-gray-500 rounded-md resize-y outline-none transition-[border-color,box-shadow] duration-200 ease-in-out focus:ring-2 focus:ring-yellow-400/40"
                            rows={6}
                            cols={10}
                            value={front}
                            onChange={(e) => setFront(e.target.value)}
                            id="front-text">
                        </textarea>
                        <label className="font-semibold" htmlFor="back-text">Back: </label>
                        <textarea
                            className="block w-full my-2 mx-1 py-4 px-5 text-white bg-gray-800 border border-1 border-gray-500 rounded-md resize-y outline-none transition-[border-color,box-shadow] duration-200 ease-in-out focus:ring-2 focus:ring-yellow-400/40"
                            rows={6}
                            cols={10}
                            value={back}
                            onChange={(e) => setBack(e.target.value)}
                            id="back-text">
                        </textarea>
                    </div>
                    <div className="w-full text-red-600 text-xl text-center" id="error-message">{error}</div>

                    <button type="submit" className="w-full bg-purple-800 my-8">Save new flash card</button>
                </form>
            </div>
        </div>
    )
}

export default FlashCardQuizApp;