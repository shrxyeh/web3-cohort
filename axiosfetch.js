// fetch
// const axios = require("axios");
// async function main() {
//   const obj = await fetch("https://hastebin.com/share/ikebijehed", {
//     method: "POST",
//   })
//     .then((obj) => {
//       if (!obj.ok) throw new Error("Network response was not ok");
//       return obj.text();
//     })
//     .then((data) => console.log(data))
//     .catch((error) => console.error(error));
// }

// axios
async function main() {
  const response = await axios
    .post("https://www.postb.in/1749564371409-3072151346132")
    .then((response) => console.log(response.data))
    .catch((error) => console.error(error));
}
