console.log("Grupp 16 script Oscar Ljungdell och Nicolas Pallard");

{
  let testA = "Test ett";
  console.log(testA);

  var testB;
  console.log("Test två");

  const testC = "Test tre";
  console.log(testC);
}

/* REFLEKTION 2

1. var = Ignorerar block, "läcker" ut ur block. Gäller i hela funktionen.

let = Är säkrare än var, gäller bara inne i blocket.

const = Får också blockscope som let, men värdet kan inte omassigneras, själva referensen är konstant.

2. Om man lägger console.log() FÖRE blocket kommer 'let test1' och 'const test3' ge ReferenceError.
'var test2' kommer ge Undefined eftersom 'var test2' skapas innan koden körs, men blir odefinierad tills den tilldelas.

Om man lägger console.log() INUTI blocket kommer 'let test1' och 'var test2' ge ReferenceError för att den är i en s.k Temporal Dead Zone,
så den är oåtkomlig innan deklarationen. Variablen existerar men kan inte användas. 'var test2' hoistas och blir tilldelas
undefined innan blocket körs. 

Om man lägger console.log() EFTER blocket kommer 'let test1' och 'const test3' ge ReferenceError eftersom de båda har blockscope.
'var test2' fungerar, den ignorerar blocket och blir global.

*/

console.log("Test 1", "3" == 3); /*True*/
console.log("Test 2", "3" == 5); /*False*/

console.log("Test 3", "3" === "3"); /*True*/
console.log("Test 4", "3" === 3); /*False*/

console.log("Test 5", NaN === NaN); /*False*/
console.log("Test 6", null == undefined); /*True*/
console.log("Test 7", null === undefined); /*False*/
console.log("Test 8", null === null); /*True*/

let a_test = undefined;
console.log("undefined test:", a_test ? "truthy" : "falsy"); /*falsy*/

/* REFLEKTION 3
1.
=== är striktare jämförelse. Den kräver både samma typ och samma värde.
Om typerna skiljer sig åt (string och number) blir resultatet alltid false.

== gör en typkonvertering om det behövs.
Det betyder att en string kan omvandlas till ett nummer för att jämförelsen ska stämma, t.ex. "3" blir 3.

2. När ett uttryck står ensamt i en ternary-operator eller if-sats, behandlas det som true om det är truthy, 
false om det är falsy, oavsett om det är ett boolean-värde eller inte. 
Javascript tittar bara om värdet "a_test" är sant eller falskt, i det här fallet är det "undefined" så det visas som "falsy"

3. NaN står för “Not a Number” och är aldrig lika med sig själv eller något annat, ett ogiltigt tal.
Undefined betyder att en variabeln är skapad men inte tilldelad något värde.
Null är en tilldelad variabel där värdet är tomt.

*/

let name = "Mikaela";

console.log("Global name före funktion:", name);

const greet = (name) => {
  console.log("Inuti funktionen, parameter name:", name);
  return "Hej " + name;
};

console.log(greet("Sara"));

console.log("Global name efter funktion: ", name);

/* REFLEKTION 4

1. Funktionsdeklaration 'function greet() {...}' hoistas, så man kan calla den innan den definieras  i koden.
Funktionsuttryck 'const greet = function() {...}' lagras i en variabel och hoistas inte på samma sätt, så man måste definiera den
innan call.
Arrowfunktion 'const greet = () => {...}' är kortare syntax och funkar som funktionsuttryck, och har inte sin egen "this" kontext.

Vi valde arrowfunktion eftersom den är mest lättläst och vi inte behöver den "klassiska" funktionen eller egen "this".

2. Om jag kan anropa en funktion innan den skapas beror på hur funktionen är skapad, funktionsdeklarationer kan callas både före och
efter den definieras pga hoisting. Funktionsuttryck och arrowfunktioner kan bara anropas efter att variabeln tilldelats, annars får
man en ReferenceError.

3. Den globala variablen är tillgänglig i hela scriptet.
Parametern 'name' i funktionen gäller bara inuti funktionen och skuggar den globala variabeln med samma namn.
Om man ändrar parametern påverkar det bara funktionen, inte den globala variablen.
Om man ändrar den globala variabeln påverkar det bara utskrifter utanför funktionen, det gör att utskrifter före, i, och efter kan visa
olika värden.

4. Parameter: namnet på den plats en funktion tar emot värden på.
Argument: det riktiga värdet man skickar in när en funktion callas.
Variabel: ett tilldelat namn i koden som lagrar ett värde.

*/
