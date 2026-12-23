function choose(x,y) {
  if (x > y) {return x;} else {return y;}
}
function smooth(x,y,z) {
  return x + y * z;
}
function cond(a,b,c) {
  if (a) {return b;} else {return c;} 
}
function random() {
  return Math.round(Math.random);
}
function getRatio(x,y) { 
  return x / y; 
}
function greet(name) {
  return "hello " + name;
}
function getMetaVar() {
  const array = ["foo","bar","baz","qux","quux","abc","foobar","foobaz","fooqux","fooquux","abcxyz","xyz"];
  return array[Math.round(Math.random() * 11)];
}
function example() {
  return 'console("Hello, world!")' // fact: this is how brits will do
}

