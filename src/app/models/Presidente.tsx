class Presidente {
    public id: number;
    public name: string;
    public lastName: string;
    public description: string;
    public startPeriodDate: string;
    public endPeriodDate: string;
    public politicalParty: string;
    public image: string;

    constructor (cod:number, name: string, lastn:string, desc:string, start:string, end:string, poli:string, img:string){
        this.id = cod;
        this.name = name;
        this.lastName = lastn;
        this.description = desc;
        this.startPeriodDate = start;
        this.endPeriodDate = end;
        this.politicalParty = poli;
        this.image = img;
    }
}
export default Presidente;