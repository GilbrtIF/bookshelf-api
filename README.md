# Bookshelf API · Express

A REST API for tracking books and reading progress. Built with Node.js, Express 5 and Nano ID as a Dicoding coursework project.

This edition uses Express and ES modules. The earlier Hapi implementation is separate. Books are held in an array and disappear when the server stops. The API has no authentication. Use local sample data only.

[Petunjuk dalam bahasa Indonesia](PANDUAN.md)

## Run locally

Tested with Node.js 24. Run the following commands from the project root.

```sh
npm ci
npm start
```

Open http://localhost:9000/books to see the collection. An empty list is expected on startup.

## Endpoints

| Method | Route | Result |
| --- | --- | --- |
| POST | /books | Create a book and return its ID |
| GET | /books | List IDs, names and publishers |
| GET | /books/:bookId | Get all fields for one book |
| PUT | /books/:bookId | Replace the editable fields |
| DELETE | /books/:bookId | Remove a book |

Send JSON with the following fields for POST and PUT.

```json
{
  "name": "Learning JavaScript",
  "year": 2026,
  "author": "A. Writer",
  "summary": "An introduction to JavaScript.",
  "publisher": "Example Press",
  "pageCount": 200,
  "readPage": 50,
  "reading": true
}
```

The server rejects missing or blank names and reading progress above the page count. It computes the finished flag from pageCount and readPage.

Try GET /books?name=java&reading=1&finished=0 to find matching titles currently being read and unfinished. Title matching ignores case.

## Verification

Run npm run lint to check code style. For integration tests, start a fresh server on port 9000. Import both JSON files from the postman folder into Postman, select the Bookshelf API Test environment and run the entire collection in order.

The included submission collection passed 104 assertions across 32 HTTP requests in a local Newman run.

## Credits

Gilbert Christian Rumtotmey · UPN “Veteran” Jawa Timur

Dicoding Bookshelf API submission. Portfolio preparation included AI-assisted input validation, documentation and local testing.
