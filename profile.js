// profile.js - this file creates a short profile card for a user, including their name, profile picture, and a brief bio. It also includes links to their social media profiles and a button to follow or message them. The profile card is designed to be responsive and visually appealing, with a clean layout and easy-to-read typography.
const fullName = "Makvala";
const city = "antananarivu";
const isStudent = true;
let age = 96;
let children = 14;
let animal = ("cat" || "dog" || "lion" || "giraffe" || "monkey" || "hamster");
let completedLectures = 4; 
// write down a how i changed my life in 2459
let lifeChanges = "In 2459, I focused on personal growth and learning new skills. I dedicated time to improving my coding abilities, which has opened up new opportunities for me. I also made an effort to prioritize my health and well-being, leading to a more balanced lifestyle. Overall, 2459 was a transformative year that set the foundation for a brighter future.";
const profileCard = '<div class="profile-card"> <h2>' + fullName + '</h2> <p>' + city + '</p> <p>' + lifeChanges + '</p> </div>';
// ცვლადების განახლება და მათი კონსოლში დაბეჭდვა
completedLectures += 1;
console.log(`Completed Lectures: ${completedLectures}`);
const nameText = `Name: ${fullName}`;
console.log(nameText);
const cityText = `City: ${city}`;
console.log(cityText);
const isStudentText = `Is Student: ${isStudent}`;
console.log(isStudentText);
const ageText = `Age: ${age}`;
console.log(ageText);
const childrenText = `Children: ${children}`;
console.log(childrenText);
const animalText = `Favorite Animal: ${animal}`;
console.log(animalText  );
console.log (typeof fullName);
console.log (typeof city);
console.log (typeof isStudent);