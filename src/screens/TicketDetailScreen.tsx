import React from "react";
import { View, Text, ScrollView, TextInput, Pressable } from "react-native";
import { ArrowLeft, MonitorSmartphone, Paperclip, Send, User } from "lucide-react-native";
import StatusBadge from "../components/ui/StatusBadge";
import PriorityTag from "../components/ui/PriorityTag";
import Button from "../components/ui/Button";

export default function TicketDetailScreen({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="p-5 gap-5">
      <Pressable onPress={onBack} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color="#5B6472" />
        <Text className="text-sm font-medium text-ink-soft">Back to tickets</Text>
      </Pressable>

      <View className="bg-surface rounded-2xl border border-border p-5 gap-4">
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1 gap-1.5">
            <Text className="font-mono text-xs text-ink-faint">FIT-1042</Text>
            <Text className="font-bold text-lg text-ink">Can't connect to office VPN from home</Text>
          </View>
          <StatusBadge status="in_progress" />
        </View>

        <View className="flex-row flex-wrap items-center gap-4">
          <PriorityTag priority="high" />
          <Text className="text-xs text-ink-soft">Network · Finance</Text>
          <Text className="text-xs text-ink-faint">Opened 2h ago · updated 12m ago</Text>
        </View>

        <View className="h-px bg-border" />

        <Text className="text-sm text-ink leading-6">
          VPN client shows "authentication failed" every time I try to connect from home.
          Works fine on office Wi-Fi. Already tried restarting the laptop and reinstalling
          the client.
        </Text>

        <View className="flex-row items-center gap-3 bg-bg rounded-xl p-3">
          <View className="w-9 h-9 rounded-full bg-accent-soft items-center justify-center">
            <User size={16} color="#2F6FED" />
          </View>
          <View>
            <Text className="font-medium text-sm text-ink">Nguyen Minh Anh</Text>
            <Text className="text-xs text-ink-faint">Finance · Requested via mobile app</Text>
          </View>
        </View>
      </View>

      <View className="bg-accent-soft border border-info-soft rounded-2xl p-4 flex-row items-center justify-between gap-3">
        <View className="flex-row items-center gap-3 flex-1">
          <View className="w-9 h-9 rounded-full bg-accent items-center justify-center">
            <MonitorSmartphone size={16} color="#FFFFFF" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-sm text-ink">Remote session scheduled</Text>
            <Text className="text-xs text-ink-soft">Today, 3:30 PM with Hai — IT Support</Text>
          </View>
        </View>
        <Button label="Join" variant="secondary" />
      </View>

      <View className="gap-3">
        <Text className="font-semibold text-base text-ink">Activity</Text>

        <View className="gap-3">
          <View className="bg-surface border border-border rounded-2xl p-4 gap-1 max-w-[88%]">
            <Text className="font-medium text-xs text-ink-soft">Nguyen Minh Anh</Text>
            <Text className="text-sm text-ink">
              Tried again this morning, still the same authentication error.
            </Text>
            <Text className="text-xs text-ink-faint mt-1">9:14 AM</Text>
          </View>

          <View className="bg-accent-soft rounded-2xl p-4 gap-1 max-w-[88%] self-end">
            <Text className="font-medium text-xs text-accent-dark">Hai — IT Support</Text>
            <Text className="text-sm text-ink">
              Thanks for confirming. I've reset your VPN credentials — please retry, and
              I've scheduled a remote session in case it still fails.
            </Text>
            <Text className="text-xs text-ink-faint mt-1">9:22 AM</Text>
          </View>
        </View>
      </View>

      <View className="flex-row items-end gap-2 bg-surface border border-border rounded-2xl p-3">
        <Pressable className="p-2">
          <Paperclip size={18} color="#8A93A1" />
        </Pressable>
        <TextInput
          placeholder="Write a reply..."
          placeholderTextColor="#8A93A1"
          multiline
          className="flex-1 text-sm text-ink font-sans py-2 max-h-24"
        />
        <Pressable className="w-9 h-9 rounded-full bg-accent items-center justify-center">
          <Send size={15} color="#FFFFFF" />
        </Pressable>
      </View>
    </ScrollView>
  );
}
