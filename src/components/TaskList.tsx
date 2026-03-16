import styled from "styled-components";

const List = styled.div`
  padding: 0;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px; //space between the task to number
  margin-bottom: 12px; // space between task to task
`;

const Task = styled.div`
  flex: 1;
  padding: 14px 16px;
  border: 1px solid #d6d6d6;
  border-radius: 10px;
  background: white;
  transition: all 0.2s ease; // make the hover "animation"

  &:hover {
    transform: translateY(-1px); //get the card 1px up (like animation)
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08); //add shadow to the card
    border-color: #bdbdbd;
  }
`;

const Number = styled.span`
  min-width: 32px;
  text-align: center;
  font-size: 14px;
`;

const NoTasksBlock = styled.p`
  text-align: center;
  margin-top: 20px;
  color: gray;
`;

type TaskListProps = {
  tasks: string[];
};

function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return <NoTasksBlock>No tasks yet.</NoTasksBlock>;
  }

  return (
    <List>
      {tasks.map((task, index) => (
        <Row key={index}>
          <Task>{task}</Task>
          <Number>{index + 1}</Number>
        </Row>
      ))}
    </List>
  );
}

export default TaskList;
