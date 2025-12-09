import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";

const scoringOptions = [
  { label: "1 x ⚀ (+100)", value: 100 },
  { label: "1 x ⚄ (+50)", value: 50 },
  { label: "3 x ⚀ (+300)", value: 300 },
  { label: "3 x ⚁ (+200)", value: 200 },
  { label: "3 x ⚂ (+300)", value: 300 },
  { label: "3 x ⚃ (+400)", value: 400 },
  { label: "3 x ⚄ (+500)", value: 500 },
  { label: "3 x ⚅ (+600)", value: 600 },
  { label: "Four of a Kind (+1000)", value: 1000 },
  { label: "Five of a Kind (+2000)", value: 2000 },
  { label: "Six of a Kind (+3000)", value: 3000 },
  { label: "⚀⚁⚂⚃⚄⚅ (+1500)", value: 1500 },
  { label: "Three Pairs (+1500)", value: 1500 },
  { label: "Four of a Kind + a Pair (+1500)", value: 1500 },
  { label: "Two Triplets (+2500)", value: 2500 },
];

export default function FarkleCalculator() {
  ...
}
