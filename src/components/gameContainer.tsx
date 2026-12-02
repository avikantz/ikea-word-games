"use client";

import React, { forwardRef } from "react";
import { Box, BoxProps, VStack } from "@chakra-ui/react";

import { PADDING } from "@/theme";

interface GameContainerProps extends Partial<BoxProps> {
  shouldSnap?: boolean;
}

export const GameContainer = forwardRef<HTMLDivElement, GameContainerProps>(
  ({ shouldSnap, children, className, ...props }, ref) => (
    <Box
      minH="100vh"
      id="gameContainer"
      className={[shouldSnap ? "game-container--snap" : undefined, className].filter(Boolean).join(" ") || undefined}
      {...props}
      ref={ref}
    >
      <VStack alignItems="stretch" py={PADDING.DEFAULT} minH="100vh" justifyContent="space-between" spacing={PADDING.LG}>
        {children}
      </VStack>
    </Box>
  ),
);
GameContainer.displayName = "GameContainer";
