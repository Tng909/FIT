import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Inbox, Clock, CheckCircle2, Timer, Plus } from "lucide-react-native";
import StatCard from "../components/ui/StatCard";
import TicketCard from "../components/ui/TicketCard";
import Button from "../components/ui/Button";
import { tickets } from "../constants/mockData";

export default function DashboardScreen({ onNewTicket }: { onNewTicket: () => void }) {
  const recent = tickets.slice(0, 4);

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="p-5 gap-6">
      <View className="flex-row items-center justify-between gap-3">
        <View>
          <Text className="font-bold text-lg text-ink">Good afternoon, Anh</Text>
          <Text className="text-sm text-ink-soft mt-0.5">
            Here's what's happening with your requests today
          </Text>
        </View>
        <Button label="New request" icon={Plus} onPress={onNewTicket} />
      </View>

      <View className="flex-row flex-wrap gap-3">
        <StatCard label="Open tickets" value="18" hint="4 unassigned" icon={Inbox} tint="#2F6FED" tintSoft="#EAF1FE" />
        <StatCard label="In progress" value="7" hint="2 remote sessions" icon={Clock} tint="#C27803" tintSoft="#FCF1DC" />
        <StatCard label="Resolved this week" value="32" hint="+12% vs last week" icon={CheckCircle2} tint="#1B8A5A" tintSoft="#E4F5EC" />
        <StatCard label="Avg. response time" value="18m" hint="Target: 30m" icon={Timer} tint="#5B6472" tintSoft="#F7F8FA" />
      </View>

      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Text className="font-semibold text-base text-ink">Recent tickets</Text>
          <Text className="text-sm text-accent font-medium">View all</Text>
        </View>
        <View className="gap-2.5">
          {recent.map((t) => (
            <TicketCard key={t.id} ticket={t} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
