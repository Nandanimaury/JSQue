function circuitPower(voltage, current) {
	return voltage*current;
}
console.log(circuitPower(230, 10)) ;
//
let n = "Nandani" + " "+ "Maurya";
//
const years = [1763, 1972, 1925, 1916, 1984, 1124, 1950, 2020]

function getYears(years) {
  years.filter(year=>year.length<1950)
}
//kjhuy
function countSelected(selectObject) {
  let numberSelected = 0;
  for (let i = 0; i < selectObject.options.length; i++) {
    if (selectObject.options[i].selected) {
      numberSelected++;
    }
  }
  return numberSelected;
}

const btn = document.getElementById("btn");


///Divide Array into Chunks
///Write a function that divides an array into chunks of size n, where n is the length of each chunk.

function chunkify(arr, size) {
	const result = [];
	for(let i = 0; i<arr.length; i+=size){
		result.push(arr.slice(i,i+size));
	}
	return result;	
	
	
}

//Finding Common Elements
// Create a function that takes two "sorted" arrays of numbers and returns
//  an array of numbers which are common to both the input arrays.

function commonElements(arr1, arr2) {
	let result = [];
	for(let i = 0; i <arr1.length; i ++){
		if(arr2 .includes(arr1[i])){
			if(!result .includes(arr1[i])){
				result.push(arr1[i])
			}
			
		}
		
	}
	return result;
}
Test.assertSimilar(commonElements([-1, 3, 4, 6, 7, 9], [1, 3]), [3])
Test.assertSimilar(commonElements([1, 3, 4, 6, 7, 9], [1, 2, 3, 4, 7, 10]), [1, 3, 4, 7])
Test.assertSimilar(commonElements([-1, 3, 4, 6, 7, 9], []), [])