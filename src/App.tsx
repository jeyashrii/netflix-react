import { useState } from "react";
import Header from "./assets/components/Header";
import Hero from "./assets/components/Hero";
import Movies from "./assets/components/Movies";
import "./App.css";

function App() {
  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <Movies></Movies>
    </>
  );
}

export default App;
