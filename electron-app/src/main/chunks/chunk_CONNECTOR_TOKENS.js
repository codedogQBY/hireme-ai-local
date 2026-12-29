import {
  FILLER_TURN_TOKENS,
  FOLLOW_UP_ASK_TOKENS,
  FOLLOW_UP_TOKENS,
  tokenIndex,
} from "./chunk_FILLER_TURN_TOKENS.js";
import {
  CONTENT_STRIP_TOKENS,
  FOLLOW_UP_COMPANION_TOKENS,
  NO_ANSWER_TOKENS,
  PRONOUN_TOKENS,
} from "./chunk_FOLLOW_UP_COMPANION_TOKENS.js";
const CONNECTOR_TOKENS = Object.freeze([
  "那",
  "然后",
  "就是",
  "所以",
  "但是",
  "不过",
  "而且",
  "还有",
  "比如",
  "比如说",
  "接下来",
  "以及",
  "并且",
  "同时",
  "另外",
  "或者",
  "and",
  "but",
  "so",
  "then",
  "also",
  "like",
  "for example",
]);
export const FOLLOW_UP = tokenIndex(FOLLOW_UP_TOKENS);
export const FOLLOW_UP_WITH_ASK = tokenIndex([
  ...FOLLOW_UP_TOKENS,
  ...FOLLOW_UP_ASK_TOKENS,
]);
export const CONNECTOR = tokenIndex(CONNECTOR_TOKENS);
export const PRONOUN = tokenIndex(PRONOUN_TOKENS);
export const COMPANION = tokenIndex(FOLLOW_UP_COMPANION_TOKENS);
export const FILLER = tokenIndex(FILLER_TURN_TOKENS);
export const NO_ANSWER = tokenIndex(NO_ANSWER_TOKENS);
export const STRIP = tokenIndex(CONTENT_STRIP_TOKENS);
