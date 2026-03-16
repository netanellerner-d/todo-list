import styled from "styled-components";

const Title = styled.h1`
  text-align: center;
  margin-bottom: 24px;
  font-size: 28px;
`;

function Header() {
  return <Title className="title">Todo List</Title>;
}

export default Header;
