const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

const DATA_FOLDER = path.join(__dirname, "../data");
const OUTPUT = path.join(__dirname, "../public/books.json");

async function build() {

    const files = fs.readdirSync(DATA_FOLDER)
        .filter(file => file.endsWith(".pdf"));

    const books = [];

    for (const file of files) {

        console.log("Reading:", file);

        const buffer = fs.readFileSync(path.join(DATA_FOLDER, file));

        const data = await pdfParse(buffer);

        books.push({
            book: file.replace(".pdf", ""),
            text: data.text
        });

    }

    fs.writeFileSync(
        OUTPUT,
        JSON.stringify(books, null, 2),
        "utf8"
    );

    console.log("books.json created successfully");

}

build();