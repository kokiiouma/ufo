setTimeout(() => {
    document.getElementById("okno").style.display = "none";
}, 3000);


const img = document.getElementById("obiekt");
const obiekt = new Obiekt(img);

document.addEventListener("keydown", (event) => {
    obiekt.ustawKierunek(event.key, true);
});

document.addEventListener("keyup", (event) => {
    obiekt.ustawKierunek(event.key, false);
});


const ludzie = [];

let licznik = 0;
const licznikDisplay = document.createElement("div");
licznikDisplay.className = "licznik";
licznikDisplay.textContent = "Licznik: 0";
document.body.appendChild(licznikDisplay);

const obrazkiLudzi = [
    "humans/human1.png",
    "humans/human2.png",
    "humans/human3.png",
    "humans/human4.png"
];

function stworzCzlowieka() {
    const nowyLudzEl = document.createElement("img");
    const losowyImg = obrazkiLudzi[Math.floor(Math.random() * obrazkiLudzi.length)];
    nowyLudzEl.src = losowyImg;
    nowyLudzEl.id = "ludz" + ludzie.length;
    nowyLudzEl.style.width = "100px";
    nowyLudzEl.style.position = "absolute";
    nowyLudzEl.style.display = "block";

    const nieCzlowiek = Math.random() < 0.33;
    if (nieCzlowiek) {
        nowyLudzEl.style.filter = "brightness(0.95) contrast(1.05) saturate(1.3) hue-rotate(90deg)";
    }

    document.body.appendChild(nowyLudzEl);

    const nowyLudz = new Czlowiek(nowyLudzEl, nieCzlowiek);
    nowyLudz.startChodzenia();
    ludzie.push(nowyLudz);
}

setInterval(stworzCzlowieka, 4000);



function sprawdzKolizje() {
    const obiektRect = img.getBoundingClientRect(); //rozmiar i pozycja ufo

    ludzie.forEach((h, index) => {
        const hRect = h.element.getBoundingClientRect(); // rozmiar i pozycja ludzi

        const kolizja = obiektRect.left < hRect.right && obiektRect.right > hRect.left && obiektRect.top < hRect.bottom && obiektRect.bottom > hRect.top;

        if (kolizja) {
            if (h.nieCzlowiek) {
                licznik -= 3;
            } else {
                licznik += 1;
            }

            licznikDisplay.textContent = "Licznik: " + licznik;

            if (licznik <= -15) {
                alert("Przegrałeś, gdzie patrzyłeś jak grałeś?");
                location.reload();
            } else if (licznik >= 10) {
                alert("Wygrałeś! Gratulację!");
                location.reload();
            }

            h.stopChodzenia();
            h.element.remove();
            ludzie.splice(index, 1);
        }
    });

    requestAnimationFrame(sprawdzKolizje); //plynna animacja
}

sprawdzKolizje();