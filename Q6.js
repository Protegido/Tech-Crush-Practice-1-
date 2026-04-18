let myProfile = { name : "Ojo Muadh",
    age : 23,
    country : "Nigeria",
    hobby : "Playing Game" 
};

function displayProfile(person) {
    console.log(`My name is ${person.name}, I am ${person.age} years old and a citizen of ${person.country}. My hobby is ${person.hobby}` );
};

displayProfile(myProfile);