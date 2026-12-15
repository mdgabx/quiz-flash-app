import { useState } from "react";

interface FlashCard {
    questionText: string;
    questionAnswer: string;
}

const FlashCardQuizApp = () => {
    const [currentCards, setCurrentCards] = useState<FlashCard[]>([]);

    return (
        <div className="max-w-xl w-full flex items-stretch flex-col">
            <div className="w-full mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <h1 className="text-4xl py-2 my-4">Flash Card Quiz App</h1>
                <div id="flashcard" className="h-50 my-8 perspective-[1000px] cursor-pointer">
                    <div id="current-card" className="relative h-full w-full transform-3d transition-transform duration-700 ease-in-out">
                        <div className="front-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-0 bg-black">

                        </div>
                        <div className="back-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-180 bg-black">

                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">Manage Cards</h2>
                    <button type="button" className="w-full bg-purple-800" id="delete-btn">Delete</button>
                    <hr className="w-full border-gray-600" />
                </div>
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">All Cards</h2>
                    <div className="w-full flex flex-col gap-3" id="cards-list">
                        {
                            currentCards.map(
                                (card, index) => 
                                `<button 
                                    key="${index}" 
                                    dataset-index="${index}" 
                                    type="button" 
                                    className="w-full bg-purple-800">
                                        ${card.questionText}
                                </button>`
                            )
                        }
                    </div>
                    <hr className="w-full border-gray-600" />
                </div>
                <form className="flex flex-col items-start justify-center gap-4 mx-0 my-4" id="entry-form">
                    <h2 className="text-lg">Add a New Card</h2>
                    <div className="w-full text-left">
                        <label className="font-semibold" htmlFor="front-text">Front: </label>
                        <textarea
                            className="d-block w-full my-2 mx-1 py-4 px-5 text-white bg-gray-800 border border-1 border-gray-500 rounded-md resize-y outline-none transition-[border-color,box-shadow] duration-200 ease-in-out focus:shadow-large focus:border-yellow"
                            rows={6}
                            cols={10}
                            id="front-text">
                        </textarea>
                        <label className="font-semibold" htmlFor="backk-text">Back: </label>
                        <textarea
                            className="d-block w-full my-2 mx-1 py-4 px-5 text-white bg-gray-800 border border-1 border-gray-500 rounded-md resize-y outline-none transition-[border-color,box-shadow] duration-200 ease-in-out focus:shadow-large focus:border-yellow"
                            rows={6}
                            cols={10}
                            id="back-text">
                        </textarea>
                    </div>
                    <div className="w-full text-red-600 text-3xl text-center" id="error-message">test</div>

                    <button type="submit" className="w-full bg-purple-800 my-8">Save new flash card</button>
                </form>
            </div>
        </div>
    )
}

export default FlashCardQuizApp;