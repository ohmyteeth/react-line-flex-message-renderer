import {
  getActualSize,
  getIconSize,
  getMarginSize,
  getOffset,
  type IconComponent,
} from "@ohmyteeth/line-flex-message-renderer-core";
import { Image, View } from "react-native";
import { useInheritedFlexDirection } from "../hooks/useInheritedFlexConfiguration.js";
import { useDebugMode } from "../context/debug.js";

export const Icon = ({
  url,
  margin,
  position,
  offsetTop,
  offsetBottom,
  offsetStart,
  offsetEnd,
  size,
  scaling,
  aspectRatio,
}: IconComponent) => {
  const parentDirection = useInheritedFlexDirection();
  const isDebugMode = useDebugMode();
  // getIconSize(undefined) returns undefined; without this fallback an unsized icon renders at its source's native pixel size.
  const width = getActualSize(getIconSize(size ?? "md"));
  const marginSize = getActualSize(getMarginSize(margin));

  return (
    <View
      style={{
        width,
        flexShrink: 0,
        // `margin` is space along whichever axis the parent lays siblings out on — marginTop in a
        // "column" parent, marginLeft in a "row" (horizontal/baseline) parent.
        ...(parentDirection === "column" ? { marginTop: marginSize } : { marginLeft: marginSize }),
        ...(isDebugMode ? { borderColor: "red", borderWidth: 1 } : {}),
      }}
    >
      <Image
        style={{
          aspectRatio: aspectRatio?.split(":").join("/") ?? "1",
          top: getActualSize(getOffset(offsetTop)),
          bottom: getActualSize(getOffset(offsetBottom)),
          left: getActualSize(getOffset(offsetStart)),
          right: getActualSize(getOffset(offsetEnd)),
          position: position === undefined ? "relative" : position,
          ...(isDebugMode ? { borderColor: "blue", borderWidth: 1 } : {}),
        }}
        source={{ uri: url }}
      />
    </View>
  );
};
