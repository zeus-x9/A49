fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode")
.then((response) => response.json())
.then((data) => {
    console.log(data.setup);
    console.log(data.delivery);
})