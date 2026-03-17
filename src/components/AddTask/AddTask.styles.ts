import styled from "styled-components";

export const Row = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
`;

export const Button = styled.button`
  padding: 10px 16px;
  border: none;
  background: black;
  color: white;
  border-radius: 6px;

  &:hover {
    opacity: 0.8;
  }
`;