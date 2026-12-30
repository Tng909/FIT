import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, Pressable } from "react-native";
import { Wrench, Mail, Lock } from "lucide-react-native";
import Button from "../components/ui/Button";

type Role = "client" | "technician";

export default function LoginScreen({ onSignIn }: { onSignIn: () => void }) {
  const [role, setRole] = useState<Role>("client");

  return (
    <ScrollView className="flex-1 bg-panel" contentContainerClassName="flex-1 items-center justify-center p-6">
      <View className="w-full max-w-[380px] gap-8">
        <View className="items-center gap-3">
          <View className="w-12 h-12 rounded-xl bg-accent items-center justify-center">
            <Wrench size={22} color="#FFFFFF" />
          </View>
          <View className="items-center gap-1">
            <Text className="font-bold text-2xl text-white">FIT</Text>
            <Text className="text-sm text-panel-ink">Fix Information Technology</Text>
          </View>
        </View>

        <View className="bg-surface rounded-2xl p-6 gap-5">
          <View className="flex-row bg-bg rounded-xl p-1">
            <Pressable
              onPress={() => setRole("client")}
              className={`flex-1 items-center py-2 rounded-lg ${
                role === "client" ? "bg-surface" : ""
              }`}
            >
              <Text
                className={`font-semibold text-sm ${
                  role === "client" ? "text-ink" : "text-ink-faint"
                }`}
              >
                Client
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setRole("technician")}
              className={`flex-1 items-center py-2 rounded-lg ${
                role === "technician" ? "bg-surface" : ""
              }`}
            >
              <Text
                className={`font-semibold text-sm ${
                  role === "technician" ? "text-ink" : "text-ink-faint"
                }`}
              >
                IT technician
              </Text>
            </Pressable>
          </View>

          <View className="gap-4">
            <View className="gap-1.5">
              <Text className="font-medium text-xs text-ink-soft">Work email</Text>
              <View className="flex-row items-center gap-2 border border-border rounded-xl px-3 py-3">
                <Mail size={16} color="#8A93A1" />
                <TextInput
                  placeholder="you@company.com"
                  placeholderTextColor="#8A93A1"
                  className="flex-1 text-sm text-ink font-sans"
                />
              </View>
            </View>

            <View className="gap-1.5">
              <Text className="font-medium text-xs text-ink-soft">Password</Text>
              <View className="flex-row items-center gap-2 border border-border rounded-xl px-3 py-3">
                <Lock size={16} color="#8A93A1" />
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#8A93A1"
                  secureTextEntry
                  className="flex-1 text-sm text-ink font-sans"
                />
              </View>
            </View>
          </View>

          <Button label="Sign in" onPress={onSignIn} fullWidth />

          <Text className="text-center text-xs text-ink-faint">
            Forgot your password? Contact your IT administrator.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
