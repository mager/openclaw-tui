export type PanelId = 'chat-main' | 'chat-secondary' | 'sessions' | 'models';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface Session {
  id: string;
  name: string;
  model: string;
  messages: Message[];
}

export interface Model {
  id: string;
  label: string;
  isDefault?: boolean;
}

export interface AppState {
  activePanel: PanelId;
  activeSessionIndex: number;
  activeModelIndex: number;
  selectedModelIndex: number;
  showHelp: boolean;
  sessions: Session[];
  models: Model[];
}
