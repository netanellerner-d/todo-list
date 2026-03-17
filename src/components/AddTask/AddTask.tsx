import { useState } from "react";
import { Row, Input, Button } from "./AddTask.styles";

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
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a task..."
      />
      <Button onClick={handleAddClick}>Add</Button>
    </Row>
  );
}

export default AddTask;
