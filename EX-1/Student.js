import fs from "fs";

const filePath = "./hello.txt";

// Write file asynchronously
fs.writeFile(filePath, "Hello CADT!", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("File written!");

    // Read file asynchronously
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("File content:", data);
    });
});