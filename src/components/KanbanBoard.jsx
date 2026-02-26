import { useKanban } from "../hooks/useKanban";
import { DragDropContext } from "react-beautiful-dnd";
import { BoardComponent } from "./board/BoardComponent";
import "./kanban.css";

export const KanbanBoard = () => {
  const { boards, cardActions, handleDrag } = useKanban();
  return (
    <>
      <div className="main-div">
        <DragDropContext onDragEnd={handleDrag}>
          {boards.map((b) => (
            <BoardComponent
              key={b.id}
              boardId={b.id}
              title={b.title}
              cards={b.cards}
              handleCard={cardActions}
            />
          ))}
        </DragDropContext>
      </div>
    </>
  );
};
