
class Departamento {

    public id: number;
    public name:string;
    public description: string;
    public municipalities: number;
    public surface: number;
    public population: number;

    constructor (cod: number, nam:string, des:string, num:number, sur:number, pop: number){
        this.id= cod;
        this.name= nam;
        this.description = des;
        this.municipalities = num;
        this.surface = sur;
        this.population = pop;
    }

}
export default Departamento;
