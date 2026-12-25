function choose(x,y) {
  if (x > y) {return x;} else {return y;}
}
function smooth(x,y,z) {
  return x + y * z;
}
function condition(a,b,c) {
  if (a) {return b;} else {return c;} 
}
function random() {
  return Math.round(Math.random);
}
function atan2(x,y) { 
  return Math.atan(x / y);
}
function greet(name) {
  return "hello " + name;
}
function getMetaVar() {
  const array = ["foo","bar","baz"];
  return array[Math.round(Math.random() * 3)];
}
function example() {
  return 'console("Hello, world!")';
}
function foobars() {
  return "foobars are yummy";
}
function username(user) {
  return user + Math.round(Math.random() * 1234567890);
}


