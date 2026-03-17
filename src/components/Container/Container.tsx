import { Wrapper } from "./Container.styles";
import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

function Container({ children }: ContainerProps) {
  return <Wrapper>{children}</Wrapper>;
}

export default Container;
