# linked-list-odin

This project is part of The Odin Project - Full Stack JavaScript curriculum.

The goal of this assignment was to build a fully functional **singly linked list** from scratch, reinforcing understanding of:

- Data structures
- Traversal logic
- Time complexity tradeoffs
- Edge case handling
- Clean class design

---

## 📌 Concepts Practiced

- Linked list structure
- Node relationships (value + pointer)
- Traversal from head
- Insertions and deletions
- Index-based access
- Linear search
- Time complexity analysis
- Edge case handling (empty list, single-node list)

---

## 🧱 Structure

### `LinkedList` Class

Represents the full list and manages operations.

Properties:

- `headNode`
- `length`

### `Node` Class

Represents each element in the list.

Properties:

- `value`
- `next`

---

## ⚙️ Implemented Methods

### Core Modifiers

- `append(value)` – Adds node to end of list
- `prepend(value)` – Adds node to start of list
- `pop()` – Removes last node and returns its value

### Accessors

- `size()` – Returns total number of nodes
- `head()` – Returns first node value
- `tail()` – Returns last node value
- `at(index)` – Returns value at given index

### Search Utilities

- `contains(value)` – Returns true if value exists
- `findIndex(value)` – Returns index of first matching value

### Representation

- `toString()` – Returns formatted string:
  ( value ) -> ( value ) -> ( value ) -> null

Returns an empty string if the list is empty.

---

## 🧠 Time Complexity Overview

| Operation | Complexity |
| --------- | ---------- |
| prepend   | O(1)       |
| append    | O(N)       |
| size      | O(1)       |
| head      | O(1)       |
| tail      | O(N)       |
| at(index) | O(N)       |
| pop       | O(N)       |
| contains  | O(N)       |
| findIndex | O(N)       |
| toString  | O(N)       |

---

## 🚀 Example Usage

```js
const list = new LinkedList();

list.append("dog");
list.append("cow");
list.prepend("cat");
list.prepend("parrot");

console.log(list.toString());
// ( parrot ) -> ( cat ) -> ( dog ) -> ( cow ) -> null
```
