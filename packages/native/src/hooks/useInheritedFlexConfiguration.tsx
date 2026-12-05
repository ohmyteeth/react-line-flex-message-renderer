import React from "react";

type FlexConfiguration = {
  layout: "baseline" | "horizontal" | "vertical";
  direction: "row" | "column";
}

const ParentFlexDirectionContext = React.createContext<FlexConfiguration>({ layout: "horizontal", direction: "column" });

export const InheritedFlexConfiguration = ({
  children,
  direction,
  layout,
}: {
  children: React.ReactNode;
  direction: "row" | "column";
  layout: "baseline" | "horizontal" | "vertical";
}) => {
  return <ParentFlexDirectionContext.Provider value={{ direction, layout }}>{children}</ParentFlexDirectionContext.Provider>;
};

export const useInheritedFlexDirection = () => {
  return React.useContext(ParentFlexDirectionContext).direction;
};

export const useInheritedFlexLayout = () => {
  return React.useContext(ParentFlexDirectionContext).layout;
};