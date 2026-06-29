export abstract class BaseGenerator {

    abstract readonly type: string;

    abstract generate(name: string): void;

}