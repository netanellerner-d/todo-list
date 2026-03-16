import styled from "styled-components";
import { useState } from "react";

const Row = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
`;

const Button = styled.button`
  padding: 10px 16px;
  border: none;
  background: black;
  color: white;
  border-radius: 6px;

  &:hover {
    opacity: 0.8;
  }
`;

type AddTaskProps = {
  onAddTask: (task: string) => void;
};

function AddTask({ onAddTask }: AddTaskProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAddClick = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) return;

    onAddTask(trimmedValue);
    setInputValue("");
  };

  return (
    <Row>
      <Input
        className="add-task-field"
        placeholder="Add a task..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <Button className="add-task-button" onClick={handleAddClick}>Add</Button>
    </Row>
  );
}

export default AddTask;
