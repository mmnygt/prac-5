class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.view.addBtn.addEventListener("click", () => {
            this.model.addRandomString();
            this.view.displayStrings(this.model.getAllStrings());
        });

        this.view.deleteBtn.addEventListener("click", () => {
            this.model.deleteRandomString();
            this.view.displayStrings(this.model.getAllStrings());
        });

        this.view.showBtn.addEventListener("click", () => {
            this.view.displayStrings(this.model.getAllStrings());
        });
    }
}