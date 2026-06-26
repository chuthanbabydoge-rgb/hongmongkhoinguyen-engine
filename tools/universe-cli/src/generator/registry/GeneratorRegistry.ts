import { BaseGenerator } from "../base/BaseGenerator.js";

export class GeneratorRegistry {

    private generators = new Map<string, BaseGenerator>();

    register(generator: BaseGenerator): void {

        this.generators.set(generator.type, generator);

    }

    get(type: string): BaseGenerator | undefined {

        return this.generators.get(type);

    }

    run(type: string, name: string): void {

        const generator = this.get(type);

        if (!generator) {

            throw new Error(`Generator "${type}" not found.`);

        }

        generator.generate(name);

    }

}