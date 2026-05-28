class Midia {

titulo:string
avaliacao:number
ano:number

constructor(titulo:string, avaliacao:number, ano:number){

this.titulo = titulo
this.avaliacao = avaliacao
this.ano = ano

}

}

class Filme extends Midia {

genero:string
diretor:string

constructor(titulo:string, avaliacao:number, ano:number, genero:string, diretor:string){

super(titulo, avaliacao, ano)

this.genero = genero
this.diretor = diretor

}

resumo(){

console.log(this.titulo + " " + this.genero)

}

}

class Serie extends Midia {

rede:string

constructor(titulo:string, avaliacao:number, ano:number, rede:string){

super(titulo, avaliacao, ano)

this.rede = rede

}

resumo(){

console.log(this.titulo)

}

}

let f1 = new Filme("Cowboy Bebop",9,1998,"Anime","Watanabe")

let s1 = new Serie("TheWalkingDead",9,2010,"Amc")

let catalogo = [f1,s1]


function maisAvaliados(n:number){


catalogo.sort((a,b)=> b.avaliacao-a.avaliacao)

for(let i=0;i<n;i++){

console.log(catalogo[i].titulo)

}

}


f1.resumo()
maisavaliados(1)