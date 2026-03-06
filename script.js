const form = document.querySelector("form");
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const results = document.querySelector("#results");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if(isNaN(height) || height <= 0){
    results.innerHTML = "Please enter a valid height";
    return;
  }

  if(isNaN(weight) || weight <= 0){
    results.innerHTML = "Please enter a valid weight";
    return;
  }

  const bmi = (weight / ((height * height) / 10000)).toFixed(2);

  let message = "";

  if(bmi < 18.6){
    message = "Underweight";
  } else if(bmi <= 24.9){
    message = "Normal";
  } else {
    message = "Overweight";
  }

  results.innerHTML = `${bmi} - ${message}`;
});