let btn = document.getElementById("btn")
let input_element = document.getElementById("input")
let output_element_1 = document.getElementById("length_result")
let output_element_2 = document.getElementById("volume_result")
let output_element_3 = document.getElementById("mass_result")

btn.addEventListener("click", () => {
    let input_value = input_element.value
    length_result.innerText = `${input_value} meters = ${Number(input_value)*3.28084.toFixed(3)} feet | ${input_value} feet = ${Number(input_value)*0.3048.toFixed(3)}  meters `
        volume_result.innerText = `${input_value} liters = ${Number(input_value)*0.264172.toFixed(3)} gallons | ${input_value} gallons = ${Number(input_value)*3.78541.toFixed(3)}  liters `
            mass_result.innerText = `${input_value} kilograms = ${Number(input_value)*2.20462.toFixed(3)} pounds | ${input_value} pounds = ${Number(input_value)*0.453592.toFixed(3)}  kilograms `
})

// 20 meters = 65.62 feet | 20 feet = 6.096 meters 
// 1 meter = 3.28084 feet
// 1 foot = 0.3048 meters

// 20 liters = 5.28 gallons | 20 gallons = 75.70 liters
// 1 gallon (US) = 3.78541 liters

// 20 kilograms = 44.09 pounds | 20 pounds = 9.07 kilograms
// 1 kilogram = 2.20462 pounds