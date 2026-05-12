class Model {
    constructor() {
        this.strings = [];
    }

    generateRandomString(length = 8) {
        let result = "";

        for (let i = 0; i < length; i++) {
            const randomAscii = Math.floor(Math.random() * (122 - 65 + 1)) + 65;
            const character = String.fromCharCode(randomAscii);

            if (/[A-Za-z]/.test(character)) {
                result += character;
            } else {
                i--;
            }
        }

        return result;
    }

    addRandomString() {
        const randomString = this.generateRandomString();
        this.strings.push(randomString);
    }

    deleteRandomString() {
        this.strings.pop();
    }

    getAllStrings() {
        return this.strings;
    }
}