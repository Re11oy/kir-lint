// A comment that tells the story of a change goes stale the day it's merged.
// The story lives in git; a comment says why the code is this way now.

const HISTORY = [
  /#\d{2,4}\b/,
  /\blegacy\b/i,
  /\bused to\b/i,
  /\bpreviously\b/i,
  /\bformerly\b/i,
  /\bkept for\b/i,
  /\bbefore we\b/i,
  /\bwe now\b/i,
  /\bold (?:code|version|docs?|behaviou?r|flow|path)\b/i,
];

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Comments say why the code is this way, not its history" },
    schema: [],
    messages: {
      history:
        "This comment tells history (an issue number, legacy, what the code used to do). That belongs in the commit message. Delete it, or say in one line why the code is this way now. Old data kept alive is a migration to finish, not a comment.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (/^\s*(?:eslint|@ts-|prettier-ignore|global\s)/.test(comment.value)) continue;
          if (HISTORY.some((pattern) => pattern.test(comment.value)))
            context.report({ loc: comment.loc, messageId: "history" });
        }
      },
    };
  },
};
