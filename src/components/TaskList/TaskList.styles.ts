import styled from "styled-components";

export const List = styled.div`
  padding: 0;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px; //space between the task to number
  margin-bottom: 12px; // space between task to task
`;

export const TaskCard = styled.div<{ $completed: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid #d6d6d6;
  border-radius: 10px;
  background: white;
  opacity: ${(props) => (props.$completed ? 0.6 : 1)};
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
    border-color: #bdbdbd;
  }
`;

export const Number = styled.span`
  min-width: 32px;
  text-align: center;
  font-size: 14px;
`;

export const NoTasksBlock = styled.p`
  text-align: center;
  margin-top: 20px;
  color: gray;
`;

export const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

export const TaskText = styled.span<{ $completed: boolean }>`
  text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
  word-break: break-word;
`;

export const DeleteButton = styled.button`
  margin-left: auto;
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background: red;
  color: white;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;