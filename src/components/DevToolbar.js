"use client";

import dynamic from "next/dynamic";

// Checked on the client side so the bundler can drop the import in production
const DevToolbar =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("agentation").then((module) => module.Agentation))
    : () => null;

export default DevToolbar;
