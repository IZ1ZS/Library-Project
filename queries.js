// 1. Look up an exact title and its live availability.
printjson(db.books.find(
  {title: "The Hobbit"},
  {title: 1, author: 1, available: 1}
).toArray())

// 2. Show the reader's active loans in due-date order.
printjson(db.loans.find(
  {memberId: "M305", state: "active"},
  {titleAtIssue: 1, copyId: 1, due: 1}
).sort({due: 1}).toArray())

// 3. Scan a physical copy at the desk.
printjson(db.copies.findOne(
  {_id: "C720"},
  {bookId: 1, shelf: 1, state: 1}
))
