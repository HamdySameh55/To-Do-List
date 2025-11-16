import { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [todo, setTodo] = useState([]);
  const inputRef = useRef();

  // تحميل العناصر من LocalStorage عند البداية
  useEffect(() => {
    const savedTodo = JSON.parse(localStorage.getItem("todoList"));
    if (savedTodo) setTodo(savedTodo);
  }, []);

  // حفظ العناصر في LocalStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todo));
  }, [todo]);

  const handleAdd = () => {
    const text = inputRef.current.value;
    if (text.trim() !== '') {
      const newItem = { completed: false, text };
      setTodo([...todo, newItem]);
      inputRef.current.value = '';
    }
  }

  const handleDone = (index) => {
    const newTodo = [...todo];
    newTodo[index].completed = !newTodo[index].completed;
    setTodo(newTodo);
  }

  const deleteItem = (index) => {
    const newTodo = [...todo];
    newTodo.splice(index, 1);
    setTodo(newTodo);
  }

  const clearAll = () => setTodo([]);

  return (
    <div className="App">
      <h2 className='to'>To Do List</h2>
      <div className="todo">
        <ul>
          {todo.map((item, index) => (
            <div className='list' key={index}>
              <li
                className={item.completed ? "done" : ""}
                onClick={() => handleDone(index)}
              >
                {item.text}
              </li>
              <span className='x' onClick={() => deleteItem(index)}>❌</span>
            </div>
          ))}
        </ul>

        <input 
          ref={inputRef} 
          placeholder="Enter item"
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd}>Add</button>
        <button className="clear" onClick={clearAll}>Clear All</button>
      </div>
    </div>
  );
}

export default App;
