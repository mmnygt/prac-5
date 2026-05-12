class View {
    constructor() {
        this.addBtn = document.getElementById("addBtn");
        this.deleteBtn = document.getElementById("deleteBtn");
        this.showBtn = document.getElementById("showBtn");
        this.stringList = document.getElementById("stringList");
    }

    displayStrings(strings) {
        this.stringList.innerHTML = "";

        strings.forEach((text, index) => {
            const li = document.createElement("li");
            li.textContent = `${index + 1}. ${text}`;
            this.stringList.appendChild(li);
        });
    }
}