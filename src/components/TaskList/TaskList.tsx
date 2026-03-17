import {
  List,
  Row,
  TaskCard,
  Number,
  NoTasksBlock,
  Checkbox,
  TaskText,
} from "./TaskList.styles";

type TaskItem = {
  text: string;
  completed: boolean;
};

type TaskListProps = {
  tasks: TaskItem[];
  onToggleTask: (taskIndex: number) => void;
};

function TaskList({ tasks, onToggleTask }: TaskListProps) {
  if (tasks.length === 0) {
    return <NoTasksBlock>No tasks yet.</NoTasksBlock>;
  }

  return (
    <List>
      {tasks.map((task, index) => (
        <Row key={index}>
          <TaskCard $completed={task.completed}>
            <Checkbox
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleTask(index)}
            />
            <TaskText $completed={task.completed}>{task.text}</TaskText>
          </TaskCard>
          <Number>{index + 1}</Number>
        </Row>
      ))}
    </List>
  );
}

export default TaskList;
