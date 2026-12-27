# Library management · MongoDB

Assignment 3 models a campus library. Each book represents one edition. Each copy has its own barcode. A reader can reserve an edition and borrow a specific copy.

- [Conceptual ERD](docs/a3/ERD.svg) and [MongoDB CRD](docs/a3/CRD.svg)
- [Five matching Extended JSON documents](data/samples/)
- [Three read queries](queries.js) and [sample checks](check.js)

Run `node check.js` from this directory. To try the queries, import each file with `mongoimport --db library_a3 --collection books --file data/samples/books.json` (replace both occurrences of books with each collection name). Use a fresh local database. Run `mongosh library_a3 --file queries.js`. The sample reservation records the fulfilled request that preceded the loan.

## Write rules

Checkout conditionally claims an available copy, inserts an active loan with frozen terms, decrements the edition counter and fulfills any matching request in one transaction. Abort if the claim fails. A return closes only an active loan, releases the copy and restores the counter once. Reconcile counters against available copies after imports. Store time in UTC. Indexes are planned for the Endterm.
