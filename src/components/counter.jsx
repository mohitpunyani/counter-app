import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>    
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-200" >
      <h1 className="text-4xl font-bold mb-6">Counter App</h1>

      <div className="text-6xl font-extrabold mb-8 text-blue-600">
        {count}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setCount(count - 1)}
          disabled={count === 0}
          className={`px-6 py-3 rounded-lg text-white  ${count === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"}`}
        >
          −
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-6 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-3 rounded-lg bg-green-500 text-white hover:bg-green-600"
        >
          +
        </button>
      </div>
    </div>
    </>
  );
}
