class Czlowiek {
    constructor(element, nieCzlowiek = false) {
        this.element = element;
        this.nieCzlowiek = nieCzlowiek;
        this.element.style.position = "absolute";
        this.element.style.display = "block";
        this.ustawPoczatkowaPozycje();
    }

    ustawPoczatkowaPozycje() {
        this.kierunek = Math.round(Math.random());
        this.y = Math.floor(Math.random() * (window.innerHeight - this.element.height)); // 0 - lewo, 1 - prawo

        if (this.kierunek === 1) {
            this.x = window.innerWidth + 30;
            this.predkosc = -10;
        } else {
            this.x = -30;
            this.predkosc = 10;
        }

        this.element.style.left = this.x + "px";
        this.element.style.top = this.y + "px";
    }

    porusz() {
        this.x += this.predkosc;
        this.element.style.left = this.x + "px";

        if (this.x < -100 || this.x > window.innerWidth + 100) {
            this.ustawPoczatkowaPozycje();
        }
    }

    startChodzenia() {
        this.intervalChodzenia = setInterval(() => this.porusz(), 50); //za plynny ruch
    }

    stopChodzenia() {
        clearInterval(this.intervalChodzenia);
    }
}