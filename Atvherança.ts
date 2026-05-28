class Midia {



    titulo: string
    anoLancamento: number
    duracaoMinutos: number
    avaliacao: number

    
     constructor(titulo: string, anoLancamento: number, duracaoMinutos: number, avaliacao: number) {

         this.titulo = titulo
        this.anoLancamento = anoLancamento
        this.duracaoMinutos = duracaoMinutos
        this.avaliacao = avaliacao

    }

}


class Filme extends Midia {

      diretor: string
      genero: string

      constructor(titulo: string, anoLancamento: number, duracaoMinutos: number, avaliacao: number, diretor: string, genero: string) {

        super(titulo, anoLancamento, duracaominutos, avaliacao)

        this.diretor = diretor
        this.genero = genero

    }

    resumo() {
        console.log(this.titulo + " - " + this.genero)
    }

}

class Serie extends Midia {

    temporadas: number
    rede: string
    genero: string

    constructor(titulo: string, anoLancamento: number, duracaoMinutos: number, avaliacao: number, temporadas: number, rede: string, genero: string) {

        super(titulo, anoLancamento, duracaoMinutos, avaliacao)

        this.temporadas = temporadas
        thi.rede = rede
        this.genero = genero

    }

    resumo() {
        console.log(this.titulo + " - " + this.rede)
    }

}



  class Documentario extends Midia {

    tema: string
    apresentador: string

    construtor(titulo: string, anoLancamento: number, duracaoMinutos: number, avaliacao: number, tema: string, apresentador: string) {

        super(titulo, anoLancamento, duracaoMinutos, avaliacao)

        this.tema = tema
        this.apresentador = apresentador

    }

    resumo() {
        console.log(this.titulo + " - " + this.tema)
    }

}

class Podcast extends Midia {

    host: string
    episodio: number

    constructor(titulo: string, anoLancamento: number, duracaoMinutos: number, avaliacao: number, host: string, episodio: number) {

        super(titulo, anoLancamento, duracaoMinutos, avaliacao)

        this.host = host
        this.episodio = episodio

    }

    resumo() {
        console.log(this.titulo + " - Ep " + this.episodio)
    }

}

let catalogo = [

    new Filme("Batman", 2022, 176, 8.5, "Matt Reeves", "Acao"),

    new Serie("Dark", 2017, 50, 9.2, 3, "Netflix", "Ficcao"),

    new Documentario("Planeta Terra", 2006, 60, 9.5, "Natureza", "David"),

    new Podcast("Flow", 2021, 120, 8, "Igor", 150)

]

function buscarPorGenero(genero: string) {

    for(let i = 0; i < catalogo.length; i++) {

        if((catalogo[i] as any).genero == genero) {
            console.log(catalogo[i].titulo)
        }

    }

}

function maisAvaliados(n: number) {

    catalogo.sort((a,b) => b.avaliacao - a.avaliacao)

    for(let i = 0; i < n; i++) {

        console.log(catalogo[i].titulo)

    }

}

buscarPorGenero("Ficcao")

maisAvaliados(2)