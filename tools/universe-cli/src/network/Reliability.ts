import { EventEmitter } from "events";
import { NetworkLogger } from "./NetworkLogger.js";

export class Reliability extends EventEmitter {
  private sequence = 0;
  private ackedSequences = new Set<number>();
  private nakSequences = new Set<number>();
  private rtt = 0;
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  send(sequence: number): void {
    this.sequence = sequence;
    this.logger.debug(`Sent packet with sequence ${sequence}`);
  }

  ack(sequence: number): void {
    this.ackedSequences.add(sequence);
    this.emit("acked", sequence);
    this.logger.debug(`Acked packet ${sequence}`);
  }

  nak(sequence: number): void {
    this.nakSequences.add(sequence);
    this.emit("naked", sequence);
    this.logger.debug(`Naked packet ${sequence}`);
  }

  retransmit(sequence: number): void {
    this.emit("retransmit", sequence);
    this.logger.debug(`Retransmitting packet ${sequence}`);
  }

  updateRTT(rtt: number): void {
    this.rtt = rtt;
    this.logger.debug(`RTT updated to ${rtt}ms`);
  }

  getRTT(): number {
    return this.rtt;
  }

  isAcked(sequence: number): boolean {
    return this.ackedSequences.has(sequence);
  }

  isNaked(sequence: number): boolean {
    return this.nakSequences.has(sequence);
  }

  cleanup(): void {
    this.ackedSequences.clear();
    this.nakSequences.clear();
  }
}
