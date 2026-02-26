import { FaRegCheckSquare, FaTrash } from "react-icons/fa";
import { BsClock, BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { MdEdit, MdDelete } from "react-icons/md";
import { Draggable } from "react-beautiful-dnd";
import { FiCheckSquare } from "react-icons/fi";
import "./card.css";

export const CardComponent = ({ cardData, index, onEdit, onDelete }) => {
  const formattedDate = new Date(cardData.dueDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
  });

  const [showMenu, setShowMenu] = useState(false);
  const completedTasks = cardData.tasks?.filter((t) => t.completed).length || 0;
  const totalTasks = cardData.tasks?.length || 0;

  return (
    <>
      <Draggable draggableId={String(cardData.id)} index={index}>
        {(provided) => (
          <div
            className="card-div"
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
          >
            <div className="card-header">
              <div className="card-tags">
                {cardData.tags.map((t) => (
                  <div
                    className="tag"
                    key={t.text + t.color}
                    style={{ backgroundColor: t.color }}
                  >
                    <p >{t.text}</p>
                  </div>
                ))}
              </div>

              <div className="card-menu">
                <BsThreeDots
                  className="menu-icon"
                  onClick={() => setShowMenu((prev) => !prev)}
                />

                {showMenu && (
                  <div className="dropdown-menu">
                    <p
                      className="menu-item"
                      onClick={() => {
                        onEdit();
                        setShowMenu(false);
                      }}
                    >
                      <MdEdit className="menu-icon-item" />
                      Edit
                    </p>
                    <p
                      className="menu-item delete"
                      onClick={() => onDelete()}
                    >
                      <FaTrash className="menu-icon-item" />
                      Delete
                    </p>
                  </div>
                )}
              </div>
            </div>
            <p
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                marginBottom: "8px",
                marginTop: "10px",
              }}
            >
              {cardData.title}
            </p>
            <p className="card-description">{cardData.description}</p>
            <div className="card-bottom">
              <div className="bottom-1">
                <BsClock />
                <span>{formattedDate}</span>
              </div>

              {totalTasks > 0 && (
                <div className="bottom-1">
                  <FiCheckSquare />
                  <span>
                    {completedTasks}/{totalTasks}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </Draggable>
    </>
  );
};
