"use client";

import { useContext } from "react";
import { LanguageContext } from "@/app/layout";
import { pages } from "./pages";

export function usePages() {
  const { language } = useContext(LanguageContext);
  return pages[language];
}
