"use client";

import { useMemo, useRef, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useKeyboardInset } from "@/hooks/useKeyboardInset";

type MessageItem = {
  id: number;
  author: string;
  text: string;
  time: string;
};

export default function MobileInteractionView() {
  useKeyboardInset();

  const initialItems = useMemo<MessageItem[]>(
    () =>
      Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        author: index % 3 === 0 ? "System" : index % 2 === 0 ? "Support" : "User",
        text: `Message item #${index + 1} for scroll testing in WebView.`,
        time: `10:${String(index).padStart(2, "0")}`,
      })),
    [],
  );

  const [items, setItems] = useState<MessageItem[]>(initialItems);
  const [message, setMessage] = useState("");
  const viewportRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextMessage = message.trim();
    if (!nextMessage) {
      return;
    }

    setItems((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        author: "You",
        text: nextMessage,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setMessage("");

    requestAnimationFrame(() => {
      const viewport = viewportRef.current;
      if (viewport) {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
      }
    });
  };

  return (
    <Box className="mobile-shell">
      {/* <Paper className="header-fixed" withBorder radius={0}> */}
        <Group justify="space-between" className="header-fixed" wrap="nowrap" align="center">
          <Button
            variant="subtle"
            color="dark"
            className="touch-target"
            onClick={() => window.history.back()}
            aria-label="Back"
          >
            ← Back
          </Button>
          <Text fw={700} size="sm">
            Mobile Interaction View
          </Text>
          <Box w={84} />
        </Group>
      {/* </Paper> */}

      <ScrollArea
        className="content-scroll"
        viewportRef={viewportRef}
        type="scroll"
        scrollbarSize={6}
      >
        <Stack gap="sm" py="sm">
          {items.map((item) => (
            <Paper key={item.id} withBorder radius="md" p="sm">
              <Group justify="space-between" mb={4}>
                <Badge variant="light">{item.author}</Badge>
                <Text size="xs" c="dimmed">
                  {item.time}
                </Text>
              </Group>
              <Text size="sm">{item.text}</Text>
            </Paper>
          ))}
        </Stack>
      </ScrollArea>

      <Paper
        component="form"
        className="bottom-fixed"
        withBorder
        radius={0}
        onSubmit={handleSubmit}
      >
        <Group gap="sm" align="end" wrap="nowrap">
          <TextInput
            value={message}
            onChange={(event) => setMessage(event.currentTarget.value)}
            placeholder="Type your message..."
            aria-label="Message input"
            flex={1}
            styles={{
              input: {
                minHeight: 44,
              },
            }}
          />
          <Button type="submit" className="touch-target" disabled={!message.trim()}>
            Send
          </Button>
        </Group>
      </Paper>
    </Box>
  );
}
