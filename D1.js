/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* Un datatype può esser visto come un contenitore, a cui mettere un etichetta con un nome, che racchiude qualcosa. 
In base a cosa voglio inserire nel contenitore, cambierò quello che ci metto dentro.

I tipi di contenuto possono essere:

-Stringa --> combinazione di lettere (caratteri) in serie quindi ad esempio parole o nomi propri es: "Piero", "abc"
-Numeri --> interi o con la virgola, negativi ecc es: 1, 30, 2,5, -7
-Boolean --> Processo o operazione logica che da come risultato vero (true) o falso (false)
- Undefined --> Non ancora definito, ho riservato nel contenitore uno spazio che è vuoto ma è "prenotato". 
Quindi do solo il nome al contenitore
-Null --> Valore vuoto, non contiene niente. E' un niente intenzionale, quindi per scelta non contiene niente.
Do il nome al contenitore e dico che è vuoto.


/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let myName = "Giorgia";
console.log(myName);

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/
/* Opz1 */

let numb1 = 12;
let numb2 = 20;
let sum1 = numb1 + numb2;
console.log(sum1);

/* Opz2 */

let sum2 = 12 + 20;
console.log(sum2);

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

let x = 12;
console.log(x);

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

/*let myName = "Ragnoli";
Uncaught SyntaxError: Identifier 'myName' has already been declared (at D1.js:50:5)*/

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

/*opz1 */

let numb3 = 4;
let sub1 = numb3 - x;
console.log(sub1);

/*opz2 */
let sub2 = 4 - x;
console.log(sub2);
/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/
let name1 = "john";
let name2 = "John";

console.log(name1 === name2);

/*

D1.js:86 false */

/* opz2 */

console.log(name1 != name2);

/*D1.js:93 true
 */

let name2Lower = name2.toLowerCase();
console.log(name2Lower);

console.log(name1 === name2Lower);

/*
D1.js:102 true 
*/

/*Tutte le risposte della console

D1.js:33 Giorgia
D1.js:43 32
D1.js:48 32
D1.js:55 12
D1.js:73 -8
D1.js:77 -8
D1.js:86 false
D1.js:94 true
D1.js:100 john
D1.js:102 true
*/
