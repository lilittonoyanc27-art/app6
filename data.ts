import { VerbInfo, GameSet } from './types';

export const VERBS: Record<string, VerbInfo> = {
  lavar: {
    infinitive: "lavar",
    reflexive: "lavarse",
    meaning: "լվանալ (ինչ-որ բան կամ ինչ-որ մեկին)",
    reflexiveMeaning: "լվացվել (ինքն իրեն լվանալ)",
    conjugation: {
      yo: "lavo",
      tu: "lavas",
      el: "lava",
      nosotros: "lavamos",
      vosotros: "laváis",
      ellos: "lavan"
    },
    reflexiveConjugation: {
      yo: "me lavo",
      tu: "te lavas",
      el: "se lava",
      nosotros: "nos lavamos",
      vosotros: "os laváis",
      ellos: "se lavan"
    }
  },
  levantar: {
    infinitive: "levantar",
    reflexive: "levantarse",
    meaning: "բարձրացնել (ինչ-որ բան կամ ինչ-որ մեկին)",
    reflexiveMeaning: "վեր կենալ, արթնանալ",
    conjugation: {
      yo: "levanto",
      tu: "levantas",
      el: "levanta",
      nosotros: "levantamos",
      vosotros: "levantáis",
      ellos: "levantan"
    },
    reflexiveConjugation: {
      yo: "me levanto",
      tu: "te levantas",
      el: "se levanta",
      nosotros: "nos levantamos",
      vosotros: "os levantáis",
      ellos: "se levantan"
    }
  },
  sentar: {
    infinitive: "sentar",
    reflexive: "sentarse",
    meaning: "նստեցնել (ինչ-որ մեկին)",
    reflexiveMeaning: "նստել (ինքն իրեն)",
    conjugation: {
      yo: "siento",
      tu: "sientas",
      el: "sienta",
      nosotros: "sentamos",
      vosotros: "sentáis",
      ellos: "sientan"
    },
    reflexiveConjugation: {
      yo: "me siento",
      tu: "te sientas",
      el: "se sienta",
      nosotros: "nos sentamos",
      vosotros: "os sentáis",
      ellos: "se sientan"
    }
  }
};

