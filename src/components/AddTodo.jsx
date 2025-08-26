import { use, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../features/todoSlice";

function AddTodo() {
  const dispatch = useDispatch();
  const [input, setInput] = useState("");

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    dispatch(addTodo({ text: input }));
    setInput("");
  };
  return (
    <div className="flex justify-center mt-6"> {/* Center form on the page */}
      <form
        onSubmit={addTodoHandler}
        className="mb-4 p-4 bg-white border-2 w-150 h-70 text-3xl m-5 rounded-2xl"
      >
        <input
          type="text" // Input for todo text
          className="block text-gray-700 font-bold mb-2 border-2 p-4 text-2xl rounded-md"
          placeholder="Enter a todo" // Placeholder text
          value={input} // Controlled input bound to state
          onChange={(e) => setInput(e.target.value)} // Update state on input change
        />
        <button
          type="submit"
          className="border-3 p-4 rounded-md mt-3 bg-blue-500 text-red-500"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
}


export default AddTodo;
