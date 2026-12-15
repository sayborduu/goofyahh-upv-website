const redirTime = 5;
let cancelled = false;
const timestamp = Date.now() + redirTime * 1000;

function setCurrentPlayingSong() {
    fetch("https://alexbadi.es/last.fm/last/1")
        .then(r => r.json())
        .then(r => {
            const track = r.recenttracks.track[0]
            const nowplaying = track["@attr"] ? (track["@attr"].nowplaying || false) == true : false;
            const name = track.name;
            const artist = track.artist["#text"];
            const imageUrl = track.image[1]["#text"];
            const date = track["date"]["#text"]

            document.querySelector(".music-status").innerText = nowplaying ? "escuchando ahroa" : `escuchado el ${date}`
            document.querySelector(".music-img").src = imageUrl;
            document.querySelector(".music-title").innerText = name.toLowerCase();
            document.querySelector(".music-artist").innerText = artist.toLowerCase();
        });
}

setCurrentPlayingSong();
setInterval(setCurrentPlayingSong, 1 * 60 * 100);

function cancel() {
    cancelled = true;
    document.querySelector("p.cd").textContent = "";
    document.querySelector("p.ct").textContent = "";
    document.querySelector("p.muted").textContent = "";

    document.querySelector("p.cd").hidden = true;
    document.querySelector("p.ct").hidden = true;
    document.querySelector("p.muted").hidden = true;
    document.querySelector("div.horizontal").hidden = true;
}

document.addEventListener("touchend", () => {
    cancel();
});

document.addEventListener("keydown", (e) => {
    if (e.which === 32 || e.which === 13) {
        cancel();
    }
});

setInterval(() => {
    if (cancelled) clearInterval();
    const remaining = timestamp - Date.now();
    const x = Math.abs(Math.sin(((remaining / 1000) * Math.PI) / 2) * 255);

    //document.querySelector("p.cd").style.color = `rgb(${x}, 0, 0)`;

    const rotation = Math.sin((remaining / 1000) * Math.PI) * 10;
    const scale = Math.abs(Math.sin((remaining / 1000) * (Math.PI / 2))) + 0.3;

    let i = 1;
    for (const img of document.querySelectorAll(".rotateimg")) {
        img.style.transform = `rotate(${rotation * (i % 2 ? 1 : -1)}deg) scale(${scale})`;
        i++;
    }
}, 80);

/*setTimeout(() => {
    if (cancelled) return;
    window.location.href = "https://alexbadi.es";
}, 5 * 1000);*/

document.addEventListener("mousemove", (info) => {
    const x = info.clientX;
    const y = info.clientY;
    const target = info.target;
    const music = document.querySelector(".music");
    const lastfm = document.querySelector(".lastfm-url");
    const webpers = document.querySelector(".webpersonal");
    const webpersurl = document.querySelector(".web-url");

    webpers.style = `transform: translate(${x}px, ${y-100}px); display: ${target == webpersurl ? "" : "none"}`;
    music.style = `transform: translate(${x}px, ${y-100}px); display: ${target == lastfm ? "" : "none"}`;
})

function showJumpscare() {
    document.querySelector(".fnaf").src = ""
    document.querySelector(".fnaf").src = "data/gifs/fnaf.gif"

    document.querySelector(".fnaf").style = "";
    setTimeout(() => {
        document.querySelector(".fnaf").style = "display: none;";
    }, 900)
}