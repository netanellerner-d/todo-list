import { useState } from "react";
import Header from "./components/Header";
import Container from "./components/Container";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = (newTask: string) => {
    const trimmedTask = newTask.trim();

    if (!trimmedTask) return;

    setTasks([...tasks, trimmedTask]);
  };

  return (
    <Container>
      <Header />
      <AddTask onAddTask={addTask} />
      <TaskList tasks={tasks} />
    </Container>
  );
}

export default App;