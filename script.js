const year = document.querySelector("#year");
const localTime = document.querySelector("#local-time");

if (year) {
  year.textContent = new Date().getFullYear();
}

function updateTime() {
  if (!localTime) {
    return;
  }

  const formatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit"
  });

  localTime.textContent = `Local time: ${formatter.format(new Date())}`;
}

updateTime();
setInterval(updateTime, 30000);
