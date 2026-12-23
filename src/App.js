/** @format */

import React from "react";
import { Routes, Route } from "react-router-dom";

import Main from "./components/layout/Main";

import Home from "./pages/Home";
import Vault from "./pages/Vault";
import Gootppi from "./pages/Gootppi";
import Movie from "./pages/Movie";
import Myuduck from "./pages/Myuduck";
import Youtube from "./pages/Youtube";
import StudyPlan from "./pages/StudyPlan";

const App = () => {
  return (
    <div>
      <Main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/projects/vault" element={<Vault />} />
          <Route path="/projects/gootppi" element={<Gootppi />} />
          <Route path="/projects/movie" element={<Movie />} />
          <Route path="/projects/youtube" element={<Youtube />} />
          <Route path="/projects/study-plan" element={<StudyPlan />} />
          <Route path="/projects/myuduck" element={<Myuduck />} />
        </Routes>
      </Main>
    </div>
  );
};

export default App;
