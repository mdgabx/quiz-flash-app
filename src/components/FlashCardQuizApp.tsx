const FlashCardQuizApp = () => {
    return (
        <div className="max-w-xl w-11/12 flex items-stretch flex-col">
          <div className="w-100 mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <h1 className="text-4xl py-2 my-4">Flash Card Quiz App</h1>
               <div id="flashcard" className="h-50 my-8 perspective-[1000px] cursor-pointer">
                    <div id="current-card" className="relative h-full w-full transform-3d transition-transform duration-700 ease-in-out">
                        <div className="front-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-0 bg-black"></div>
                        <div className="back-card absolute inset-0 flex items-center justify-center px-2 py-4 overflow-y-auto text-lg text-center rounded-xl border border-none shadow-xl backface-hidden rotate-y-180 bg-black"></div>
                    </div>
                </div>
            </div>
            <div className="w-100 mx-auto my-4 px-6 py-4 rounded-xl border border-none bg-gray-800 shadow-lg">
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">Manage Cards</h2>
                    <button type="button" className="btn" id="delete-btn">Delete</button>
                    <hr />
                </div>
                <div className="flex flex-col items-start justify-center gap-4 mx-0 my-4">
                    <h2 className="text-lg">All Cards</h2>
                    <div className="cards-list" id="cards-list"></div>
                    <hr />
                </div>
                <form className="flex flex-col items-start justify-center gap-4 mx-0 my-4" id="entry-form">
                    <h2 className="text-lg">Add a New Card</h2>
                    <div className="create-card w-100 text-left">
                        <label>Front: </label>
                        <textarea rows={6} cols={10} id="front-text"></textarea>
                        <label>Back: </label>
                        <textarea rows={6} cols={10} id="back-text"></textarea>
                    </div>
                    <div className="error" id="error-message"></div>

                    <button type="submit" className="btn">Save new flash card</button>
                </form>
            </div>
        </div>
    )
}

export default FlashCardQuizApp;