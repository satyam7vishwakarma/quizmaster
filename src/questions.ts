export type Difficulty = "Easy" | "Medium" | "Hard";

export type Question = {
  category: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

function q(
  category: string,
  difficulty: Difficulty,
  question: string,
  options: string[],
  answer: number,
  explanation: string
): Question {
  return {category,difficulty,question,options,answer,explanation};
}

export const questions: Question[] = [
  q("HTML","Easy","What does HTML stand for?",
    ["Hyper Text Markup Language","High Text Machine Language","Hyper Transfer Markup Language","Home Tool Markup Language"],0,
    "HTML stands for Hyper Text Markup Language and defines the structure of web pages."),

  q("HTML","Easy","Which element creates a hyperlink?",
    ["<link>","<a>","<href>","<url>"],1,
    "The anchor element creates hyperlinks using the href attribute."),

  q("HTML","Easy","Which element displays an image?",
    ["<picture-file>","<image>","<img>","<src>"],2,
    "The img element embeds an image using its src attribute."),

  q("HTML","Medium","What is the purpose of the alt attribute?",
    ["Change image color","Provide alternative text","Set image width","Compress an image"],1,
    "Alternative text provides an accessible description of an image."),

  q("HTML","Medium","Which element represents independent self-contained content?",
    ["<span>","<div>","<article>","<b>"],2,
    "Article represents content that can stand independently."),

  q("HTML","Hard","What does the defer attribute do on a classic external script?",
    ["Blocks HTML parsing","Executes before HTML parsing","Executes after document parsing","Disables JavaScript"],2,
    "A deferred classic external script executes after parsing and before DOMContentLoaded."),

  q("HTML","Hard","Which attribute associates a label with an input?",
    ["for","target","name","action"],0,
    "The label's for attribute references the input's id."),

  q("CSS","Easy","Which property changes text color?",
    ["font-color","background","color","text-style"],2,
    "The color property controls foreground text color."),

  q("CSS","Easy","Which property creates rounded corners?",
    ["corner-radius","border-radius","border-round","radius"],1,
    "Border-radius rounds the corners of an element."),

  q("CSS","Easy","Which property adds space inside an element's border?",
    ["margin","padding","gap","outline"],1,
    "Padding adds space between content and the border."),

  q("CSS","Medium","Which declaration enables Flexbox?",
    ["display: flex","position: flex","layout: flex","flex: display"],0,
    "Display flex establishes a flex formatting context."),

  q("CSS","Medium","Which unit is relative to the root font size?",
    ["px","vw","rem","vh"],2,
    "The rem unit is relative to the root element's font size."),

  q("CSS","Hard","Which selector has the highest specificity?",
    [".card","#card","div","*"],1,
    "An ID selector has higher specificity than class and type selectors."),

  q("CSS","Hard","What does box-sizing: border-box do?",
    ["Excludes padding","Includes padding and border in declared width","Removes the border","Changes margin"],1,
    "Border-box includes padding and border within the specified dimensions."),

  q("JavaScript","Easy","Which keyword declares a block-scoped variable?",
    ["define","let","variable","static"],1,
    "Let declares a block-scoped variable that can be reassigned."),

  q("JavaScript","Easy","Which method converts JSON text into a JavaScript value?",
    ["JSON.stringify()","JSON.convert()","JSON.parse()","JSON.read()"],2,
    "JSON.parse converts valid JSON text into a JavaScript value."),

  q("JavaScript","Easy","What is the result of typeof 42?",
    ["integer","number","float","object"],1,
    "JavaScript uses number for ordinary numeric values."),

  q("JavaScript","Medium","Which array method creates a new array by transforming each element?",
    ["map()","push()","pop()","forEach()"],0,
    "Map returns a new array containing transformed values."),

  q("JavaScript","Medium","What does strict equality compare?",
    ["Only value","Only type","Value without type coercion","String length"],2,
    "Strict equality compares without coercing operand types."),

  q("JavaScript","Hard","Which callback runs first after synchronous code?",
    ["setTimeout callback","Resolved Promise.then callback","setInterval callback","All simultaneously"],1,
    "Promise callbacks use the microtask queue, processed before the next timer task."),

  q("JavaScript","Hard","What is a closure?",
    ["A destroyed function","A function with access to its lexical environment","An array method","A browser event"],1,
    "A closure retains access to variables in its surrounding lexical scope."),

  q("React","Easy","Which hook manages local component state?",
    ["useEffect","useRef","useState","useMemo"],2,
    "useState provides a state value and a function to update it."),

  q("React","Easy","What is JSX?",
    ["A database","An HTML-like syntax extension for JavaScript","A CSS framework","A web server"],1,
    "JSX lets developers describe UI using markup-like syntax in JavaScript."),

  q("React","Easy","How are values passed from a parent to a child component?",
    ["Props","Cookies","Sessions","Services"],0,
    "Props are inputs provided to a React component."),

  q("React","Medium","Why are keys used when rendering lists?",
    ["To encrypt data","To style components","To identify items between renders","To prevent all rerenders"],2,
    "Stable keys help React match list items across renders."),

  q("React","Medium","Which hook is useful for retaining a mutable value without causing a rerender?",
    ["useState","useRef","useContext","useEffect"],1,
    "Mutating a ref does not trigger a render."),

  q("React","Hard","When does an Effect cleanup run?",
    ["Only after installation","Before relevant Effect reruns and on unmount","Only on the server","Never automatically"],1,
    "React cleans up the previous Effect before rerunning it and when the component unmounts."),

  q("React","Hard","Which state update correctly uses the previous value?",
    ["setCount(count++)","setCount(old => old + 1)","count = count + 1","setCount = count + 1"],1,
    "The functional updater receives the previous pending state."),

  q("General IT","Easy","What does CPU stand for?",
    ["Central Processing Unit","Computer Program Utility","Core Processing User","Central Power Unit"],0,
    "The CPU executes instructions and performs computations."),

  q("General IT","Easy","Which protocol is used for encrypted web communication?",
    ["FTP","HTTP","HTTPS","SMTP"],2,
    "HTTPS uses TLS to protect HTTP communication."),

  q("General IT","Easy","Which tool is commonly used for version control?",
    ["Git","Photoshop","Excel","Chrome"],0,
    "Git tracks changes in files and supports collaborative development."),

  q("General IT","Medium","What is a primary key in a relational database?",
    ["A password","A unique identifier for a row","A table name","A backup file"],1,
    "A primary key uniquely identifies each row in a table."),

  q("General IT","Medium","What does HTTP status 404 mean?",
    ["Success","Unauthorized","Not Found","Server Error"],2,
    "404 indicates that the requested resource was not found."),

  q("General IT","Hard","Which HTTP method is designed to be idempotent?",
    ["POST","CONNECT","PUT","PATCH"],2,
    "Repeated identical PUT requests are intended to have the same effect as one request."),

  q("General IT","Hard","What is the main purpose of a database index?",
    ["Encrypt every row","Improve query lookup performance","Delete duplicate tables","Replace the database"],1,
    "Indexes improve lookup speed at the cost of storage and some write overhead.")
];