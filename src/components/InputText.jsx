

export default function InputText({query ,setQuery, handleSend}) {

    const handleSubmit = (e) => {
       e.preventDefault();
        handleSend();
    }

    return (
        <form 
        className="flex justify-center relative md:w-9/12"
        onSubmit={handleSubmit}
        >
            <input
                placeholder="Ingresa una consulta aquí"
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="border px-2 border-gray-900 h-14  w-full rounded-full"
            />
            <button
                type="submit"
                className="absolute right-2 top-1 h-13 w-13 flex items-center justify-center cursor-pointer"
            >
                <img className="w-10" src="/sendIcon.svg" alt="Send Icon" />
            </button>
        </form>
    )
}
