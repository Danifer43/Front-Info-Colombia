class Ciudad {
    public id: number;
    public name: string;
    public description: string;
    public surface: number;
    public population: number;

    constructor (cod: number, nam:string, desc:string, sur:number, popu:number){
        this.id = cod;
        this.name = nam;
        this.description= desc;
        this.surface = sur;
        this.population = popu;
    }
}
export default Ciudad;
