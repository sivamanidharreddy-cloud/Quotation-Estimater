function calculateQuote() {

  const client =
    document.getElementById("client").value;

  const duration =
    parseInt(document.getElementById("duration").value);

  const projectType =
    parseInt(document.getElementById("projectType").value);

  const vfx =
    parseInt(document.getElementById("vfx").value);

  const language =
    parseInt(document.getElementById("language").value);

  const delivery =
    parseInt(document.getElementById("delivery").value);

  const result =
    document.getElementById("result");

  result.innerHTML =
    "AI is analyzing project requirements...";

  setTimeout(() => {

    let total =
      duration +
      projectType +
      vfx +
      delivery;

    total = total * language;

    const minPrice = total;
    const maxPrice = total + 20000;

    result.innerHTML =
      `
      Client: ${client} <br><br>
      Estimated Budget Range:<br>
      ₹${minPrice.toLocaleString()} - ₹${maxPrice.toLocaleString()}
      `;

  }, 1500);

}