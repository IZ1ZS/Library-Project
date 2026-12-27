const assert = require('node:assert/strict')
const [book, copy, member, loan, hold] =
  ['books','copies','members','loans','reservations']
    .map(name => require('./data/samples/' + name + '.json'))
assert.equal(copy.bookId, book._id)
assert.equal(hold.bookId, book._id)
assert.equal(hold.memberId, member._id)
assert.equal(loan.memberId, member._id)
assert.equal(loan.copyId, copy._id)
assert.equal(loan.titleAtIssue, book.title)
assert.equal(book.available, Number(copy.state === 'available'))
assert.equal(copy.state, 'onLoan')
assert.equal(loan.state, 'active')
assert.equal(hold.state, 'fulfilled')
assert(Date.parse(hold.placed.$date) < Date.parse(loan.issued.$date))
assert.equal(Date.parse(loan.due.$date) - Date.parse(loan.issued.$date),
  loan.terms.days * 86400000)
console.log('Sample references, status, count and dates agree.')
