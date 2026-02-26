import { useAddCard } from "../../hooks/useAddCard";
import "./addCard.css";
import { createPortal } from "react-dom";
import { MdDelete } from "react-icons/md";

export const AddCardModal = ({ boardId, cardData, onClose, onSubmit }) => {
  const {
    isEditing,
    formData,
    tasks,
    showTaskInput,
    newTaskTitle,
    wordCount,
    setNewTaskTitle,
    setShowTaskInput,
    handleChange,
    addTask,
    deleteTask,
    toggleTask,
    updateTaskTitle,
    prepareCardData,
  } = useAddCard(cardData);

  const handleSubmit = (e) => {
    e.preventDefault();

    const card = prepareCardData();
    if (!card) return;

     if (wordCount > 30) {
      alert("Description must be between 50 and 100 words.");
      return;
    }

    onSubmit(isEditing ? "edit" : "add", boardId, card);
    onClose();
  };

  const today = new Date().toISOString().split("T")[0];

  return createPortal(
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{isEditing ? "Edit Card" : "Add New Card"}</h3>

        <form onSubmit={handleSubmit} className="form-container">
          <input
            type="text"
            name="title"
            placeholder="Card Title"
            value={formData.title}
            onChange={handleChange}
          />

          <textarea
            placeholder="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <div className="task-section">
            <h4>Tasks</h4>
            <div className="task-list-scroll">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? "completed" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <input
                    type="text"
                    className="task-input"
                    value={task.title}
                    onChange={(e) => updateTaskTitle(task.id, e.target.value)}
                  />

                  <MdDelete
                    className="task-delete"
                    onClick={() => deleteTask(task.id)}
                  />
                </div>
              ))}
            </div>
            {!showTaskInput && (
              <button
                type="button"
                className="add-task-inline"
                onClick={() => setShowTaskInput(true)}
              >
                + Add Task
              </button>
            )}

            {showTaskInput && (
              <div className="task-add-row">
                <input
                  type="text"
                  placeholder="Enter new task..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  autoFocus
                  onClick={() => {
                    addTask();
                    setShowTaskInput(false);
                  }}
                />

                <button
                  type="button"
                  className="task-save-btn"
                  onClick={() => {
                    addTask();
                    setShowTaskInput(false);
                  }}
                >
                  Add
                </button>

                <button
                  type="button"
                  className="task-cancel-btn"
                  onClick={() => {
                    setNewTaskTitle("");
                    setShowTaskInput(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <input
            type="text"
            name="tagsInput"
            placeholder="Max 3 tags (comma separated)"
            value={formData.tagsInput}
            onChange={(e) => {
              const value = e.target.value;
              const tagCount = value
                .split(",")
                .filter((tag) => tag.trim().length > 0).length;

              if (tagCount <= 3) {
                handleChange(e);
              }
            }}
          />

          <input
            type="date"
            value={formData.dueDate}
            min={today}
            name="dueDate"
            onChange={handleChange}
          />

          <div className="form-buttons">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="add-btn">
              {isEditing ? "Save Changes" : "Add Card"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.getElementById("modal-root"),
  );
};
