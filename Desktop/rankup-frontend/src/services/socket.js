// Setup inside SocketContext to provide via React Context 
// This file is just for independent util exports if needed in the future
export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_QUEUE: 'join_queue',
  LEAVE_QUEUE: 'leave_queue',
  MATCH_FOUND: 'match_found',
  ROOM_JOINED: 'room_joined',
  NEW_QUESTION: 'new_question',
  SUBMIT_ANSWER: 'submit_answer',
  ANSWER_RESULT: 'answer_result',
  SCORE_UPDATE: 'score_update',
  DUEL_END: 'duel_end',
  OPPONENT_LEFT: 'opponent_left'
};
