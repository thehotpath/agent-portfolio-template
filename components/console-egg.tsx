"use client";

// devs open the console. leave them something. swap the copy and email.

import { useEffect } from "react";

export default function ConsoleEgg() {
  useEffect(() => {
    const style = "color:#dc2626;font-family:monospace";
    // eslint-disable-next-line no-console
    console.log(
      "%c// your brand\n// you opened the console. of course you did.\n// built from the agent-portfolio template.\n//   hello: you@example.com",
      style
    );
  }, []);
  return null;
}
