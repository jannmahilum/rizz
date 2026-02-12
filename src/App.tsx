import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Game } from "./components/game/Game";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Game />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
