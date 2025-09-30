//1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
//gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
//gnidoC"
//2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
//gnitirw edoc tuB"
//3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
//.lanoisseforp a ekil leef ot evah t'nod uoY"
//4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
//tcefrep eht rof tiaw t'noD .yadot trats tsuJ"

const message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
const message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
const message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
const message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
const messages = [message1, message2, message3, message4];

messages.forEach((msg, index) => {
    const decodedMessage = msg.split('').reverse().join('');
    console.log(`Decoded Message ${index + 1}: ${decodedMessage}`);
});

// Task 2: Write your own reverse messages
const myMessages = [
    "I do need to eat something today.",
    "I'm almost done knitting this vest, it's blue and will be so warm.",
    "There's also this cardigan that I'm making for my partner, I'm hoping to not fall victim to the sweater curse.",
    "The sweater curse isn't a real curse, but it is a big thing in the craft community."
];
myMessages.forEach((msg, index) => {
    const reversedMessage = msg.split('').reverse().join('');
    console.log(`Reversed Message ${index + 1}: ${reversedMessage}`);
});
