import EventEmitter from "events";
import type Config from "./@types/config";

declare interface ServerEvents {
  // add: (el: string, wasNew: boolean) => void;
  configLoaded: (config: Config) => void;
}

declare interface ServerEvents {
  on<U extends keyof ServerEvents>(event: U, listener: ServerEvents[U]): this;
  emit<U extends keyof ServerEvents>(
    event: U,
    // @ts-ignore
    ...args: Parameters<ServerEvents[U]>
  ): boolean;
}

class ServerEvents extends EventEmitter {
  constructor() {
    super();
  }
}

const serverEvents = new ServerEvents();

export default serverEvents;
