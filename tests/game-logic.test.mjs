import assert from "node:assert/strict";
import test from "node:test";

import {
  GRID_SIZE,
  createInitialState,
  placeFood,
  queueDirection,
  restartGame,
  stepGame,
  togglePause,
} from "../src/game-logic.js";

test("createInitialState starts with 3-segment snake and food off the snake", () => {
  const state = createInitialState(() => 0);
  assert.equal(state.gridSize, GRID_SIZE);
  assert.equal(state.snake.length, 3);
  assert.equal(state.score, 0);
  assert.equal(state.isGameOver, false);
  assert.equal(state.isPaused, false);
  assert.ok(state.food);
  assert.equal(
    state.snake.some((s) => s.x === state.food.x && s.y === state.food.y),
    false,
  );
});

test("stepGame moves forward and ignores direct reversal", () => {
  let state = createInitialState(() => 0);
  const startHead = state.snake[0];
  state = queueDirection(state, "left"); // opposite of right -> ignored
  state = stepGame(state, () => 0);
  assert.deepEqual(state.snake[0], { x: startHead.x + 1, y: startHead.y });
  assert.equal(state.direction, "right");
});

test("eating food grows snake and increments score", () => {
  const state = {
    ...createInitialState(() => 0),
    food: { x: 9, y: 8 },
  };
  const next = stepGame(state, () => 0);
  assert.equal(next.score, 1);
  assert.equal(next.snake.length, 4);
  assert.deepEqual(next.snake[0], { x: 9, y: 8 });
  assert.equal(next.isGameOver, false);
});

test("wall collision ends the game", () => {
  const state = {
    gridSize: 4,
    snake: [
      { x: 3, y: 1 },
      { x: 2, y: 1 },
    ],
    direction: "right",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    isRunning: true,
    isPaused: false,
    isGameOver: false,
  };
  const next = stepGame(state, () => 0);
  assert.equal(next.isGameOver, true);
  assert.equal(next.isRunning, false);
});

test("self collision ends the game", () => {
  const state = {
    gridSize: 6,
    snake: [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 3, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 1 },
    ],
    direction: "up",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    isRunning: true,
    isPaused: false,
    isGameOver: false,
  };
  const next = stepGame(state, () => 0);
  assert.equal(next.isGameOver, true);
});

test("togglePause freezes stepGame and restartGame resets state", () => {
  let state = createInitialState(() => 0);
  state = togglePause(state);
  assert.equal(state.isPaused, true);
  assert.deepEqual(stepGame(state, () => 0), state);
  const reset = restartGame(() => 0);
  assert.equal(reset.isPaused, false);
  assert.equal(reset.score, 0);
  assert.equal(reset.snake.length, 3);
});

test("placeFood returns null when grid is completely filled", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 },
  ];
  assert.equal(placeFood(snake, 2, () => 0), null);
});
