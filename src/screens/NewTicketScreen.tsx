import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, Pressable, Switch } from "react-native";
import { ArrowLeft, Paperclip, Monitor, Wifi, HelpCircle, KeyRound } from "lucide-react-native";
import Button from "../components/ui/Button";

const CATEGORIES = [
  { key: "hardware", label: "Hardware", icon: Monitor },
  { key: "network", label: "Network", icon: Wifi },
  { key: "account", label: "Account", icon: KeyRound },
  { key: "other", label: "Other", icon: HelpCircle },
];

const PRIORITIES = [
  { key: "low", label: "Low" },
  { key: "medium", label: "Medium" },
  { key: "high", label: "High" },
  { key: "urgent", label: "Urgent" },
];

export default function NewTicketScreen({ onBack }: { onBack: () => void }) {
  const [category, setCategory] = useState("hardware");
  const [priority, setPriority] = useState("medium");
  const [remote, setRemote] = useState(false);

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="p-5 gap-5 max-w-[640px] w-full self-center">
      <Pressable onPress={onBack} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color="#5B6472" />
        <Text className="text-sm font-medium text-ink-soft">Cancel</Text>
      </Pressable>

      <View className="bg-surface rounded-2xl border border-border p-5 gap-5">
        <View className="gap-1">
          <Text className="font-bold text-lg text-ink">New support request</Text>
          <Text className="text-sm text-ink-soft">
            Tell us what's wrong — our IT team usually responds within 30 minutes.
          </Text>
        </View>

        <View className="gap-1.5">
          <Text className="font-medium text-xs text-ink-soft">Title</Text>
          <TextInput
            placeholder="e.g. Laptop won't connect to Wi-Fi"
            placeholderTextColor="#8A93A1"
            className="border border-border rounded-xl px-3 py-3 text-sm text-ink font-sans"
          />
        </View>

        <View className="gap-1.5">
          <Text className="font-medium text-xs text-ink-soft">Category</Text>
          <View className="flex-row flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              const isActive = category === c.key;
              return (
                <Pressable
                  key={c.key}
                  onPress={() => setCategory(c.key)}
                  className={`flex-row items-center gap-1.5 px-3 py-2 rounded-xl border ${
                    isActive ? "bg-accent-soft border-accent" : "bg-surface border-border"
                  }`}
                >
                  <Icon size={14} color={isActive ? "#2F6FED" : "#5B6472"} />
                  <Text className={`text-xs font-medium ${isActive ? "text-accent" : "text-ink-soft"}`}>
                    {c.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="gap-1.5">
          <Text className="font-medium text-xs text-ink-soft">Priority</Text>
          <View className="flex-row flex-wrap gap-2">
            {PRIORITIES.map((p) => {
              const isActive = priority === p.key;
              return (
                <Pressable
                  key={p.key}
                  onPress={() => setPriority(p.key)}
                  className={`px-3.5 py-2 rounded-xl border ${
                    isActive ? "bg-ink border-ink" : "bg-surface border-border"
                  }`}
                >
                  <Text className={`text-xs font-medium ${isActive ? "text-white" : "text-ink-soft"}`}>
                    {p.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="gap-1.5">
          <Text className="font-medium text-xs text-ink-soft">Description</Text>
          <TextInput
            placeholder="Describe what happened, what you expected, and any error messages"
            placeholderTextColor="#8A93A1"
            multiline
            numberOfLines={4}
            className="border border-border rounded-xl px-3 py-3 text-sm text-ink font-sans h-28"
            style={{ textAlignVertical: "top" }}
          />
        </View>

        <Pressable className="flex-row items-center gap-2 border border-dashed border-border rounded-xl px-3 py-3 self-start">
          <Paperclip size={15} color="#5B6472" />
          <Text className="text-sm text-ink-soft">Attach a screenshot</Text>
        </Pressable>

        <View className="h-px bg-border" />

        <View className="flex-row items-center justify-between gap-3">
          <View className="flex-1 gap-0.5">
            <Text className="font-medium text-sm text-ink">Needs a remote session</Text>
            <Text className="text-xs text-ink-faint">
              A technician will connect to your device to help fix this
            </Text>
          </View>
          <Switch
            value={remote}
            onValueChange={setRemote}
            trackColor={{ false: "#E3E7ED", true: "#2F6FED" }}
            thumbColor="#FFFFFF"
          />
        </View>

        {remote && (
          <View className="gap-1.5">
            <Text className="font-medium text-xs text-ink-soft">Preferred time</Text>
            <TextInput
              placeholder="e.g. Today after 2:00 PM"
              placeholderTextColor="#8A93A1"
              className="border border-border rounded-xl px-3 py-3 text-sm text-ink font-sans"
            />
          </View>
        )}

        <Button label="Submit request" fullWidth />
      </View>
    </ScrollView>
  );
}
