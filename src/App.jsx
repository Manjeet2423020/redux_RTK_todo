import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo } from "./slices/todoSlice";
import { v4 as uuid } from "uuid";

function App() {
  const [inputText, setInputText] = useState();

  const dispatch = useDispatch();
  const { todos } = useSelector((state) => state.todos);
  console.log(todos);

  const onAddClick = () => {
    dispatch(
      addTodo({
        id: uuid(),
        todo: inputText,
      }),
    );
    setInputText("");
  };

  const onDeleteClick = (id) => {
    dispatch(deleteTodo(id));
  };
  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div className="flex justify-center items-center text-6xl text-blue-500">
          <h2>Todo</h2>
        </div>
        <div className="bg-blue-100 w-full h-10 flex justify-evenly mt-5 mb-5">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="border border-2"
            type="text"
            placeholder="Enter task"
          />
          <div className="flex gap-5">
            <button className="border-2 w-20" onClick={onAddClick}>
              ADD
            </button>
            {/* <button className="border-2 w-20">DELETE</button> */}
          </div>
        </div>
        {todos?.length > 0 &&
          todos.map((todo) => (
            <div className="bg-amber-100 w-200 flex justify-between mt-1 ">
              <span>{todo.todo}</span>
              <button className="border" onClick={() => onDeleteClick(todo.id)}>
                DELETE
              </button>
            </div>
          ))}
      </div>
    </>
  );
}

export default App;
