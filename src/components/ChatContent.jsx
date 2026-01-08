import { AiOutlineFrown } from "react-icons/ai";
import { useSelector } from "react-redux";

export default function ChatContent({ messages }) {



    return (
        <div className='relative h-120 overflow-auto p-4 space-y-2 mt-3 mx-7 md:mx-30 bg-gray-300/80 rounded-3xl'>

            {messages.length == 0 &&
                <div className="flex flex-col items-center justify-center h-full col-span-full bg-gray-100 border border-gray-300 rounded-lg shadow-lg">
                    <AiOutlineFrown className="text-gray-500 text-4xl mb-2" />
                    <p className="text-gray-600 text-lg font-bold text-center">
                        No hay mensajes para mostrar.
                    </p>
                </div>
            }

            {messages.map((message) => (
                <div
                    key={message.id}
                    className={`p-3 rounded-lg max-w-xs
                                ${message.type === "user"
                            ? "bg-gray-400 text-white ml-auto"
                            : "bg-gray-200 text-black mr-auto"}
                    `}>
                    {message.text}
                </div>
            ))
            }
        </div >
    )
}
