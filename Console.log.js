const BASE_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropDown select");
const btn = document.getElementsByTagName("button")[0];
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (code in countryList) {
    let option = document.createElement("option");

    option.value = code;
    option.innerText = code;

    if (select.id == "fromCurrency" && code == "USD") {
      option.setAttribute("selected", "");
    } else if (select.id == "toCurrency" && code == "INR") {
      option.setAttribute("selected", "");
    }

    select.appendChild(option);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

const updateFlag = (element) => {
  let currencyCode = element.value;
  let countryCode = countryList[currencyCode];

  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  element.parentElement.querySelector("img").src = newSrc;
};

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;

  if (amtValue === "" || amtValue < 1) {
    amount.value = "1";
    amtValue = 1;
  }

  const from = fromCurrency.value.toLowerCase();
  const to = toCurrency.value.toLowerCase();

  const URL = `${BASE_URL}/${from}.json`;

  let response = await fetch(URL);

  let data = await response.json();
  console.log(data);

  let rate = data[from][to];

  let finalAmount = amtValue * rate;


  msg.innerText =  `${amtValue} ${fromCurrency.value} = ${finalAmount} ${toCurrency.value}`;
  
});