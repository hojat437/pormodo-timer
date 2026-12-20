import React from "react";
import TaskList from "../components/Tasks/TaskList";
import Timer from "../components/Timer/Timer";

export default function Home() {
  return <div className="home-layout"><Timer /><TaskList /></div>;
}
