import React from 'react'

function App() {
    const [tasks, setTasks] = React.useState([]);
    const [newTask, setNewTask] = React.useState("");

    const addTask = () => {
        if (newTask.trim()) {
            setTasks([...tasks, newTask.trim()]);
            setNewTask("");
        }
    };

    const deleteTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    };

  return (
    <div style={StyleSheet.container}> 
      <h1>📄Todo List</h1>
      <div style={StyleSheet.inputContainer}>
        <input type="text" placeholder="Add a new task" style={StyleSheet.input} value={newTask} onChange={(e) => setNewTask(e.target.value)} />
        <button style={StyleSheet.button} onClick={addTask}>Add</button>
      </div>

      <ul style={StyleSheet.list}>
        {tasks.map((task, index) => (
          <li key={index} style={StyleSheet.listItem}>
            <span>{task}</span>
            <button style={StyleSheet.deleteButton} onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const StyleSheet = {
    container: {
        maxWidth: '400px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        fontFamily: 'Arial, sans-serif',
    },
    inputContainer: {
        display: 'flex',
        marginBottom: '20px',
    },
    input: {
        flex: 1,
        padding: '10px',
        fontSize: '16px',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
    button: {
        padding: '10px 15px',
        marginLeft: '10px',
        fontSize: '16px',
        borderRadius: '4px',
        border: 'none',
        backgroundColor: '#2949feff',
        color: '#fff',
        cursor: 'pointer',
    },
    buttonHover: {
        backgroundColor: '#081666ff',
        transition: 'background-color 0.3s ease',
    },
    list: {
        listStyleType: 'none',
        paddingLeft: '0',
    },
    listItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px',
        border: '1px solid #eee',
        borderRadius: '4px',
        marginBottom: '10px',
    },
    deleteButton: {
        padding: '5px 10px',
        fontSize: '14px',
        borderRadius: '4px',
        border: 'none',
        backgroundColor: '#dc3545',
        color: '#fff',
        cursor: 'pointer',
    },
}

export default App
