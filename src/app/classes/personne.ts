export class Personne {
    nom: string;
    prenom: string;
    age: number;
    genre: string;

    constructor(prenom: string = "", nom: string = "", age: number = 0, genre: string = "") {
        this.prenom = prenom;
        this.nom = nom;
        this.age = age;
        this.genre = genre;
    }
    greet(): string {
        return `Bonjour ${this.prenom} ${this.nom}`;
    }
}
