import { useState } from "react";
import Container from "./components/Container/Container";
import AddTask from "./components/AddTask/AddTask";
import TaskList from "./components/TaskList/TaskList";
import { PageTitle } from "./styles/Header.styles";
import { CounterItem, CountersBlock } from "./styles/Counter.styles";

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
        index === taskIndex ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskIndex: number) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task, index) => index !== taskIndex),
    );
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <Container>
      <PageTitle>Todo List</PageTitle>
      <AddTask onAddTask={addTask} />

      <CountersBlock>
        <CounterItem>Total: {totalTasks}</CounterItem>
        <CounterItem>Completed: {completedTasks}</CounterItem>
        <CounterItem>Pending: {pendingTasks}</CounterItem>
      </CountersBlock>

      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </Container>
  );
}

export default App;
