import { useEffect, useState } from "react";
import { initialBoards } from "../utils/initialBoards";

export const useKanban = ()=>{
    const [boards, setBoards] = useState(() => {
        const storedBoards = localStorage.getItem("kanbanBoards");
        return storedBoards ? JSON.parse(storedBoards) : initialBoards;
      });
    
      useEffect(() => {
        localStorage.setItem("kanbanBoards", JSON.stringify(boards));
      }, [boards]);
    
      const cardActions = (type, boardId, cardData) => {
        setBoards((prevBoards) =>
          prevBoards.map((board) => {
            if (board.id !== boardId) return board;
    
            if (type === "add") {
              return {
                ...board,
                cards: [...board.cards, cardData],
              };
            }
    
            if (type === "edit") {
              return {
                ...board,
                cards: board.cards.map((card) =>
                  card.id === cardData.id ? cardData : card,
                ),
              };
            }
    
            if (type === "delete") {
              return {
                ...board,
                cards: board.cards.filter((card) => card.id !== cardData.id),
              };
            }
    
            if (type === "toggleTask") {
              return {
                ...board,
                cards: board.cards.map((card) => {
                  if (card.id !== cardData.cardId) return card;
    
                  return {
                    ...card,
                    tasks: card.tasks.map((task) =>
                      task.id === cardData.taskId
                        ? { ...task, completed: !task.completed }
                        : task,
                    ),
                  };
                }),
              };
            }
            return board;
          }),
        );
      };
    
      const handleDrag = (result) => {
        const { source, destination } = result;
    
        if (!destination) return;
    
        const sourceBoard = boards.find((board) => board.id === source.droppableId);
    
        const destBoard = boards.find(
          (board) => board.id === destination.droppableId,
        );
    
        const sourceCards = Array.from(sourceBoard.cards);
        const destCards = Array.from(destBoard.cards);
    
        const [movedCard] = sourceCards.splice(source.index, 1);
    
        if (source.droppableId === destination.droppableId) {
          sourceCards.splice(destination.index, 0, movedCard);
    
          setBoards(
            boards.map((board) =>
              board.id === sourceBoard.id
                ? { ...board, cards: sourceCards }
                : board,
            ),
          );
        } else {
          destCards.splice(destination.index, 0, movedCard);
    
          setBoards(
            boards.map((board) => {
              if (board.id === sourceBoard.id) {
                return { ...board, cards: sourceCards };
              }
              if (board.id === destBoard.id) {
                return { ...board, cards: destCards };
              }
              return board;
            }),
          );
        }
      };
    return { boards, cardActions, handleDrag };
}