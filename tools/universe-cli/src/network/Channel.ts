export enum ChannelType {
  Reliable = "reliable",
  Unreliable = "unreliable",
  ReliableOrdered = "reliable-ordered",
  ReliableSequenced = "reliable-sequenced",
  Voice = "voice",
  File = "file",
  Custom = "custom"
}

export interface Channel {
  id: number;
  type: ChannelType;
  priority: number;
}
