function compararNumeros(a,b){
    return a-b;
};
/*function fazMedia(lista){
    let somaDasNotas = lista.reduce(function(total, atual){
            return total+atual;
        },0);
        let mediaDasNotas = somaDasNotas/lista.length;
        return mediaDasNotas;
};*/
class Atleta{
    constructor(nome,idade,peso,altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    };   
    calcularCategoria(){
        if(this.idade>30 || this.idade<9){    
            return `Categoria: Sem categoria.`;
        }
        else if(this.idade>=16 && this.idade<=30){
            return `Categoria: Adulto`;
        }
        else if(this.idade>= 14 && this.idade<=15){
            return `Categoria: Intermediário`;
        }
        else if(this.idade>=12 && this.idade<=13){
            return `Categoria: Juvenil`;
        }
        else{
            return `Categoria: Infantil`;
        }
    };
    calcularIMC(){
        let imc = this.peso/(this.altura*this.altura);
        return `IMC: ${imc}`;
    };
    calculaMediValida(){
        let notasOrdenadas = this.notas.sort(compararNumeros).slice(1,4);
        let somaDasNotas = notasOrdenadas.reduce(function(total, atual){
            return total+atual;
        },0)
        let media = somaDasNotas/notasOrdenadas.length
        return `Média Válida: ${media}`
    };
    obtemNomeAtleta(){
        return `${this.nome}`
    };
    obtemIdadeAtleta(){
        return `${this.idade}`
    };
    obtemPesoAtleta(){
        return `${this.peso}`
    };
    obtemNotasAtleta(){
        return `${this.notas}`
    };
    obtemCategoria(){
        return this.calcularCategoria()
    };
    obtemIMC(){
        return this.calcularIMC()
    };
    obtemMediaValida(){
        return this.calculaMediValida()
    };

};
const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);
console.log(atleta.calculaMediValida());
console.log(atleta.obtemCategoria());
console.log(atleta.obtemMediaValida());
console.log(atleta.obtemIMC());