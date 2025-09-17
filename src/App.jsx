import "./App.css";
import Header from "./components/Header";
import ManufacturingPage from "./components/ManufactoringPage";
import Navbar from "./components/Navbar";
import StoryPage from "./components/StoryPage";

function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <ManufacturingPage />
      <StoryPage />
    </div>
  );
}

export default App;
