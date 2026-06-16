"use client";
import React from "react";
import { GoodbyeScenePart1 } from "./scene-part-1";
import { GoodbyeScenePart2 } from "./scene-part-2";

const GoodbyeScene = () => (
  <section
    className="scene"
    style={{ width: "200vw" }}
    data-scene="goodbye"
    data-vehicle="bike"
    data-screen-label="06 — See You Again"
  >
    <GoodbyeScenePart1 />
    <GoodbyeScenePart2 />
  </section>
);

export { GoodbyeScene };
