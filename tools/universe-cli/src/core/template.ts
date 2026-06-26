export class TemplateEngine {

    render(
        template: string,
        data: Record<string, string>
    ): string {

        let result = template;

        for (const key in data) {

            result = result.replaceAll(

                `{{${key}}}`,

                data[key]

            );

        }

        return result;

    }

}