import React from "react";
import { useSortable } from "@dnd-kit/react/sortable";
type Props = {
  id: string;
  index: number;
  children?: React.ReactNode;
};

const DragableCard = ({ id, index, children }: Props) => {
  const { ref } = useSortable({ id: `draggable-${id}`, index });
  return <div ref={ref}>{children}</div>;
};

export default DragableCard;
