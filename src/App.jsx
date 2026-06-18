import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BirthdayWish from "./pages/BirthdayWish";
import Album from "./pages/Album";
import Wishes from "./pages/Wishes";
import FinalPage from "./pages/FinalPage";
import LetterPage from "./pages/LetterPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/birthday" element={<BirthdayWish />} />
      <Route path="/album" element={<Album />} />
      <Route path="/wishes" element={<Wishes />} />
      <Route path="/final" element={<FinalPage />} />
      <Route path="/letter" element={<LetterPage />} />
    </Routes>
  );
}