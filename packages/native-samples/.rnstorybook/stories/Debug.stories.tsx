import { FlexMessageRenderer } from "@ohmyteeth/react-native-line-flex-message-renderer";
import type { Meta, StoryObj } from "@storybook/react-native";

const meta = {
  title: "FlexMessage/Debug",
  component: FlexMessageRenderer,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    json: {
      description: "A JSON string representing the Flex Message to be rendered.",
      control: { type: "text" },
    },
  },
} satisfies Meta<typeof FlexMessageRenderer>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    json: JSON.stringify({
      "type": "bubble",
      "hero": {
        "type": "image",
        "url": "https://static.oh-my-teeth.com/image/line-bot/referral-after-6step-discount.png",
        "size": "full",
        "aspectRatio": "1040:1370",
        "aspectMode": "cover",
        "action": {
          "type": "uri",
          "uri": "http://line.me/R/msg/text/?%E4%B8%80%E7%B7%92%E3%81%AB%E6%AD%AF%E4%B8%A6%E3%81%B3%E3%81%AA%E3%81%8A%E3%81%97%E3%81%BE%E3%81%9B%E3%82%93%E3%81%8B%EF%BC%9F%E3%81%93%E3%81%A1%E3%82%89%E3%81%AEURL%E3%81%8B%E3%82%89%E3%81%94%E5%A5%91%E7%B4%84%E3%81%A7%E3%80%81%E7%9F%AF%E6%AD%A3%E3%83%97%E3%83%A9%E3%83%B3%E3%82%88%E3%82%8A30%2C000%E5%86%86%E5%89%B2%E5%BC%95%E3%83%97%E3%83%AC%E3%82%BC%E3%83%B3%E3%83%88%0D%0A%E2%86%92https%3A%2F%2Freservation.oh-my-teeth.com%2Fscan%3Ftags%3Dreferral-after-6step%26code%3DTREF30000%26r_id%3D[[screen_id]]"
        }
      }
    }, null, 2),
  },
  render: (args) => <FlexMessageRenderer {...args} />,
};
