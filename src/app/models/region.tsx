class Region{
    public id: number;
    public name: string;
    public description: string;

    constructor (cod:number, nom:string, des:string){
        this.id = cod;
        this.name = nom;
        this.description = des;
    }
}
export default Region;