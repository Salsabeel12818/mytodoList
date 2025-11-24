
import { useEffect, useState } from 'react'
import './App.css'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

function App() {

  const [item, setItem] = useState('')
  const [todoList, setTodoList] = useState (() => {
    const localValue = localStorage.getItem("ITEMS")
    if (localValue == null) {
      return []
    }
    else{
      return JSON.parse(localValue)
    }
  }
  )



  const [editid, setEditiD] = useState(null);

  const addItem= ()=> {
    if (!item.trim()) return;

    setTodoList([...todoList,{
      id: crypto.randomUUID(),
      Name: item,
      isFinished: false

    }])
    setItem('')
    document.getElementById("i1").focus()
    
  }

  useEffect(()=>{
    console.log(todoList)
  },[todoList])

  const toggleTodo = (id) => {
    setTodoList(
      todoList.map(todo => 
        todo.id === id
         ? {...todo, isFinished: !todo.isFinished}
         : todo

      )
    );
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter(todo => todo.id !== id))
  };

  const startEdit = (task) => {
    setEditiD(task.id);
    setItem(task.Name);
    document.getElementById("i1").focus();
    }
    const updateItem = () => {
      setTodoList(
        todoList.map(todo =>
          todo.id === editid ? {...todo, Name: item} : todo
        )
      );
      setEditiD(null);
      setItem('');
      document.getElementById("taskInput").focus();
    };

    useEffect(() => {
      localStorage.setItem("ITEMS", JSON.stringify(todoList)) //JSON FILE ل بتحول الملف
    },[todoList])
    // هون كل مره بتضيف او بتحذف او بتعدل بنحفظ على الداتا بيز 


  return (
    <>
      <input type="text" value={item} id="i1" onChange={
        (e) => setItem(e.target.value)} />

        {editid ?
         <button onClick={updateItem}>Update Task</button>
        :
         <button onClick={addItem}>Add Task</button>
        }

      <div>
        {todoList.map((task) => 
        <div key={task.id}>
          <input
          type="checkbox"
          checked={task.isFinished}
          onChange={() => toggleTodo(task.id)}
              
          />
          {task.isFinished ? (
            <span>
              <del>{task.Name}</del>
            </span>
          ) : (
            <span>{task.Name}</span>
          )}
          <button onClick={()=> deleteTask(task.id)}><MdDelete /></button>
          <button onClick={()=> startEdit(task)}><FaEdit /></button>

        </div>
        )}
      </div>
    </>
  );
}

export default App;
