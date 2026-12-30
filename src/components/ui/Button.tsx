import React from "react";
import { Pressable, Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: LucideIcon;
  fullWidth?: boolean;
}

const STYLES: Record<Variant, { container: string; text: string; iconColor: string }> = {
  primary: { container: "bg-accent", text: "text-white", iconColor: "#FFFFFF" },
  secondary: {
    container: "bg-surface border border-border",
    text: "text-ink",
    iconColor: "#1C2430",
  },
  ghost: { container: "bg-transparent", text: "text-ink-soft", iconColor: "#5B6472" },
  danger: { container: "bg-danger-soft", text: "text-danger", iconColor: "#D23B3B" },
};

export default function Button({
  label,
  onPress,
  variant = "primary",
  icon: Icon,
  fullWidth = false,
}: ButtonProps) {
  const s = STYLES[variant];
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center justify-center gap-2 rounded-xl px-4 py-3 active:opacity-80 ${
        s.container
      } ${fullWidth ? "w-full" : ""}`}
    >
      {Icon ? <Icon size={16} color={s.iconColor} /> : null}
      <Text className={`font-semibold text-sm ${s.text}`}>{label}</Text>
    </Pressable>
  );
}
