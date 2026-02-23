import { LinkedList, Node } from "./linkedList.js";

const list = new LinkedList();

list.append("dog");
list.append("cow");
list.prepend("cat");
list.prepend("parrot");
list.append("parrot");

console.log(list.toString());
console.log("Total Length of the list: ", list.size());
console.log(`Head -> ${list.head()}`);
console.log(`Tail -> ${list.tail()}`);
console.log(`At 2 -> ${list.at(2)}`);
console.log(`Popped value -> ${list.pop()}`);
console.log(`After Pop -> ${list.toString()}`);
console.log("Total Length of the list after pop: ", list.size());
console.log(list.contains("x"));
console.log(list.findIndex("parrot"));
