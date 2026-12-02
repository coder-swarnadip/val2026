import { BrowserRouter, Routes, Route } from "react-router-dom";
import BackgroundLayout from "./layouts/BackgroundLayout";

import Home from "./pages/Home";
import Diary from "./pages/Diary";
import RoseDayStart from "./pages/RoseDayStart";
import RoseDayWish from "./pages/RoseDayWish";
import ProposeIntro from "./pages/ProposeIntro";
import ProposeHer from "./pages/ProposeHer";
import ChocolateDayIntro from "./pages/ChocolateDayIntro";
import ChocolateOrder from "./pages/ChocolateOrder";
import ChocolateWait from "./pages/ChocolateWait";
import ChocolateWish from "./pages/ChocolateWish";

import TeddyDayIntro from "./pages/TeddyDayIntro";
import TeddyDayWish from "./pages/TeddyDayWish";


import PromiseIntro from "./pages/PromiseDayIntro";
import PromiseMessage from "./pages/PromiseMessage";
import PromiseReveal from "./pages/PromiseReveal";


import KissDayIntro from "./pages/KissDayIntro";
import KissDayWish from "./pages/KissDayWish";

import HugDayIntro from "./pages/HugDayIntro";
import HugDayWish from "./pages/HugDayWish";

import ValentineDayIntro from "./pages/Valentinedayintro";
import  ValentinedDayWish  from "./pages/Valentinedaywish";


import ValentineEntrance from "./pages/ValentineEntrance";
import ValentineStory from "./pages/ValentineStory";
import ValentineProposal from "./pages/ValentineProposal";


function App() {
  return (
    <BrowserRouter>
      <BackgroundLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/rose" element={<RoseDayStart />} />
          <Route path="/rose-day/wish" element={<RoseDayWish />} />

          <Route path="/propose" element={<ProposeIntro />} />
          <Route path="/propose/her" element={<ProposeHer />} />

          <Route path="/chocolate" element={<ChocolateDayIntro />} />
          <Route path="/chocolate/order" element={<ChocolateOrder />} />
          <Route path="/chocolate/wait" element={<ChocolateWait />} />
          <Route path="/chocolate/wish" element={<ChocolateWish />} />

          <Route path="/teddy" element={<TeddyDayIntro />} />
          <Route path="/teddy/wish" element={<TeddyDayWish />} />

          <Route path="/promise" element={<PromiseIntro />} />
          <Route path="/promise/message" element={<PromiseMessage />} />
          <Route path="/promise/reveal" element={<PromiseReveal />} />


          <Route path="/kiss" element={<KissDayIntro />} />
          <Route path="/kiss/wish" element={<KissDayWish />} />


          <Route path="/hug" element={<HugDayIntro />} />
          <Route path="/hug/wish" element={<HugDayWish />} />

          <Route path="/valentine" element={<ValentineDayIntro />} />
          <Route path="/valentine/wish" element={<ValentinedDayWish />} />


          <Route path="/valentine" element={<ValentineEntrance />} />
          <Route path="/valentine/story" element={<ValentineStory />} />
          <Route path="/valentine/proposal" element={<ValentineProposal />} />














        </Routes>
      </BackgroundLayout>
    </BrowserRouter>
  );
}

export default App;
