import { useState } from "react";
import { CardComponent } from "../card/CardComponent";
import { BsClock, BsThreeDots } from "react-icons/bs";
import { AddCardModal } from "../add_card/AddCardComponent";
import { Droppable } from "react-beautiful-dnd";
import "./board.css";


export const BoardComponent = ({ boardId, title, cards, handleCard }) => {
  const [editCard, setCardEditing] = useState(null);
  return (
    <Droppable droppableId={boardId}>
      {(provided) => (
        <div
          className="board-div"
          ref={provided.innerRef}
          {...provided.droppableProps}
        >
          <div className="column-board">
            <div className="column-title">
              <h4>
                {title} <span className="count">{cards.length}</span>
              </h4>

              <BsThreeDots />
            </div>
            <div className="card-container">
              {cards.map((card, index) => (
                <CardComponent
                  key={card.id}
                  index={index}
                  cardData={card}
                  boardId={boardId}
                  onEdit={() => setCardEditing(card)}
                  onDelete={() => handleCard("delete", boardId, card)}
                />
              ))}
              {provided.placeholder}
            </div>
            <button onClick={() => setCardEditing({})}>+ Add Card</button>
            {editCard !== null && (
              <AddCardModal
                boardId={boardId}
                cardData={editCard}
                onClose={() => setCardEditing(null)}
                onSubmit={handleCard}
              />
            )}
          </div>
        </div>
      )}
    </Droppable>
  );
};
