function letterVowel(millzDanny) {
  const vowels = "aeiouAEIOU";
  let vowelList = "";
  let consonantList = "";

  for (let char of inputString) {
    if (vowels.includes(char)) {
      vowelList += char;
    } else if (char.match(/[a-zA-Z]/)) { 
      consonantList += char;
    }
  }

  return { vowels: vowelList, consonants: consonantList };
}
console.log(letterVowel);