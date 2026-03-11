import { useDroppable } from "@dnd-kit/react";

type Props = {
  id: string;
  children?: React.ReactNode;
  className?: string;
};

const Dropzone = ({ id, children, className }: Props) => {
  const { ref } = useDroppable({
    id,
  });
  return (
    <div ref={ref} className={`w-full min-h-screen  ${className || ""}`}>
      {children}
    </div>
  );
};

export default Dropzone;
