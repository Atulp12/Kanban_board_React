import { useState } from "react";

export const useAddCard = (cardData) => {
  const isEditing = cardData && cardData.id;

  const colors = ["#d40004ff", "#ac6f13ff", "#4caf50", "#3f51b5"];

  const [formData, setFormData] = useState({
    title: isEditing ? cardData.title : "",
    description: isEditing ? cardData.description : "",
    dueDate: isEditing ? cardData.dueDate : "",
    tagsInput: isEditing ? cardData.tags.map((tag) => tag.text).join(",") : "",
  });

  const [tasks, setTasks] = useState(isEditing ? cardData.tasks : []);
  const [showTaskInput, setShowTaskInput] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: newTaskTitle,
        completed: false,
      },
    ]);

    setNewTaskTitle("");
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const updateTaskTitle = (taskId, value) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, title: value } : task,
      ),
    );
  };

    const wordCount = formData.description
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;

  const prepareCardData = () => {
    if (!formData.title.trim()) return null;

    const tags = formData.tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0)
      .slice(0, 3)
      .map((tag, index) => ({
        text: tag,
        color: colors[index % colors.length],
      }));

  

   

    return {
      id: isEditing ? cardData.id : Date.now().toString(),
      title: formData.title,
      description: formData.description,
      dueDate: formData.dueDate,
      tags,
      tasks,
    };
  };

  return {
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
  };
};
