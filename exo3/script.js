"use strict";

// tableau d’objets des étudiants (slide 38) 
const students = [
  {
    id: 1000,
    firstName: "JOHN",
    lastName: "DOE",
    note1: 14,
    note2: 5,
  },
  {
    id: 2000,
    firstName: "BOB",
    lastName: "CARLTON",
    note1: 7,
    note2: 1,
  },
  {
    id: 3000,
    firstName: "RAYANE",
    lastName: "SMITH",
    note1: 13,
    note2: 3,
  }
];

// fonction de délibération (slide 48) 
function deliberation() {
  // boucle for...of (slide 44) 
  for (const student of students) {
    const moyenne = (student.note1 + student.note2) / 2 + 5;
    const passed = verifierNote(moyenne);

    // affichage selon le résultat (slide 40) 
    if (passed) {
      console.log(`${student.id} : Admis `);
    } else {
      console.log(`${student.id} : Ajourné `);
    }
  }
}

// fonction avec paramètre et retour de valeur (slide 48) 
//  condition simple (slide 43)
function verifierNote(moyenne) {
  return moyenne >= 10;
}
