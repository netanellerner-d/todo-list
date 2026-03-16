import styled from "styled-components";
import type { ReactNode } from "react";

const Wrapper = styled.div`
  width: 100%;
  max-width: 600px;
  margin: 60px auto;
  padding: 0 16px;
`;

type ContainerProps = {
  children: ReactNode;
};

function Container({ children }: ContainerProps) {
  return <Wrapper className="main-container">{children}</Wrapper>;
}

export default Container;
