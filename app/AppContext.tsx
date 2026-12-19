"use client";
import { createContext, Dispatch, PropsWithChildren, SetStateAction, useContext, useState } from "react";

export interface AppContextModel{
  showSideBar: boolean,
  setShowSideBar: Dispatch<SetStateAction<boolean>>
}

const AppContext = createContext<AppContextModel>({
  showSideBar: false,
  setShowSideBar: ()=>{}
});

export function AppContextProvider({ children }:PropsWithChildren) {
  const [showSideBar, setShowSideBar] = useState(false);
  return (
    <AppContext.Provider value={{ showSideBar, setShowSideBar }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
