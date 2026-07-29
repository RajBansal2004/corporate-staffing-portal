"use client";

import { useSelector } from "react-redux";

export default function DebugRedux() {
  const state = useSelector((state) => state);

  console.log("REDUX STATE =>", state);

  return null;
}