class LinkedList {
  constructor() {
    this.headNode = null;
    this.length = 0;
  }
  append(data) {
    const newNode = new Node(data);
    if (!this.headNode) {
      this.headNode = newNode;
    } else {
      let current = this.headNode;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.length++;
  }

  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.headNode;
    this.headNode = newNode;
    this.length++;
  }

  size() {
    return this.length;
  }

  head() {
    return this.headNode ? this.headNode.value : undefined;
  }

  tail() {
    if (!this.headNode) return undefined;
    let current = this.headNode;
    while (current.next) {
      current = current.next;
    }
    return current.value;
  }

  at(index) {
    let current = this.headNode;
    let i = 0;
    while (current) {
      if (i === index) return current.value;
      current = current.next;
      i++;
    }
    return undefined;
  }

  pop() {
    if (!this.headNode) return undefined;
    if (!this.headNode.next) {
      const value = this.headNode.value;
      this.headNode = null;
      this.length--;
      return value;
    }

    let current = this.headNode;
    while (current.next.next) {
      current = current.next;
    }

    const value = current.next.value;
    current.next = null;
    this.length--;
    return value;
  }

  contains(txt) {
    let current = this.headNode;
    while (current != null) {
      if (current.value === txt) return true;

      current = current.next;
    }
    return false;
  }

  findIndex(txt) {
    let i = 0;
    let current = this.headNode;
    while (current != null) {
      if (current.value === txt) return i;
      current = current.next;
      i++;
    }
    return -1;
  }

  toString() {
    let current = this.headNode;
    let result = "";

    while (current) {
      result += `( ${current.value} ) -> `;
      current = current.next;
    }

    if (result) {
      result += "null";
    }

    return result;
  }
}

class Node {
  constructor(data) {
    this.value = data;
    this.next = null;
  }
}

export { LinkedList, Node };

// the linked list will have head as null and length
// the node will have value and nextNode