export const GAMES: GameSet[] = [
  {
    verb: "lavar",
    questions: [
      { id: 1, sentence: "Yo ____ las manos antes de comer.", sentenceArm: "Ես լվանում եմ ձեռքերս ուտելուց առաջ:", options: ["lavo", "me lavo"], correctAnswer: "me lavo", explanationArm: "Քանի որ ես լվանում եմ իմ սեփական ձեռքերը, օգտագործվում է անդրադարձ ձևը (me lavo):", verbType: 'reflexive' },
      { id: 2, sentence: "Tú ____ el coche los domingos.", sentenceArm: "Դու լվանում ես մեքենան կիրակի օրերին:", options: ["lavas", "te lavas"], correctAnswer: "lavas", explanationArm: "Այստեղ լվանում ես մեքենան (առարկա), այլ ոչ թե քեզ, հետևաբար սովորական բայ է:", verbType: 'normal' },
      { id: 3, sentence: "Él ____ al perro en el jardín.", sentenceArm: "Նա լվանում է շանը այգում:", options: ["lava", "se lava"], correctAnswer: "lava", explanationArm: "Նա լվանում է շանը (ուրիշի), ոչ թե իրեն:", verbType: 'normal' },
      { id: 4, sentence: "Nosotros ____ la cara por la mañana.", sentenceArm: "Մենք լվանում ենք մեր դեմքը առավոտյան:", options: ["lavamos", "nos lavamos"], correctAnswer: "nos lavamos", explanationArm: "Մենք լվանում ենք մեր սեփական դեմքը:", verbType: 'reflexive' },
      { id: 5, sentence: "¿Vosotros ____ los platos después de cenar?", sentenceArm: "Դուք լվանու՞մ եք ափսեները ընթրիքից հետո:", options: ["laváis", "os laváis"], correctAnswer: "laváis", explanationArm: "Դուք լվանում եք ափսեները (առարկաներ):", verbType: 'normal' },
      { id: 6, sentence: "Ellos ____ el pelo con champú.", sentenceArm: "Նրանք լվանում են մազերը շամպունով:", options: ["lavan", "se lavan"], correctAnswer: "se lavan", explanationArm: "Նրանք լվանում են իրենց մազերը:", verbType: 'reflexive' },
      { id: 7, sentence: "María ____ la ropa sucia.", sentenceArm: "Մարիան լվանում է կեղտոտ հագուստը:", options: ["lava", "se lava"], correctAnswer: "lava", explanationArm: "Մարիան լվանում է հագուստը:", verbType: 'normal' },
      { id: 8, sentence: "Yo ____ la herida con alcohol.", sentenceArm: "Ես լվանում եմ վերքը սպիրտով:", options: ["lavo", "me lavo"], correctAnswer: "lavo", explanationArm: "Այստեղ լվանում ես վերքը (որպես գործողություն առարկայի վրա):", verbType: 'normal' },
      { id: 9, sentence: "Tú ____ los dientes tres veces al día.", sentenceArm: "Դու լվանում ես ատամներդ օրը երեք անգամ:", options: ["lavas", "te lavas"], correctAnswer: "te lavas", explanationArm: "Դու լվանում ես քո ատամները:", verbType: 'reflexive' },
      { id: 10, sentence: "El niño ____ solo ahora.", sentenceArm: "Երեխան հիմա արդեն ինքնուրույն լվացվում է:", options: ["lava", "se lava"], correctAnswer: "se lava", explanationArm: "Երեխան արդեն ինքնուրույն լվացվում է:", verbType: 'reflexive' }
    ]
  },
  {
    verb: "levantar",
    questions: [
      { id: 11, sentence: "Yo ____ a las siete cada mañana.", sentenceArm: "Ես վեր եմ կենում յոթին ամեն առավոտ:", options: ["levanto", "me levanto"], correctAnswer: "me levanto", explanationArm: "Ես վեր եմ կենում (ինքս ինձ):", verbType: 'reflexive' },
      { id: 12, sentence: "Tú ____ pesas en el gimnasio.", sentenceArm: "Դու ծանրություններ ես բարձրացնում մարզասրահում:", options: ["levantas", "te levantas"], correctAnswer: "levantas", explanationArm: "Դու բարձրացնում ես ծանրություններ (առարկա):", verbType: 'normal' },
      { id: 13, sentence: "Él ____ la mano para preguntar.", sentenceArm: "Նա բարձրացնում է ձեռքը հարց տալու համար:", options: ["levanta", "se levanta"], correctAnswer: "levanta", explanationArm: "Նա բարձրացնում է ձեռքը:", verbType: 'normal' },
      { id: 14, sentence: "Nosotros ____ el sofá para limpiar.", sentenceArm: "Մենք բարձրացնում ենք բազմոցը մաքրելու համար:", options: ["levantamos", "nos levantamos"], correctAnswer: "levantamos", explanationArm: "Մենք բարձրացնում ենք բազմոցը:", verbType: 'normal' },
      { id: 15, sentence: "¿A qué hora ____ vosotros el fin de semana?", sentenceArm: "Ժամը քանիսի՞ն եք դուք վեր կենում հանգստյան օրերին:", options: ["levantáis", "os levantáis"], correctAnswer: "os levantáis", explanationArm: "Ե՞րբ եք դուք վեր կենում:", verbType: 'reflexive' },
      { id: 16, sentence: "Ellos ____ muy temprano hoy.", sentenceArm: "Նրանք այսօր շատ շուտ են վեր կացել:", options: ["levantan", "se levantan"], correctAnswer: "se levantan", explanationArm: "Նրանք այսօր շատ շուտ են արթնացել/վեր կացել:", verbType: 'reflexive' },
      { id: 17, sentence: "El padre ____ a su hijo de la cama.", sentenceArm: "Հայրը որդուն բարձրացնում է մահճակալից:", options: ["levanta", "se levanta"], correctAnswer: "levanta", explanationArm: "Հայրը բարձրացնում է որդուն (ուրիշի):", verbType: 'normal' },
      { id: 18, sentence: "Yo no ____ la voz nunca.", sentenceArm: "Ես երբեք ձայնս չեմ բարձրացնում:", options: ["levanto", "me levanto"], correctAnswer: "levanto", explanationArm: "Ես երբեք ձայնս չեմ բարձրացնում:", verbType: 'normal' },
      { id: 19, sentence: "Tú ____ de la silla rápidamente.", sentenceArm: "Դու արագ վեր ես կենում աթոռից:", options: ["levantas", "te levantas"], correctAnswer: "te levantas", explanationArm: "Դու վեր ես կենում աթոռից:", verbType: 'reflexive' },
      { id: 20, sentence: "Los soldados ____ la bandera.", sentenceArm: "Զինվորները բարձրացնում են դրոշը:", options: ["levantan", "se levantan"], correctAnswer: "levantan", explanationArm: "Զինվորները բարձրացնում են դրոշը:", verbType: 'normal' }
    ]
  },
  {
    verb: "sentar",
    questions: [
      { id: 21, sentence: "Yo ____ en el sofá a descansar.", sentenceArm: "Ես նստում եմ բազմոցին հանգստանալու:", options: ["siento", "me siento"], correctAnswer: "me siento", explanationArm: "Ես նստում եմ բազմոցին (ինքս ինձ):", verbType: 'reflexive' },
      { id: 22, sentence: "Tú ____ al bebé en la trona.", sentenceArm: "Դու երեխային նստեցնում ես բարձր աթոռին:", options: ["sientas", "te sientas"], correctAnswer: "sientas", explanationArm: "Դու նստեցնում ես երեխային (ուրիշի):", verbType: 'normal' },
      { id: 23, sentence: "Él ____ en la primera fila.", sentenceArm: "Նա նստում է առաջին շարքում:", options: ["sienta", "se sienta"], correctAnswer: "se sienta", explanationArm: "Նա նստում է առաջին շարքում:", verbType: 'reflexive' },
      { id: 24, sentence: "Nosotros ____ a los invitados.", sentenceArm: "Մենք նստեցնում ենք հյուրերին:", options: ["sentamos", "nos sentamos"], correctAnswer: "sentamos", explanationArm: "Մենք նստեցնում ենք հյուրերին:", verbType: 'normal' },
      { id: 25, sentence: "¿Por qué no ____ vosotros?", sentenceArm: "Ինչու՞ դուք չեք նստում:", options: ["sentáis", "os sentáis"], correctAnswer: "os sentáis", explanationArm: "Ինչու՞ դուք չեք նստում:", verbType: 'reflexive' },
      { id: 26, sentence: "Ellos ____ bajo la sombra del árbol.", sentenceArm: "Նրանք նստում են ծառի ստվերում:", options: ["sientan", "se sientan"], correctAnswer: "se sientan", explanationArm: "Նրանք նստում են ծառի ստվերում:", verbType: 'reflexive' },
      { id: 27, sentence: "La azafata ____ a los pasajeros.", sentenceArm: "Բորտուղեկցորդուհին նստեցնում է ուղևորներին:", options: ["sienta", "se sienta"], correctAnswer: "sienta", explanationArm: "Բորտուղեկցորդուհին նստեցնում է ուղևորներին:", verbType: 'normal' },
      { id: 28, sentence: "Yo ____ fatal hoy.", sentenceArm: "Ես ինձ շատ վատ եմ զգում այսօր:", options: ["siento", "me siento"], correctAnswer: "me siento", explanationArm: "Ուշադրություն. Sentirse (զգալ) բայը ևս անդրադարձ է, բայց այստեղ խոսքը նստելու մասին է: Սակայն 'me siento' նաև նշանակում է 'ինձ զգում եմ':", verbType: 'reflexive' },
      { id: 29, sentence: "Tú ____ a tu perro antes de darle comida.", sentenceArm: "Դու նստեցնում ես շանը ուտելիք տալուց առաջ:", options: ["sientas", "te sientas"], correctAnswer: "sientas", explanationArm: "Դու նստեցնում ես շանը:", verbType: 'normal' },
      { id: 30, sentence: "Nosotros ____ juntos in clase.", sentenceArm: "Մենք միասին ենք նստում դասին:", options: ["sentamos", "nos sentamos"], correctAnswer: "nos sentamos", explanationArm: "Մենք միասին ենք նստում դասին:", verbType: 'reflexive' }
    ]
  }
];
