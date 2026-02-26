import "./App.css";
import { KanbanBoard } from "./components/KanbanBoard";

function App() {
  return (
    <>
      <nav className="app-nav">
        <h3>Kanban Board</h3>
      </nav>

      <KanbanBoard />
    </>
  );
}

export default App;
