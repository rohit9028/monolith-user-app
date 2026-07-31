import api from "./api";

export const sendAiChatMessage = (message, history = []) => {
  return api.post("/ai/chat", { message, history });
};
