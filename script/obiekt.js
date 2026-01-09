class Obiekt {
    constructor(element) {
        this.element = element;
        this.x = 100;
        this.y = 300;
        this.vx = 0; //predkosc
        this.vy = 0;
        this.szybkosc = 5;
        this.element.style.position = "absolute";
        this.aktualizujPozycje();
        this.petlaRuchu();
    }

    aktualizujPozycje() {
        this.element.style.left = this.x + "px";
        this.element.style.top = this.y + "px";
    }

    petlaRuchu() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = 0;
        if (this.x > window.innerWidth - this.element.width) this.x = window.innerWidth - this.element.width;
        if (this.y < 0) this.y = 0;
        if (this.y > window.innerHeight - this.element.height) this.y = window.innerHeight - this.element.height;

        this.aktualizujPozycje();
        requestAnimationFrame(() => this.petlaRuchu()); //plynna animacja
    }

    ustawKierunek(klawisz, wcisniety) {
        if (klawisz === "ArrowLeft") {
            if (wcisniety) {
                this.vx = -this.szybkosc;
            } else {
                this.vx = 0;
            }
        }

        if (klawisz === "ArrowRight") {
            if (wcisniety) {
                this.vx = this.szybkosc;
            } else {
                this.vx = 0;
            }
        }

        if (klawisz === "ArrowUp") {
            if (wcisniety) {
                this.vy = -this.szybkosc;
            } else {
                this.vy = 0;
            }
        }

        if (klawisz === "ArrowDown") {
            if (wcisniety) {
                this.vy = this.szybkosc;
            } else {
                this.vy = 0;
            }
        }
    }

}