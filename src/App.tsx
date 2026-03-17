import { useState } from "react";
import Container from "./components/Container/Container";
import AddTask from "./components/AddTask/AddTask";
import TaskList from "./components/TaskList/TaskList";
import { PageTitle } from "./components/Header/Header.styles";

type Task = {
  text: string;
  completed: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (newTask: string) => {
    const trimmedTask = newTask.trim();

    if (!trimmedTask) return;

    const newTaskObject: Task = {
      text: trimmedTask,
      completed: false,
    };

    setTasks([...tasks, newTaskObject]);
  };

    const toggleTask = (taskIndex: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task, index) =>
        index === taskIndex
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <Container>
      <PageTitle>Todo List</PageTitle>
      <AddTask onAddTask={addTask} />
      <TaskList tasks={tasks} onToggleTask={toggleTask}/>
    </Container>
  );
}

export default App;