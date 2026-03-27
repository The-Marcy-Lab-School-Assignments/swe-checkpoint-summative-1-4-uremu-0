# Short Response Questions

Answer each question completely but concisely. Use proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or MDN, but do NOT copy and paste definitions verbatim — write answers in your own words.

You can earn up to **6 points per question** (3 points for technical content, 3 points for writing quality).

Before submitting, use a spell checker to ensure your responses are free of grammar and spelling errors.

---

### Question 1: Scope

The following code throws a `ReferenceError` at runtime. Explain **why** this error occurs. Your answer must use the word **scope**.

```js
const calculateFinalPrice = (price, hasCoupon) => {
  const taxMultiplier = 1.1;
  if (hasCoupon) {
    let finalPrice = (price - 5) * taxMultiplier;  
  } else {
    let finalPrice = price * taxMultiplier;
  }
  return finalPrice;
}

calculateFinalPrice(50, true);
```

**Your Answer:**

The following code throws an error because of the variable `finalPrice`. It is declared using `let` between the curly braces of the `if` and `else` statements. Because of this, it limits its scope to only those specific blocks. The program is unable to locate the variable. 


### Question 2: Encapsulation and Private Fields

Explain what **encapsulation** means in object-oriented programming. What does the `#` syntax do in a JavaScript class, and why is it useful?

**Your Answer:**

Encapsulation means the bundling or packing of functions and data into one component. It also refers to the methods that operate on that same data into one object. The `#` syntax is used to create private elements, which includes class methods and fields. The reason why this is useful is because it protects and prevents external code from manipulating or modifying an object's internal data. It also allows certain data to only be read within a certain class body.

### Question 3: Flexbox vs. CSS Grid

Explain the difference between **Flexbox** and **CSS Grid** and provide an example of a component of a website that would use each.

**Your Answer:**

Flexbox is described as a one-dimensional layout method which allows items to be be laid out in either a single column or row at a time, compared to CSS Grid which is a two-dimensional layout system and allows both rows and columns to be laid out at the same time. 

An example of a flexbox component would be the navigation bar of a website such as Safari or Google. Flexbox allows you to vertically center the list of links as well a push the logo of the website on one side and the menu items to the other side. CSS Grid handles the full layout of the website, such as determining where each large section is located on the page, making sure that the main content stays aligned with the sidebar in every screen size layout.


---

### Question 4: Async Execution Order

In what order will the numbers be logged when this code runs? List them and explain why they appear in that order.

```js
console.log('1');

const loadRecipe = async (id) => {
  console.log('2');
  const response = await fetch(`https://dummyjson.com/recipes/${id}`);
  const data = await response.json();
  console.log('3');
  return data;
};

loadRecipe(1);
console.log('4');
```

**Your Answer:**

The numbers would be logged 1,2,4,3. `1` is logged first because it is the first synchronous line of the script and is called first when the program starts. `2` is the second synchronous line and is logged as soon as the function is invoked. The reason why `4` is called is because it is the next synchronous line. `3` is called last because it resides after two `await` experessions within the request-response cycle. After the server processes the request and gets a response back with `response.json()` then the final number is logged.

---
