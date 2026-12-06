import { getIconSize, type SpanComponent } from "@ohmyteeth/line-flex-message-renderer-core";
import React from "react";

export const Span = ({ text, color, size, weight, style, decoration }: SpanComponent) => {
  const computedStyles: React.CSSProperties = {
    color,
    fontSize: getIconSize(size),
    fontStyle: style,
    fontWeight: weight === "regular" ? "400" : weight,
    textDecoration: decoration !== "none" ? decoration : undefined,
  };

  const lines = text?.split(/\r?\n/) ?? [];
  return <span style={computedStyles}>
    {lines.map((line, index) => (
      <React.Fragment key={index}>
        {line}<br />
      </React.Fragment>
    ))}
  </span>;
};
