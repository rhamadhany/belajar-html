export class TodoModel {
    constructor({
                    id,
                    title,
                    description,
                    isComplete = false
                }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.isComplete = isComplete;

    };

    toJson() {
        return {
            id: this.id, title: this.title,
            description: this.description,
            isComplete: this.isComplete,
        };
    }


    static fromJson(json) {

        return new TodoModel({
            id: json.id,
            title: json.title,
            description: json.description,
            isComplete: json.isComplete,
        });
    }
}