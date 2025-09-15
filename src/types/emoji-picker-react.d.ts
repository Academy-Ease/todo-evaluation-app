// Minimal ambient type declarations for emoji-picker-react.
// Provides enum value exports so usage like Theme.DARK works.
import * as React from "react";

declare module "emoji-picker-react" {
  // Library uses string literal types but runtime also exposes objects with same keys.
  export type EmojiStyle = "APPLE" | "FACEBOOK" | "TWITTER" | "GOOGLE" | "NATIVE";
  export const EmojiStyle: Record<Uppercase<EmojiStyle>, EmojiStyle>;

  export type Theme = "AUTO" | "DARK" | "LIGHT";
  export const Theme: Record<Uppercase<Theme>, Theme>;

  export type SuggestionMode = "NONE" | "RECENT" | "FREQUENT";
  export const SuggestionMode: Record<Uppercase<SuggestionMode>, SuggestionMode>;

  export interface EmojiClickData {
    emoji: string;
    unified: string; // project assumes unified always present
    names?: string[];
  }

  export interface EmojiProps {
    unified: string;
    size?: number;
    emojiStyle?: EmojiStyle;
    lazyLoad?: boolean;
    className?: string;
    onClick?: (emoji: EmojiClickData, event: React.MouseEvent) => void;
  }

  export const Emoji: React.FC<EmojiProps>;

  export interface PickerProps {
    width?: number | string;
    height?: number | string;
    emojiStyle?: EmojiStyle;
    theme?: Theme;
    reactionsDefaultOpen?: boolean;
    reactions?: string[];
    suggestedEmojisMode?: SuggestionMode;
    autoFocusSearch?: boolean;
    onEmojiClick?: (emoji: EmojiClickData, event: MouseEvent) => void;
    searchPlaceHolder?: string;
    previewConfig?: { defaultEmoji?: string; defaultCaption?: string };
    allowExpandReactions?: boolean;
    lazyLoadEmojis?: boolean;
    style?: React.CSSProperties;
    onReactionClick?: (emoji: EmojiClickData, event: MouseEvent) => void;
  }

  const Picker: React.ComponentType<PickerProps>;
  export default Picker;
}
