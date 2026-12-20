import {
  renderComponent,
  type BubbleContainer,
  type ClickHandler,
} from "@ohmyteeth/line-flex-message-renderer-core";
import { StyleSheet, TouchableOpacity, View, type StyleProp, type ViewStyle, type LayoutChangeEvent } from "react-native";

export const Bubble = ({
  body,
  direction,
  footer,
  header,
  hero,
  size,
  styles,
  action,
  onClick,
  containerStyle,
  onLayout,
}: BubbleContainer & {
  onClick?: ClickHandler | undefined;
  // Native-only, not part of the Flex Message spec: lets Carousel measure every bubble's natural height
  // and stretch them all to match the tallest one, since ScrollView content doesn't do this on its own.
  containerStyle?: StyleProp<ViewStyle>;
  onLayout?: ((event: LayoutChangeEvent) => void) | undefined;
}) => {
  const hasHero = !!hero;
  const hasFooter = !!footer;
  const hasHeader = !!header;
  const handleClick = () => {
    if (action) {
      onClick?.(action);
    }
  };

  const inner = {
    ...Styles.bubbleInner,
    // Only when Carousel hands us an explicit (now definite, non-percentage) height to match: without
    // this, bubbleInner stays content-sized and the extra space added below is just blank/transparent.
    ...(containerStyle !== undefined && { flexGrow: 1 }),
    ...(size === "nano" && Styles.nanoInner),
    ...(size === "micro" && Styles.microInner),
    ...(size === "deca" && Styles.decaInner),
    ...(size === "hecto" && Styles.hectoInner),
    ...(size === "kilo" && Styles.kiloInner),
    ...(size === "mega" && Styles.megaInner),
    ...(size === "giga" && Styles.gigaInner),
    ...(size === undefined && Styles.megaInner)
  };

  const hasBodyPadding = !body?.paddingAll && !body?.paddingBottom && !body?.paddingEnd && !body?.paddingStart && !body?.paddingTop;

  const Component = action ? TouchableOpacity : View;
  return (
    <Component
      style={[{ ...Styles.bubble, ...Styles[size ?? "mega"] }, containerStyle]}
      onPress={handleClick}
      onLayout={onLayout}
    >
      <View style={inner}>
        {header && (
          <View
            style={{
              backgroundColor: styles?.header?.backgroundColor ?? "#fff",
              borderBottomWidth: styles?.header?.separator ? 1 : 0,
              borderColor: styles?.header?.separatorColor ?? "#000",
            }}
          >
            {renderComponent(header, onClick)}
          </View>
        )}

        {hero && (
          <View style={{ backgroundColor: styles?.hero?.backgroundColor ?? "#fff" }}>
            {renderComponent(hero, onClick)}
          </View>
        )}

        {body && (
          <View
            style={{
              ...Styles.body,
              ...(hasHeader && !body.paddingAll && Styles.bodyWithHeader),
              // The web port zeroes this out specifically for "micro" bubbles (see its CSS), since a
              // micro body commonly sets its own smaller `paddingAll` — without this exception the two
              // paddings stack (this wrapper's 20px plus the body Box's own), roughly doubling the gap.
              ...(hasHero && size !== "micro" && Styles.bodyWithHero),
              ...(hasFooter && Styles.bodyWithFooter),
              backgroundColor: styles?.body?.backgroundColor ?? "#fff",
            }}
          >
            {renderComponent({ ...body, ...(hasBodyPadding ? { paddingAll: "20px" } : {}) }, onClick)}
          </View>
        )}

        {footer && (
          <View
            style={{
              ...Styles.footer,
              backgroundColor: styles?.footer?.backgroundColor ?? "#fff",
              borderTopWidth: styles?.footer?.separator ? 1 : 0,
              borderColor: styles?.footer?.separatorColor ?? "#000",
            }}
          >
            {renderComponent(footer, onClick)}
          </View>
        )}
      </View>
    </Component>
  );
};

const Styles = StyleSheet.create({
  bubble: {
    flexDirection: "column",
    width: "100%",
  },
  bubbleInner: {
    flexDirection: "column",
    overflow: "hidden",
    borderRadius: 10,
  },
  nano: {
    width: 120,
    maxWidth: 120,
  },
  nanoInner: {
    borderRadius: 10,
  },
  micro: {
    width: 160,
    maxWidth: 160,
  },
  microInner: {
    borderRadius: 10,
  },
  deca: {
    width: 220,
    maxWidth: 220,
  },
  decaInner: {
    borderRadius: 10,
  },
  hecto: {
    width: 241,
    maxWidth: 241,
  },
  hectoInner: {
    borderRadius: 10,
  },
  kilo: {
    width: 260,
    maxWidth: 260,
  },
  kiloInner: {
    borderRadius: 10,
  },
  mega: {
    width: 300,
    maxWidth: 300,
  },
  megaInner: {
    borderRadius: 17,
  },
  giga: {
    width: 340,
    maxWidth: 340,
  },
  gigaInner: {
    borderRadius: 5,
  },
  body: {
    flexGrow: 1,
  },
  bodyWithHeader: {
    padding: 20,
  },
  bodyWithHero: {
    // none
  },
  bodyWithFooter: {
    paddingBottom: 10,
  },
  footer: {
    padding: 10,
  },
});
